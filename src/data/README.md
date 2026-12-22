# Structured data

Hand-edited, source-backed data files. `npm run validate` (also run as
`prebuild` and in CI) checks every file below; an error names the file, the
entry and the field.

| File | Drives | Key |
|---|---|---|
| `money-law.json` | Money Law & Reserve tracker on `/texas-bitcoin-law-timeline#money-law-tracker` | `id` |
| `reserve-ledger.json` | Reserve ledger on `/texas-strategic-bitcoin-reserve#reserve-ledger` | `stages[].id` |
| `grid-scenarios.json` | Curtailment explorer on `/bitcoin-mining-ercot#curtailment-explorer` | `constants[].id`, `scenarios[].id` |
| `events.json` | `/events`, city hubs, flyers, `/start-here` counts | `meetups[].name`, `conferences[].name` |
| `related-reference.json` | "Primary sources & related reference" block on key long-form pages | `pages[].path` |
| `texas-cases*.json` | Case tracker. **Generated upstream** by `project1960`; do not hand-edit | – |
| `enforcement-proceedings.json` | Declared release→proceeding groupings for the content audit | `proceedings[].proceeding_key` |
| `grid-capacity-claims.json` | Capacity claims by status (`proposed` · `contracted` · `energized`) | `claims[].id` |
| `briefs.json` | Texas Bitcoin Brief on the homepage (strict contract: `schemas/brief.schema.json`) | `items[].source_url` |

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
| `additional_sources` | no | `[{ "label", "source_url", "last_verified" }]` corroboration |
| `related_href` | no | On-site path to the deep page |
| `last_verified` | yes | `YYYY-MM-DD` you last checked the source |

Reserve **custody status** rows are *not* here. They come from
`src/lib/custody.ts`, so the custody watch page and the tracker share one record.

## `events.json` → `cities[]`

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | URL segment, kebab-case |
| `published` | yes | First publication timestamp of the city hub and its companion flyer (repository history); preserved across verification updates. |
| `name`, `region` | yes | Display |
| `summary` | yes | Local context; claims must be supported by `source_url` |
| `district_slug` | yes | `northern` · `southern` · `eastern` · `western` (federal district for the case-tracker link) |
| `related` | no | `[{ "href", "label" }]` on-site links |
| `source_url`, `source_label`, `last_verified` | yes | As above |

## `reserve-ledger.json`

- `stages[]`: `id`, `title`, `state` (`done` · `current` · `upcoming`; one `current`, or none after a documented award), `summary`, `source_url`, `source_label`, `last_verified`, optional `date`.
- `funds.appropriated_usd`; `funds.tranches[]`: `title`, `date`, `amount_usd`, `summary`, source fields. Deployed and undeployed totals are computed from these.
- `comptroller`, `committee.members[]`: who holds custody and who advises; each block has source fields.
- `eligibility`: `floor_usd`, `window_months`, the statutory `rule` with its source, and `assets[]` (`name`, `market_cap_usd`, `as_of`, `summary`, source fields).

- `office`: the latest comptroller transition (`title`, `date`, `summary`, source fields).
- `legislative[]`: upcoming legislative dates (`id`, `title`, `date`, `summary`, source fields). `date` may be in the future.
- **Milestones panel** (`#reserve-milestones` on the reserve page) is derived from all of the above by
  `src/lib/reserve-milestones.ts`. A dated row shows *Confirmed on record* once its date has arrived in Texas;
  the custody RFP and direct custody stay *Pending* until their stage `state` is `done`; the report stays
  *Pending* until `reporting.status` is `published`. Pages that say "no award as of …" read the RFP stage's
  `last_verified`, so re-checking the ESBD means bumping that one field.
- After `reporting.due` passes, `npm run validate` fails while `status` is still `pending`: check the
  comptroller's site, then set `published` (with `filing_url`) or `late`.
- `reporting`: the § 403.708 report (`statute`, `due`, `status`: `pending` · `published` · `late`, `summary`, source fields). `due` may be in the future.

The `structure` record identifies Fund 1018 in the Comptroller’s Manual of Accounts.

1. When the report appears, set `reporting.status` to `published`, add the official `filing_url`, and record the check date. Distinguish the `snapshot_date` holdings from subsequent purchases in `reporting.summary`. The reserve, Comptroller and report pages display that summary beside the official filing link.
2. When ESBD posts an award, update the `rfp` stage, its source and verification date. Record direct custody only when there is separate evidence of a transfer.
3. Run `npm run validate` and `npm run build`, then review the shared status on the reserve, Comptroller, holding, investment and report pages.

