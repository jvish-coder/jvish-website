# Jvish Sdn Bhd — Phase 2 website

Next.js App Router site for Jvish Sdn Bhd, with Sanity CMS schemas and a verified seed-data fallback.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Studio lives at `/studio`.

## GitHub Pages

`jvish.my` is published from this repository. `npm run build` writes a static export to `out/`, including `CNAME` (`jvish.my`). Serve that folder with any static file server. `npm run start` is not used, because the site is a static export.

The Pages workflow rebuilds on pushes to `main`, on a daily schedule, and when a `sanity-publish` repository dispatch arrives. GitHub Pages must be set to deploy from GitHub Actions. Until that setting changes, Pages keeps publishing the files on `main`.

Studio is exported at `/studio/`. A refresh of a nested Studio URL, such as `/studio/structure`, is not rewritten by GitHub Pages. For day-to-day editing, deploy the hosted Studio with `npx sanity deploy` (for example `jvish.sanity.studio`).

The previous static site is preserved on the `legacy-site` branch and the `legacy-site-2026-12-29` tag.

## Content

- Verified copy and images come from the live Jvish site and `jvish-coder/jvish-website`.
- The site reads the Jvish Sanity project `48dkmewt`, dataset `production`.
- If Sanity returns no documents, `lib/content.ts` keeps using `lib/seed-data.ts`.

See `SANITY_SETUP.md` for the CMS setup.

## Tracking

Google Ads and GA4 stay off until the IDs are set. See `TRACKING.md`.

## Scripts

- `npm run dev` — local server
- `npm run build` — production static export to `out/`
- `npm run lint` — ESLint
