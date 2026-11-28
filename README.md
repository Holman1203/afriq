# AFRIQ Humanitarian and Development Aid Initiative (AHDAI)

Website for AHDAI, a woman-led national NGO based in Maiduguri, Borno State, Nigeria.

Built with [Next.js](https://nextjs.org) (App Router, TypeScript).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/` — routes: home, about, programmes (+ one page per sector), where-we-work, get-involved, contact, and policy pages
- `components/` — shared header, footer, page hero and interactive sections
- `lib/data.ts` — all site copy and lists (programmes, regions, contacts)
- `public/assets/` — images; `public/assets/field/` holds AHDAI's own field photos

## Before launch

- Policy pages (privacy, safeguarding, complaints) are drafts awaiting AHDAI approval.
- The volunteer and contact forms do not send submissions yet.
- The Executive Director portrait is a placeholder (`ED_PORTRAIT` in `components/sections.tsx`).
