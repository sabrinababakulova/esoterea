# Esoterea

Esoterea is a Next.js 16 (App Router) web app for horoscope-themed content, zodiac pages, gated user flows, and a global community chat.

## Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS 4
- Firebase Auth (Google) + Firestore
- Lucide React icons

## Routes

- `/` — home
- `/horoscope` — zodiac overview
- `/horoscope/[signId]` — per-sign details + agent UI
- `/chat`, `/news`, `/games` — community/content sections
- policy/support placeholders: `/privacy`, `/terms`, `/faq`, `/rules`, `/feedbacks`, `/dream-interpretation`, `/palm-reading`

## Setup

1. Install deps:
   ```bash
   npm install
   ```
2. Create `.env.local`:
   ```bash
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

## Notes

- Firebase is initialized only when env vars are present in browser runtime.
- Chat currently uses Firestore directly from client and should be protected by strict Firestore security rules.
