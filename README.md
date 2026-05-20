# Bookanic — Accounting & Compliance Website

Next.js App Router site for an Indian bookkeeping, accounting, taxation, and compliance company.

## Install

```bash
npm install
node scripts/gen-images.js
```

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build (SSG)

```bash
npm run build
npm start
```

Pages are statically generated at build time by default (no dynamic server data).

## Structure

- `app/` — routes (Home, Services, About, Reviews, Contact)
- `components/` — UI pieces (Navbar, Footer, cards, slider)
- `data/` — JSON-like JS data files
- `public/images/` — placeholder images
- `styles/` — extra CSS (Slick overrides)

## Add a new service

Edit `data/services.js` and add an object to the `services` array. It appears on Home and Services pages automatically.

## Reuse components

Import from `@/components/...` — e.g. `SectionContainer`, `PageHero`, `ServiceCard`, `CTASection`.
