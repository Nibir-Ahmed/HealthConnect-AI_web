# HealthConnect

Telehealth and symptom triage web app built with React, Vite, Tailwind CSS, and Firebase.

Live: https://health-connect-ai-nine.vercel.app

## What it does

- **Symptom checker**: English, Banglish, and Bangla symptom intake using a local knowledge base + Groq API, with instant `999` alerts for emergency symptoms.
- **Doctor booking and chat**: Verified doctor directory with live active status, slot booking, and doctor-patient chat.
- **Prescriptions**: Doctors issue prescriptions from appointments; patients view and print them from appointments or records.
- **Health vault and emergency card**: Upload medical files (PDF, JPG, PNG up to 10 MB) and export a printable emergency card.
- **Feedback portal**: Any user (guest, patient, or doctor) can report an issue; admins review and resolve reports.
- **Admin panel**: Doctor verification, user role management, blog posts, problem reports, and system settings.

## Project layout

```
src/
  modules/
    triage/        Symptom checker, knowledge base, patient dashboard
    telemedicine/  Doctor directory, booking, chat, prescriptions, doctor portal
    vault-auth/    Login, register, auth context, route guards, health vault, profile
    admin/         Admin dashboard, verifications, users, blogs, reports, settings
  shared/          Layout, navbar, footer, feedback page, Firebase/DB/API helpers
  Router/Route.jsx Routes by role
  App.jsx          Page titles and maintenance mode check
```

Docs and team ownership notes are in [role.md](role.md) and [docs/VIVA_AND_CODE_OWNERSHIP.md](docs/VIVA_AND_CODE_OWNERSHIP.md).

## Running locally

```bash
npm install
```

Add `.env` in the project root:

```env
VITE_GROQ_API_KEY=
VITE_GROQ_MODEL=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Start dev server or build:

```bash
npm run dev
npm run build
```

Deploy Firestore rules:

```bash
npx firebase-tools deploy --only firestore:rules
```
