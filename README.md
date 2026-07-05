# MahadevMatka — Admin Panel (Standalone)

This repository contains the standalone Admin Panel extracted from the main MahadevMatka project. It is a Next.js (App Router) admin console that uses Firebase (client SDK) and Firebase Admin SDK for server-side operations.

IMPORTANT: This copy has all hardcoded secrets removed. You must provide Firebase client and admin credentials via environment variables before running.

Prerequisites
- Node.js 18+ and npm
- A Firebase project with Realtime Database and a service account

Quick start

1. Copy `.env.example` to `.env.local` and fill the values (do NOT commit `.env.local`).

2. Install dependencies:

```powershell
cd MadurMatkaadmin
npm install
```

3. Run in development:

```powershell
npm run dev
```

Environment variables

There are two groups of variables:
- Client-side (prefixed with `NEXT_PUBLIC_`) used by the browser Firebase SDK.
- Server-side admin credentials used by the Firebase Admin SDK.

Required variables (see `.env.example`):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_DATABASE_URL`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (use `\n` for line breaks if setting in single-line env)
- `FIREBASE_DATABASE_URL`

Security notes
- Never commit service account keys (`FIREBASE_PRIVATE_KEY`) into source control.
- Use secrets managers or repository-provided encrypted secrets (GitHub Actions secrets) when deploying.

What I changed when extracting
- Replaced hardcoded client Firebase config with environment variables.
- Rewrote the Firebase Admin helper to require environment variables and removed the private key from the code.
- Removed unrelated pages and APK artifacts.

Development & Deployment

- Development: `npm run dev`
- Production build: `npm run build` then `npm run start`

If you want me to push this cleaned project to a new GitHub repository for you, tell me and I can run the push commands (you will need to authenticate if required).

Contact

If anything is missing from the admin UI in this standalone copy, tell me which feature/page you want included and I'll add it.
