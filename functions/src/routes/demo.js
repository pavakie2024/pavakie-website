import { Router } from "express";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { mailConfigured, sendDemoMail } from "../mailer.js";

const router = Router();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// POST /api/demo: "Book a Demo" form → email to support@pavakie.com (+ a copy in Firestore "demoRequests")
router.post("/", async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.status(201).json({ ok: true }); // honeypot: silently drop bots

  const data = {
    firstName: clean(b.firstName, 80),
    lastName: clean(b.lastName, 80),
    email: clean(b.email, 160).toLowerCase(),
    countryCode: clean(b.countryCode, 8),
    phone: clean(b.phone, 20),
    message: clean(b.message, 2000),
    consent: b.consent === true,
  };

  if (!data.firstName || !data.lastName || !EMAIL.test(data.email)) {
    return res.status(400).json({ error: "Please fill in your name and a valid email." });
  }
  if (!data.consent) {
    return res.status(400).json({ error: "Please accept the privacy policy to continue." });
  }

  // keep a copy in Firestore; never block the email on it
  const saved = getFirestore()
    .collection("demoRequests")
    .add({ ...data, status: "new", createdAt: FieldValue.serverTimestamp() })
    .catch((e) => console.error("demo request: Firestore save failed", e));

  try {
    if (mailConfigured()) {
      await sendDemoMail(data);
    } else {
      // emulator without SMTP_PASS: nothing is emailed, the request is only saved
      console.warn("demo request: SMTP_PASS not set, email skipped", data.email);
    }
    await saved;
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error("demo request: email failed", e);
    res.status(500).json({ error: "Could not send right now. Please email support@pavakie.com." });
  }
});

export default router;
