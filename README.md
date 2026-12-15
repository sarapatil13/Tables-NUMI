# NUMI — Maths Adventure

A playful multiplication learning app for children ages 5–10, covering tables 1–30.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Open the local Vite URL. Create an optimized static deployment bundle with `npm run build`, and serve `dist/` from any static host. Configure the host to fall back to `index.html` for app routes.

## What works

- Story-led lesson, equal groups, narrated table recitation and independent questions.
- Seven playable practice modes with different visual interactions.
- 300 individual equation records, retry scheduling, mixed-table due review and conservative cross-session mastery estimate.
- Local IndexedDB persistence, localStorage fallback, family progress overview, learning speed, language selector and optional voice answer setting.
- English, Hindi, Kannada and Marathi UI copy, responsive mobile layouts and reduced-motion support.

## Current limitations

- Web Speech voice availability and pronunciation depend on the browser and installed voices. Voice answers are currently a settings preference only; microphone recognition is not wired into the lesson.
- Handwriting input, robust independent child profile creation, pet/customization inventory and session duration tracking need follow-up implementation.
- The seven modes use distinct interaction treatments, but the learning round is still short-form and does not yet include level-specific scoring or unlock economies.
- PWA manifest is present; offline service-worker caching and install icons remain to be added.
- Translation coverage is complete for primary navigation and feedback, but some parent report and lesson helper text remains English.

## Privacy

Progress is stored locally in the browser. Speech synthesis sends no recording. No analytics or advertising SDK is included.

## Checks

Run `npm test` and `npm run build`.
