# Sanity seed

`seed.json` is an array of documents for project `48dkmewt`, dataset `production`.

It contains:

- 12 `event` documents, with `_id` values such as `event-fitarch-walkathon-2026`
- 4 `service` documents, with `_id` values such as `service-mall-roadshows-concourse-activations`
- 5 `faqItem` documents, with `_id` values `faqItem-1` through `faqItem-5`
- 1 `siteSettings` document, with `_id` `siteSettings`

## Image fields

Only `event` documents have images. The seed file does not include Sanity asset references, because the images still need to be uploaded.

| Seed field | Belongs to | What it holds |
| --- | --- | --- |
| `_imageUrl` | `heroImage` | Public HTTPS URL of the hero photo |
| `heroImage.alt` | `heroImage` | Hero alt text |
| `_galleryUrls` | `gallery` | Public HTTPS URLs, in the same order as `gallery` |
| `gallery[].alt` | `gallery[]` | Alt text for the gallery photo at the same index |

Each URL is `https://raw.githubusercontent.com/jvish-coder/jvish-website/main/images/<file>`.

`service`, `faqItem`, and `siteSettings` have no image fields.

## Import notes

Upload each URL to Sanity, then set `heroImage.asset` and each `gallery[].asset` from the upload result. Keep the alt text. Remove `_imageUrl` and `_galleryUrls` before creating the documents, because those helper fields are not in the schema.
