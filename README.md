# LUMA 2.0 — Personal Digital Privacy Intelligence

**Your digital life. Your data. Your control.**

LUMA is a privacy-first personal digital exposure intelligence and online safety platform designed for teens, young adults, students, parents, and educators.

## What LUMA Does

- **Discover**: Interactive 12-node Digital Footprint map (`/footprint`), evidence-classified Exposure Intelligence (`/exposure`), and 9-category Privacy Radar (`/radar`).
- **Understand**: Live Website Inspector (`/connections`) inspecting real HTTP security headers, `Set-Cookie` flags, external third-party script hosts, and privacy policy links; Privacy Policy Explainer & Have I Been Pwned Public Breach Catalog lookup (`/data-tracking`); 14 interactive animated cybersecurity lessons (`/learning`).
- **Protect**: 4-Phase Prize-Bait & Data Breach Chase simulated control + 12 threat scenarios + offline URL Anatomy Inspector (`/safety-lab`), Profile Reality Check (`/profile-check`), and Protection Center with custom tasks & GDPR/CCPA request template builder (`/protection`).
- **Sync & Control**: Firebase Authentication (Google Sign-In, Email/Password, Password Reset) at `/auth` with row-isolated Cloud Firestore persistence (`users/{uid}`), JSON data export, and account deletion (`/settings`).

## Supported Languages

LUMA includes an instant language switcher (`EN | SQ | MK | BCMS`) in the top navigation bar:
- **Albanian (`SQ` — Shqip)**
- **Macedonian (`MK` — Македонски)**
- **BCMS (`BCMS` — Bosanski / Hrvatski / Crnogorski / Srpski)**
- **English (`EN`)**

## How to Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For production build verification:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Known Limitations

- **Live Website Inspector**: Inspects the initial unauthenticated HTTP response and HTML returned by the server; scripts injected dynamically via client-side JavaScript after page load require browser DevTools.
- **Data Breach Awareness**: Searches Have I Been Pwned's public breach catalog by service/domain name. Checking a specific personal email address requires configuring `HIBP_API_KEY` server-side.
- **Privacy Policy Explainer**: Provides educational summaries with verbatim excerpts and is not legal advice.
- **No Private Account Scraping**: LUMA never requests third-party passwords, MFA recovery codes, or scrapes private social profiles.
