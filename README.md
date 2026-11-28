# SANTPOL — Private Real Estate (proof of concept)

A premium, bilingual (EN/ES) luxury real estate brokerage website for the Dominican Republic, Barcelona and Madrid.

## Run locally

Requires Node.js 20+.

```bash
cd santpol
npm install
npm run dev        # http://localhost:3000
```

Static build (output in `out/`):

```bash
npm run build
```

## Deployment

The site is exported as static files and published to GitHub Pages from the `gh-pages` branch:

```bash
npm run deploy
```

`scripts/deploy.sh` builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` so assets resolve under the project URL, then force-pushes `out/` to `gh-pages`. Language, currency, units and saved properties are stored in the visitor's browser (localStorage), so no server is needed.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · CSS-variable design tokens · Framer Motion · Lucide · Leaflet + OpenStreetMap (no API key).

## Structure

```
src/
  styles/tokens.css        Design tokens (palette, type, spacing, motion). Swap brand directions here.
  app/globals.css          Tailwind theme mapping + component classes (buttons, fields, chips…)
  lib/
    types.ts               Domain model (Property, Destination, Collection, Advisor, JournalArticle)
    repository.ts          Data-access layer — the only thing pages talk to
    filters.ts             Search / filter / sort logic (shared server + client)
    data/
      gades-stackhouse.ts  Test inventory transcribed from @gadestackhouse (18 listings)
      properties.ts        Fictional demo listings (7) — rentals and Caribbean coverage
      destinations.ts      Destinations + lifestyle collections
      journal.ts           Journal articles
      advisors.ts          Fictional advisors (placeholder phone numbers)
      images.ts            Unsplash photography library (Unsplash License)
    i18n/dictionaries.ts   EN / ES UI strings
    format.ts              Price, currency conversion, area units
  components/              layout, property, search, map, forms, editorial, ui
public/listings/<slug>/    Listing photography (from the source Instagram posts)
```

To connect a CMS, CRM or MLS feed later, reimplement the functions in `lib/repository.ts` — components consume only the `Property`/`Destination` types.

## Private concierge

`/concierge` replaces destination-first search with a brief: lifestyle (up to four), buy/rent and budget, optional destinations (or "recommend for me"), household, bedrooms and timing. `lib/concierge.ts` ranks the inventory against the brief, explains each recommendation, and builds a chauffeured discovery itinerary (arrival, orientation drive, private viewings, debrief). The homepage hero starts the brief directly. The brief is kept in the visitor's browser; the final request form is demo-only.

## Pages

Home · Private concierge · Buy · Rent · Property detail · Destinations (index + Dominican Republic / Barcelona / Madrid) · Collections (index + 8 filtered collections) · Saved · Sell with SANTPOL · About · Private brokerage services · Journal (index + articles) · Contact / private consultation · Legal placeholders.

## Demonstration notes

- **Inventory**: 18 listings come from the public Instagram account @gadestackhouse, used as test inventory with the account holder's permission; only facts stated in the posts are recorded (missing figures show "On request"), coordinates are neighbourhood-level, and each detail page credits and links the source post. 7 further listings are fictional and labelled as such.
- **Forms** validate input but are not connected to a backend; they show an explicit "demonstration mode — not sent" notice.
- **Currency** conversion uses a fixed demo rate (`USD_PER_EUR` in `lib/format.ts`).
- **Maps** use OpenStreetMap tiles; switch to a commercial tile provider for production traffic.
- Advisor names, phones and emails are placeholders.
