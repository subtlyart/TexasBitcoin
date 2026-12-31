# TexasBitcoin.com

The authority on Bitcoin in Texas – where Bitcoin meets the physical world
(energy, the grid, the largest mines in North America) and the financial future
(the money law, a state reserve, and programmable money built on the hardest
base layer).

Live at [texasbitcoin.com](https://texasbitcoin.com). Deployed on Vercel from `main`.

## Positioning

A focused **research and reference** publication. Bitcoin-first, with
"Bitcoin" in the name standing for the wider cryptocurrency space. Other
assets are in scope when they have a Texas record (law, history, markets or
enforcement) or when knowing them helps Texans protect their Bitcoin.
Examples: privacy coins such as Zcash and Monero, and stablecoins and smart
contracts as layers that settle to Bitcoin. Not financial,
investment, legal, or tax advice. We do not custody, transmit, or facilitate
transactions in any digital asset.

The editorial spine is a **layered stack anchored in Texas**:

- **Base layer – principles:** trustless settlement, self-custody, proof-of-work.
- **The grid:** ERCOT, mining economics, demand response.
- **The money law:** Memo 1037 → SB 21 reserve → HB 1056 gold-backed currency.
- **Programmability – the frontier:** Lightning, Taproot Assets, Bitcoin-settling layers.

Every datable legal, legislative, or historical claim is cited to a primary
source. Where the record cuts against the thesis, the page says so (the
"honest counterweight" section in `CONTENT-TEMPLATE.md`).

## What's on the site

Around 80 routes (77 standalone pages plus the homepage, the hidden `/the-seam`,
and the case tracker's generated per-case and per-district pages), organised
into wings:

| Wing | Pages |
|---|---|
| **History & places** | `/history-of-bitcoin-in-texas` (cornerstone), `/texas-crypto-archive`, `/early-bitcoin-merchants-texas`, `/central-texas-gun-works-bitcoin`, `/rockdale-texas-bitcoin`, `/fort-worth-bitcoin`, `/ross-ulbricht-silk-road-bitcoin` |
| **Law & policy** | `/what-texas-law-says-about-bitcoin`, `/texas-bitcoin-law-timeline`, `/texas-strategic-bitcoin-reserve`, `/texas-bitcoin-reserve-game-theory`, `/who-holds-the-texas-bitcoin-reserve`, `/texas-bitcoin-reserve-report`, `/texas-gold-vs-bitcoin`, `/texas-bitcoin-bills-that-died`, `/texas-bitcoin-bills-2027`, `/bitcoin-estate-planning-texas` |
| **Enforcement** | `/texas-bitcoin-case-tracker` (+ per-case and per-district pages), `/texas-crypto-enforcement-report`, `/texas-crypto-kiosk-scams` |
| **The grid** | `/bitcoin-mining-ercot`, `/puct-58000-large-load-grid-fees`, `/bitcoin-mining-map-texas`, `/bitcoin-mining-calculator-texas`, `/texas-bitcoin-miners-ai-pivot`, `/elon-musk-bitcoin-energy`, `/did-bitcoin-mining-cause-the-2021-blackout`, `/rented-hashrate-cloud-mining`, `/bitcoin-energy-engineering-texas` |
| **Base layer & frontier** | `/run-a-bitcoin-node-texas`, `/bitcoin-frontier-stack-texas` |
| **People – office** | `/greg-abbott-bitcoin`, `/dan-patrick-bitcoin`, `/ted-cruz-bitcoin`, `/kelly-hancock-bitcoin`, `/don-huffines-bitcoin`, `/sarah-eckhardt-bitcoin`, `/glenn-hegar-bitcoin` |
| **People – Legislature** | `/charles-schwertner-bitcoin`, `/angela-paxton-bitcoin`, `/giovanni-capriglione-bitcoin`, `/ken-king-bitcoin`, `/phil-king-bitcoin`, `/lois-kolkhorst-bitcoin`, `/mayes-middleton-bitcoin`, `/nathan-johnson-bitcoin`, `/tan-parker-bitcoin` |
| **Institutions** | `/texas-comptroller-bitcoin`, `/texas-attorney-general-bitcoin`, `/texas-department-of-banking-bitcoin`, `/texas-state-securities-board-bitcoin`, `/texas-public-utility-commission-bitcoin`, `/ercot-bitcoin`, `/texas-blockchain-council` · companies: `/riot-platforms-bitcoin`, `/mara-holdings-bitcoin`, `/core-scientific-bitcoin`, `/cipher-mining-bitcoin`, `/bitdeer-bitcoin`, `/lancium-bitcoin`, `/galaxy-digital-bitcoin`, `/hut-8-bitcoin` |
| **Builders & culture** | `/jimmy-song-bitcoin`, `/lee-bratcher-bitcoin`, `/parker-lewis-bitcoin`, `/pierre-rochard-bitcoin`, `/karin-kusano-bitcoin`, `/satoshi-nakamoto-institute`, `/doctor-bitcoin`, `/doctor-bitcoin-interviews`, `/events`, `/invest-in-texas-bitcoin`, `/texas-bitcoin-resources` |
| **Reference & entry** | `/start-here`, `/texas-bitcoin-glossary` |
| **Trust layer** | `/about` (editorial standards), `/disclaimer` |

Header navigation covers Law & Reserve, Mining & Grid, History, Events and Start Here.

### Figures

Forty-eight pages carry original SVG figures – around 120 in total – drawn from the
same data files that drive the prose (`src/lib/*.ts`). They are theme-aware,
animate only where `prefers-reduced-motion` allows, and are built as chapter
illustrations rather than decoration.

### Case tracker

`/texas-bitcoin-case-tracker` is a data-driven index of federal § 1960 and
cryptocurrency prosecutions in Texas's four districts, with per-case and
per-district pages. Data lives in `src/data/texas-cases*.json` and is produced
by a separate scraper/enricher pipeline (`project1960`) on a change-gated daily
schedule. Editorial exclusions are applied at the site layer in
`src/lib/case-tracker.ts`.

### The Seam

A hidden, unlisted reader journey threaded through five pages and ending at
`/the-seam`. It is intentionally absent from the sitemap, nav, and `llms.txt`.
Internal notes in `SEAM.md`; do not explain it in page copy.

## Editor quick recipes (each about 2 minutes)

- **Add a money-law / reserve milestone:** append an object to
  `src/data/money-law.json` → `milestones` (copy a neighbor; fields in
  `src/data/README.md`), run `npm run validate`. It appears in the tracker,
  sorted by date, with its category filter and counts updated.
- **Reserve ledger** (`/texas-strategic-bitcoin-reserve#reserve-ledger`):
  edit `src/data/reserve-ledger.json`. For an award, update the `rfp` stage with the award notice and verification date.
  Update direct holdings only on evidence of an actual transfer.
  For the first statutory filing, keep the statute in `reporting.source_url`; set `status` to `published`,
  add `filing_url` and summarize the dated snapshot in `summary`. Set `last_verified` on the record you checked.
  See the [reserve update instructions](src/data/README.md#reserve-ledgerjson).
- **Update reserve custody status:** edit `custodyStatus` and bump
  `CUSTODY_LAST_VERIFIED` in `src/lib/custody.ts`. The tracker and the custody
  watch page both read it.
- **Add or update a meetup / conference:** follow the [events curation checklist](#events-curation).

- **Related reference block:** `src/data/related-reference.json`, keyed by page
  path. On-site links and glossary anchors are checked at build time.
- **Add a glossary term:** add it to `terms` in `src/lib/glossary.ts`; to make it
  pop over in articles, add its trigger phrases to `GLOSSARY_MATCH` in the same
  file. Its glossary anchor is `#term-<slug>`.

Checks: `npm run validate` (schemas; runs before every build and in CI) and
`npm run check-links` (outbound sources and meetup links; weekly in
`.github/workflows/link-check.yml`).

## Events curation

The [events directory](https://texasbitcoin.com/events) is free to browse.
Local meetups come first. List active Bitcoin-focused series and use the
Bitcoin-only label when the organizer explicitly limits the scope to Bitcoin.
Include broader conferences when their Texas program has substantive Bitcoin
coverage and describe the wider scope in the listing.

1. Edit [events.json](src/data/events.json). For each meetup, verify recent
   activity, format, focus, and approximate cadence from the organizer.
   Set `url` to the public schedule or RSVP page, `source_url` to the evidence,
   and `last_verified` to the day you checked it. Verify links signed out and
   follow organizer announcements when a group changes platforms.
2. Leave recurring dates and rotating venues with the organizer. If activity or
   the preferred schedule is unclear, record the lead in the PR so it can be
   restored when the organizer confirms it. A reachable page alone does not
   establish that a series is still running.
3. Use `confirmed` for exact organizer-confirmed dates, `tba` for an unconfirmed edition
   (optionally include `announced_window`), and `completed_awaiting_next` after the end date.
   Record when this directory first published the edition record in `edition_record_published`.
   Keep the organizer verification date separate. Static output changes on the next build.
4. Run `npm run verify`. Review
   `/events`, affected city hubs and flyers, and the regional counts on
   `/start-here`. Run `npm run check-links` and manually review any organizer
   pages that return a bot wall or timeout.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS v4 · Node.js 26 ·
lucide-react · Vercel Analytics + Speed Insights. The TypeScript 7 compiler
is `@typescript/native`. The `typescript` package stays on the 6 API so
eslint can load; typescript-eslint does not support 7.0.

## Develop

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # production build
npm run verify   # same gate as CI: lint, types, validated data, build and generated output
```

## Adding a page

1. Read `CONTENT-TEMPLATE.md` for the page anatomy (direct answer, key facts,
   question-shaped H2s, counterweight, FAQ, schema).
2. Put the sourced data in `src/lib/<topic>.ts`; the page and any figures read
   from it.
3. Add the route under `src/app/<slug>/page.tsx` with metadata and JSON-LD.
4. Register it in `src/app/sitemap.ts` (unless it's meant to stay unlisted).

## Structure

```
src/
  app/
    layout.tsx                 # fonts, metadata, schema.org, analytics
    page.tsx                   # homepage – layered thesis + cornerstone feature
    <slug>/page.tsx            # one folder per article / reference page
    texas-bitcoin-case-tracker # index, [slug], district/[district]
    sitemap.ts / robots.ts     # SEO foundation
  components/                  # header, footer, case-tracker, law-timeline,
                               # mining-map, seam-mark, lone-star, youtube-embed,
                               # institutions-block (the wing's shared shelf)
  data/                        # case-tracker JSON (generated upstream)
  lib/                         # site config + one sourced data module per topic
CONTENT-TEMPLATE.md            # AEO/GEO page template
SEAM.md                        # the hidden trail, internal only
ELECTION-2026.md               # Nov 3 / Dec 31 same-day update playbook, internal only
```

## Watchlist

- SB 21 reserve: custodian award (RFP 908-26-1778WS closed July 10; late-August
  execution target missed, no award as of the November 23 re-verify), then the
  first statutory report (due 31 Dec). Stamps live in `src/lib/custody.ts`,
  `reserve.ts`, `hancock.ts`, `huffines.ts`.
- November 3, 2026 general election – **results published**: the people pages
  state Eckhardt defeated Huffines (comptroller), Johnson defeated Middleton
  (AG), and the tracked incumbents (Schwertner, Kolkhorst, Ken King) were
  re-elected; Mizani took Capriglione's HD-98. County canvasses are complete;
  the pages note that final statewide certification (the Governor's canvass,
  November 21 – December 7, 2026) is still pending. **Next:** once the canvass
  is certified, drop the "certification pending" caveats and cite the official
  canvass, per `ELECTION-2026.md`.
- 2027 session bills – `/texas-bitcoin-bills-2027`; pre-filing opened November 9.

### Deployment previews

GitHub Actions checks each pull request. Vercel deploys production from `main`.
Use a `preview/` branch (for example, `preview/metro-flyer`) when a change
needs a hosted preview. Other working branches skip automatic deployments.

Create the preview branch **before** pushing the change. Use a fresh commit
on that branch so the Vercel Git integration sees a new revision. Copying
a SHA that was already skipped may leave the branch without a deployment.

**Verify Vercel release** checks each push to main and preview/** against
GitHub's Vercel deployment records for that exact commit and environment.
A preview passes on Vercel success, without requiring public access to the
protected preview. The job summary links to the preview when available.

Production also requires the public /llms.txt revision and the complete
release checks to match. A missing deployment record fails even when the
site is healthy. The summary separates those outcomes. The push check
runs independently of deployment notifications, and successful production
events recheck the current main revision after redeploys.

For a missing deployment, check the branch name, Vercel Git integration
and build logs. For a stale release, check the domain alias and cache.
Once resolved, run Verify Vercel release from Actions on main or rerun
the latest preview push check. These checks do not initiate deployments.
