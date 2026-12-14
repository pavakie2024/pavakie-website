import { onRequest } from "firebase-functions/v2/https";
import { setGlobalOptions } from "firebase-functions/v2";
import { initializeApp } from "firebase-admin/app";
import app from "./app.js";
import { SMTP_PASS } from "./mailer.js";

initializeApp();
setGlobalOptions({ region: "us-central1", maxInstances: 10 });

// All requests to /api/** (via Hosting rewrite) land here.
export const api = onRequest({ secrets: [SMTP_PASS] }, app);
