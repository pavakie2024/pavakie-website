# Pavakie Web

React (Vite) frontend + Node.js API (Express on Firebase Cloud Functions) + Firestore + Storage + Auth, hosted on Firebase Hosting.

## Structure

```
Pavakie Web/
├── client/                 React app (Vite)
│   ├── src/
│   │   ├── App.jsx         Routes / pages
│   │   ├── lib/firebase.js Firebase SDK init (auto-uses emulators in dev)
│   │   └── lib/api.js      fetch wrapper for /api (sends auth token)
│   └── .env.example        Firebase web config template
├── functions/              Node.js backend (Express → Cloud Function "api")
│   └── src/
│       ├── index.js        Function entry
│       ├── app.js          Express app + routes
│       ├── middleware.js   requireAuth (verifies Firebase ID token)
│       └── routes/
├── firebase.json           Hosting, Functions, Firestore, Storage, Emulators
├── firestore.rules         Database security rules
├── storage.rules           File storage security rules
└── package.json            Root scripts (npm workspaces)
```

## Run locally (no Firebase account needed)

Requires Java 11+ for the Firestore emulator.

```
npm install
npm run dev
```

- App: http://localhost:5173
- Emulator UI (DB, Auth, Storage): http://localhost:4000
- API: http://localhost:5173/api/health

Local emulator data is saved to `.emulator-data/` on exit.

## Connect to a real Firebase project

1. Create a project at https://console.firebase.google.com (enable Firestore, Auth, Storage; Functions need the Blaze plan).
2. `npx firebase login`
3. `npx firebase use --add` → pick the project, alias `default`.
4. Copy `client/.env.example` → `client/.env.local` and paste the web app config.
5. Update `projectId` in the `emulators` script in `package.json` if you want emulators to mirror it.

## Deploy

```
npm run deploy            # everything
npm run deploy:hosting    # frontend only
npm run deploy:functions  # API only
npm run deploy:rules      # Firestore + Storage rules
```

`/api/**` on the hosted site is routed to the `api` function; everything else serves the React app.

## Book a Demo emails (Nodemailer)

`POST /api/demo` emails each request to **support@pavakie.com** with Nodemailer through Google Workspace SMTP
(`smtp.gmail.com:465`, sending as support@pavakie.com) and keeps a copy in Firestore `demoRequests`.

The SMTP password is a Google **app password** for support@pavakie.com, stored as a Firebase secret (never in git):

```
npx firebase functions:secrets:set SMTP_PASS
```

Locally, put `SMTP_PASS=<app password>` in `functions/.secret.local` (git-ignored) to send real emails from the emulator;
without it the request is saved and the email is skipped.

## Deploy (Firebase project `pavakie-website`)

Needs the Blaze plan (Cloud Functions) and `npx firebase login` once.

```
npm run deploy          # build the site, deploy Hosting + Functions
```
