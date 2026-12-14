// Production server for Hostinger (Node.js Web App):
// serves the built React site from client/dist and handles POST /api/demo (Nodemailer → support@pavakie.com).
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mailConfigured, sendDemoMail } from "./mailer.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(root, "../client/dist");
const PORT = Number(process.env.PORT || 3001);

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", email: mailConfigured() ? "configured" : "missing SMTP_PASS", time: new Date().toISOString() });
});

// at most 5 demo requests per visitor per 15 minutes, so the form can't flood the inbox
const hits = new Map();
const WINDOW = 15 * 60 * 1000;
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.at(-1) > WINDOW) hits.delete(k);
  return list.length > 5;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

app.post("/api/demo", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.status(201).json({ ok: true }); // honeypot: silently drop bots
  if (rateLimited(req.ip)) return res.status(429).json({ error: "Too many requests. Please try again later or email support@pavakie.com." });

  const data = {
    firstName: clean(b.firstName, 80),
    lastName: clean(b.lastName, 80),
    email: clean(b.email, 160).toLowerCase(),
    countryCode: clean(b.countryCode, 8),
    phone: clean(b.phone, 20),
    message: clean(b.message, 2000),
  };
  if (!data.firstName || !data.lastName || !EMAIL.test(data.email)) {
    return res.status(400).json({ error: "Please fill in your name and a valid email." });
  }
  if (b.consent !== true) return res.status(400).json({ error: "Please accept the privacy policy to continue." });

  if (!mailConfigured()) {
    console.error("demo request: SMTP_PASS is not set, cannot email", data.email);
    return res.status(500).json({ error: "Could not send right now. Please email support@pavakie.com." });
  }
  try {
    await sendDemoMail(data);
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error("demo request: email failed", e.message);
    res.status(500).json({ error: "Could not send right now. Please email support@pavakie.com." });
  }
});

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// static site; hashed assets can be cached for a long time
app.use(
  express.static(dist, {
    index: false,
    setHeaders: (res, file) => {
      if (file.includes(`${path.sep}assets${path.sep}`)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    },
  }),
);
// every other route is handled by React Router
app.get(/.*/, (req, res) => res.sendFile(path.join(dist, "index.html")));

app.listen(PORT, () => console.log(`Pavakie site on http://localhost:${PORT}`));
