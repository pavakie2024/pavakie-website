import nodemailer from "nodemailer";

// pavakie.com mail runs on Google Workspace. SMTP_PASS is a Google app password for SMTP_USER.
const SMTP_USER = process.env.SMTP_USER || "support@pavakie.com"; // account that sends
const MAIL_TO = process.env.MAIL_TO || "support@pavakie.com"; // inbox that receives requests

export const mailConfigured = () => Boolean(process.env.SMTP_PASS);

let transport;
function getTransport() {
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transport;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Emails a "Book a Demo" request to the support inbox; Reply goes to the requester. */
export async function sendDemoMail(d) {
  const name = `${d.firstName} ${d.lastName}`;
  const rows = [
    ["Name", name],
    ["Email", d.email],
    ["Phone", d.phone ? `${d.countryCode} ${d.phone}` : "Not given"],
    ["Message", d.message || "No message"],
  ];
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
    replyTo: `"${name.replace(/["\r\n]/g, "")}" <${d.email}>`,
    subject: `New demo request: ${name.replace(/[\r\n]/g, " ")}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html,
  });
}
