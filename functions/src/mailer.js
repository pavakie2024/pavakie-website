import nodemailer from "nodemailer";
import { defineSecret } from "firebase-functions/params";

/**
 * Google Workspace app password for the sending account.
 * Set once with:  firebase functions:secrets:set SMTP_PASS
 * Locally (emulator) put it in functions/.secret.local as SMTP_PASS=...
 */
export const SMTP_PASS = defineSecret("SMTP_PASS");

const SMTP_USER = process.env.SMTP_USER || "support@pavakie.com"; // account that sends
const MAIL_TO = process.env.MAIL_TO || "support@pavakie.com"; // inbox that receives requests

let transport;
function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: "smtp.gmail.com", // pavakie.com mail is on Google Workspace
      port: 465,
      secure: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS.value() },
    });
  }
  return transport;
}

/** True when an SMTP password is available (always in production; optional in the emulator). */
export const mailConfigured = () => {
  try {
    return Boolean(SMTP_PASS.value());
  } catch {
    return false;
  }
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Emails a "Book a Demo" request to the support inbox. */
export async function sendDemoMail(d) {
  const name = `${d.firstName} ${d.lastName}`;
  const phone = d.phone ? `${d.countryCode} ${d.phone}` : "Not given";
  const rows = [
    ["Name", name],
    ["Email", d.email],
    ["Phone", phone],
    ["Message", d.message || "No message"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="color:#7c3aed;margin:0 0 16px">New demo request</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) => `<tr>
              <td style="padding:10px 12px;border:1px solid #ece8f6;background:#f6f3ff;font-weight:bold;width:110px;vertical-align:top">${k}</td>
              <td style="padding:10px 12px;border:1px solid #ece8f6;white-space:pre-wrap">${esc(v)}</td>
            </tr>`,
          )
          .join("")}
      </table>
      <p style="color:#77708a;font-size:13px;margin-top:16px">Sent from the Book a Demo form on pavakie.com. Reply to this email to answer ${esc(name)} directly.</p>
    </div>`;

  await getTransport().sendMail({
    from: `"Pavakie Website" <${SMTP_USER}>`,
    to: MAIL_TO,
    replyTo: `"${name.replace(/"/g, "")}" <${d.email}>`,
    subject: `New demo request: ${name}`,
    text,
    html,
  });
}
