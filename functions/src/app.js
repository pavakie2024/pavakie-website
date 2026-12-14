import express from "express";
import cors from "cors";
import healthRouter from "./routes/health.js";
import demoRouter from "./routes/demo.js";
import { requireAuth } from "./middleware.js";

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/demo", demoRouter);

// Example protected route: needs a Firebase ID token in "Authorization: Bearer <token>"
app.get("/api/me", requireAuth, (req, res) => {
  res.json({ uid: req.user.uid, email: req.user.email ?? null });
});

app.use((req, res) => res.status(404).json({ error: "Not found" }));

export default app;