## `grid-scenarios.json`

- `constants[]`: sourced figures the model uses. The explorer requires `fleet_mw`, `curtail_share`, `eea` (`[EEA1, EEA2, EEA3]` MW thresholds) and `offer_cap`.
- `scenarios[]`: illustrative presets (`price` $/MWh, `hashprice` $/PH/day, `efficiency` J/TH, `reserves` MW), each tied to the real event it is modeled on.

## Outbound links

`npm run check-links` requests every https URL in these files including the directory in `events.json`. Only 404/410 and dead domains fail it; bot walls and timeouts are listed to check by hand.

## `events.json`

- `cities[]`: regional hub records in directory order. A region can have zero verified meetups.
- `meetups[]`: `name`, `metro` (must match a unique city name), `category` (`Community` · `Builders`), `cadence` (qualitative; never a specific date), `platform` (`Meetup` · `X` · `Web`), `bitcoin_only`, `focus`, `url` (organizer page), `source_url`, `last_verified`.
- `conferences[]` records the organizer URL, verification date, edition year, the directory publication date for that edition (`edition_record_published`), ISO start/end dates (null when unknown), and next edition status. An announced window can be stored without guessing exact dates. Dates remain current through the end date in Texas. A completed edition links back to its organizer.

## `related-reference.json`

- `pages[]`: `path` (a real route), `sources[]` (`label`, https `source_url`; at least one), `related[]` (`href`, `label`), `last_verified`.

## Build-time link checks

`npm run validate` also confirms that every on-site `href`/`path` in these files maps to a route in `src/app` (or a city hub), and that every `/texas-bitcoin-glossary#term-…` anchor matches a term in `src/lib/glossary.ts`.

## Partner records

`partners.json` may contain an empty `partners` array. No contract is implied.
Each record requires a unique kebab-case slug, name, category (exchange, sweepstakes,
crypto-casino, custody, hardware, mining or other), HTTPS url, code (text or null),
utm (object of utm_medium, utm_campaign, utm_term, utm_content or utm_id strings),
status (draft, paused or live), disclosure_note, fee_model (flat or referral),
last_verified (ISO date), allowed_paths and excluded_paths (exact paths), and
texas_record (text or null). Record the Texas evidence before going live.
Only activate after the covenant merges and the agreement and destination have been checked.
Flat acknowledgments carry no link or code. Referral URLs use the code query parameter
and a fixed utm_source. Confirm those parameters with the partner before activation.
Commercial page metadata lives in site-index.ts. New inventory requires a policy review
and an explicit entry in partner-policy.mjs. Exclusions win. Redeploy after pauses.
Weekly link checks test live destinations. Recheck terms within 90 days or pause the record.

## Gambling bills

`gambling-bills.json` follows the 90R gambling subject index. Copy the bill ID,
author, filed date, caption, latest action and source_url from each history.
Use null for an unlisted sponsor or committee. Recheck both chambers before
updating last_verified on the individual bill and the index.

## Content audit (`npm run audit-content`)

`scripts/audit_content.ts` runs after `validate` in `prebuild` and checks the
data against the contracts in `schemas/`. Errors fail the build; warnings are
documented conditions. The full report goes to `build-reports/content-audit.json`.

- **ReserveSnapshot** is derived from `reserve-ledger.json`. If
  `reporting.snapshot_date` is earlier than a purchase (or a recorded
  `funds.appropriation_date`), the audit fails unless `reporting.reconciliation_note`
  explains how to read the two dates. The mark price must postdate every purchase,
  and a published filing cannot predate the cutoff it reports.
- **EnforcementRecord** groups DOJ releases into proceedings. Cross-posted
  releases (same title and district, dates no more than a day apart) merge
  automatically; declare other groupings in `enforcement-proceedings.json` with
  the basis for each. The audit emits raw release counts and deduplicated
  proceeding counts, and fails if two releases of one proceeding both carry a
  reviewed amount in `src/lib/forfeiture-reviews.ts`.
- **GridCapacityClaim** rows are reported as proposed, contracted and energized,
  each split into gross power, IT load and unspecified. The buckets are never
  added together. Every `source_url` must already be cited in `src/lib` or
  `src/data`, and a site the map lists as announced cannot carry contracted or
  energized capacity.
- **Briefs and update cards** each need an ISO date (`as_of`, or `date` on update
  cards) and an https `source_url`.

`npm test` runs the fixture tests in `scripts/*.test.*`.
