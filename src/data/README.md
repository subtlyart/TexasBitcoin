# Structured data

Hand-edited, source-backed data files. `npm run validate` (also run as
`prebuild` and in CI) checks every file below; an error names the file, the
entry and the field.

| File | Drives | Key |
|---|---|---|
| `money-law.json` | Money Law & Reserve tracker on `/texas-bitcoin-law-timeline#money-law-tracker` | `id` |
| `cities.json` | City hubs `/events/<slug>` and flyers `/events/<slug>/flyer` | `slug` |
| `texas-cases*.json` | Case tracker. **Generated upstream** by `project1960`; do not hand-edit | – |

Each file also has a top-level `last_verified` (YYYY-MM-DD).

## `money-law.json` → `milestones[]`

| Field | Required | Notes |
|---|---|---|
| `id` | yes | kebab-case, unique. Also the anchor `#ml-<id>` |
| `title` | yes | Short headline |
| `date` | yes | `YYYY-MM-DD` of the defining act (signing, issuance, filing) |
| `category` | yes | `Statute` · `Reserve Custody` · `Regulatory Guidance` · `Case Law` |
| `status` | yes | `enacted` · `in-force` · `pending` · `died` · `guidance` · `precedent` |
| `actor` | yes | Who acted |
| `summary` | yes | 1–3 self-contained sentences |
| `source_url` | yes | https, **primary source first** (capitol.texas.gov, dob.texas.gov, comptroller.texas.gov, justice.gov) |
| `source_label` | yes | What the link is |
| `additional_sources` | no | `[{ "label", "url" }]` corroboration |
| `related_href` | no | On-site path to the deep page |
| `last_verified` | yes | `YYYY-MM-DD` you last checked the source |

Reserve **custody status** rows are *not* here. They come from
`src/lib/custody.ts`, so the custody watch page and the tracker share one record.

## `cities.json` → `cities[]`

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | URL segment, kebab-case |
| `name`, `region` | yes | Display |
| `metro` | yes (may be `null`) | Must equal a `Metro` in `src/lib/events.ts`. Meetups are joined from there; `null` = no verified group yet |
| `summary` | yes | Local context; claims must be supported by `source_url` |
| `district_slug` | yes | `northern` · `southern` · `eastern` · `western` (federal district for the case-tracker link) |
| `related` | no | `[{ "href", "label" }]` on-site links |
| `source_url`, `source_label`, `last_verified` | yes | As above |
