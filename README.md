# RJ International Travels — Frontend

Frontend website and internal lead-creation interface for **RJ International Travels** (IATA-accredited, Canada-based travel agency).

## Setup & Scripts

```bash
npm install
npm run dev
```

To build static production files into `dist/`:

```bash
npm run build
```

## Routes

- `/` — Public landing page (`Home`) with hero, floating quote request form, services, clickable destinations, trust overview, contact details, and footer.
- `/create-lead` — Internal **Create Lead** form (`Agent Portal` link in the footer) with searchable country-code phone input, Mountain Time (`America/Edmonton`) follow-up scheduling, Tiptap rich-text notes editor, and `localStorage` draft persistence.

## Editing Static Content

All copy, phone numbers, email addresses, office locations, service descriptions, destination cards, image paths/URLs, and form select options live in:

- `src/data/content.js`

Hero carousel images are stored locally under `public/images/hero/` and configured via `SITE_CONTENT.hero.backgroundImages` and `SITE_CONTENT.hero.carouselIntervalMs` (`1600` ms) in `src/data/content.js`. Update `SITE_CONTENT` to change text, links, or images without touching component code.
