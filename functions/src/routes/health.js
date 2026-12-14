import { Router } from "express";
import { getFirestore } from "firebase-admin/firestore";

const router = Router();

router.get("/", async (req, res) => {
  let db = "unknown";
  try {
    await getFirestore().listCollections();
    db = "ok";
  } catch (e) {
    db = "error";
  }
  res.json({ status: "ok", db, time: new Date().toISOString() });
});

export default router;
