# Pavakie Website

React (Vite) site + a small Node.js server (Express) that serves the site and emails **Book a Demo** requests
to support@pavakie.com with Nodemailer. Hosted on **Hostinger** (Node.js Web App, deployed from this GitHub repo).

## Structure

```
client/          React site (Vite) — pages and sections in client/src/landing
server/index.js  Production server: serves client/dist, POST /api/demo, GET /api/health
server/mailer.js Nodemailer (Google Workspace SMTP) → support@pavakie.com
```

## Run locally

```
npm install
npm run dev        # site on http://localhost:5173 (or next free port), API on :3001
```

To send real emails locally, set `SMTP_PASS` in your shell before `npm run dev`.
Without it the form answers with "please email support@pavakie.com".

## Before pushing

Hostinger serves the committed `client/dist`, so run `npm run build` and commit `client/dist` with every site change.

## Hostinger settings (Websites → Web Apps)

| Setting         | Value                                   |
|-----------------|-----------------------------------------|
| Repository      | pavakie2024/pavakie-website, branch main |
| Node.js version | 22 (20 or newer)                        |
| Build command   | `npm run build`                         |
| Start command   | `npm start`                             |
| Entry file      | `server/index.js`                       |
| Output folder   | `client/dist` (served by the server)    |

Environment variables:

| Name        | Value                                                        |
|-------------|--------------------------------------------------------------|
| `SMTP_PASS` | Google **app password** for support@pavakie.com (keep secret) |
| `SMTP_USER` | `support@pavakie.com` (default)                              |
| `MAIL_TO`   | `support@pavakie.com` (default)                              |

Check `https://pavakie.com/api/health` after deploying: `"email": "configured"` means SMTP_PASS is set.
