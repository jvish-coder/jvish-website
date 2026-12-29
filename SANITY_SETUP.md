# Sanity setup for Jvish

The website reads Sanity project `48dkmewt`, dataset `production`. Those values are the defaults in the app, so the published preview uses them without extra host variables. They are public project identifiers, not secrets. No API token is required for public reads.

If Sanity returns no documents, every page keeps using the verified seed content in `lib/seed-data.ts`.

## Studio

Studio is embedded at `/studio`.

1. Open `/studio` and sign in with a Sanity account that can access project `48dkmewt`.
2. In the Sanity project, open **API → CORS origins** and add `https://jvish.my` and `https://www.jvish.my`. Allow credentials.
3. `http://localhost:3000` is already usable for local editing when that origin is allowed.
4. GitHub Pages does not rewrite nested Studio URLs. If a refreshed Studio link 404s, open `/studio/` again, or use a hosted Studio from `npx sanity deploy`.

## Publishing to the live site

The GitHub Pages build reads published Sanity documents. After a publish, the site updates when the Pages workflow runs. That workflow runs on pushes to `main`, every day at 01:00 UTC, and when GitHub receives a `repository_dispatch` event of type `sanity-publish`.

A Sanity webhook can send that dispatch. The webhook needs a GitHub token that can call the repository dispatch API for `jvish-coder/jvish-website`. Store the token in the Sanity webhook settings. Do not put the token in this repository.

## Importing the seed documents

`sanity/seed/seed.json` holds the current events, services, FAQ items, and site settings. Image fields are described in `sanity/seed/README.md`. Upload each `_imageUrl` into Sanity, then attach the returned asset to the matching image field before import. Do not import `_imageUrl` or `_galleryUrls` as schema fields.

## Editing later

When Sanity has published documents, the site reads those instead of the seed file. For a new event photo, open the Event in Studio, drop the photo into **Hero image**, add alt text, and publish.
