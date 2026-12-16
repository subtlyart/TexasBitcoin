# 2027 session — gambling legalization prep playbook

*Internal doc. Started December 16, 2026. Background prepared before the
session opens, so coverage starts from primary records instead of a research
day. Nothing here is published. Every claim below came from **secondary
reporting** and is tagged `[verify]` until it is checked against the primary
record (Texas Legislature Online, the Secretary of State, Texas Ethics
Commission filings). The `/about` rules apply: primary sources first, every
claim with a date cited.*

## Why this belongs on a Bitcoin site

Do not write general gambling coverage. Write only where the fight touches
the site's beat:

1. **Prediction markets.** Kalshi, Polymarket and others sell event contracts.
   Several settle in crypto or stablecoins. Dan Patrick had directed the
   Senate to study prediction markets for the 2027 session `[verify: interim
   charge text]`. Whether that charge survives the change of lieutenant
   governor is an open question.
2. **Payment rails in any enabling law.** If a joint resolution passes,
   the enabling bill sets how deposits and payouts are made. Watch for
   language that allows, bans or ignores digital assets.
3. **Offshore crypto casinos and sweepstakes sites.** These operate in Texas
   now, outside the law. Enforcement goes through Penal Code ch. 47 and
   unlicensed money transmission. The §1960 cases in project1960 are the
   bridge to that repo's Texas tracker.
4. **The same lawmakers.** Several people with Bitcoin pages on the site
   will vote on this. A gambling vote belongs on their page only if it is a
   recorded vote with a citation.

## The state of play (as of Dec 16, 2026)

| Item | Status | Source to confirm |
|---|---|---|
| Lt. governor | Vikki Goodwin (D) beat Dan Patrick (R), about 52–46 in AP's unofficial count. She takes office January 2027 | SOS canvass `[verify]` |
| Goodwin's position | Has said she would support casino resorts | Casino.org interview `[verify: her own statement]` |
| HJR 52 (Geren) | Prefiled Nov 9, 2026. Casinos and sports betting go to voters. Up to 10 licenses. One report says a tax cap of 15% or less | TLO 90(R) HJR 52 `[verify text]` |
| SJR 11 (Alvarado) | Prefiled Nov 9, 2026. Up to 10 casinos plus sports betting | TLO 90(R) SJR 11 `[verify text]` |
| Mobile sports betting | Unclear in either resolution | Bill text |
| Texas Sands PAC | More than $9.3M put in (2025 report). Says it is "playing to win" after losing the March 2026 primaries | TEC filings `[verify totals]` |
| House | Gambling opponents held their seats in the primaries (Leo-Wilson, Dorazio, Hopper, Lowe). Geren's 2025 resolution died in committee | TLO 89(R) history |

### The math

A joint resolution to amend the constitution needs **two-thirds of each
chamber**: 100 House votes and 21 Senate votes. The governor has no veto over
it. Voters decide it in November.

### The structural risk to watch

The lieutenant governor's power comes from **Senate rules**: committee
appointments, bill referral and recognition on the floor. Senators adopt
those rules on or near opening day. A Republican majority could rewrite them
to take that power from a Democratic presiding officer. That would decide
the gambling fight before any bill is heard. *This is our analysis, not
reporting. Label it as analysis if it is published.*

## Calendar — 90th Legislature

| Date | Event | Coverage action |
|---|---|---|
| Nov 9, 2026 | Prefiling opened | Done: HJR 52, SJR 11 |
| Jan 12, 2027 | Session convenes; Senate adopts rules | **First real signal.** Compare the adopted Senate rules with the 89th rules |
| Late Jan | Committee assignments | Which committee gets the resolutions (State Affairs? a select committee?) and who chairs it |
| Mar 12, 2027 | Deadline to file bills (60th day) | Freeze the bill list. Find any companion enabling bills and any crypto language |
| May 31, 2027 | Sine die (140th day) | Final status of every item |
| Nov 2, 2027 | Constitutional amendment election | Only if a resolution passes |

## Bill tracking

Add gambling items to `src/lib/lege-90.ts` **only** where they touch the
beat (prediction markets, payment rails, crypto casinos). Do not add a
casino resolution there just for being a casino resolution. Track the rest
here:

| Bill | Author | Subject | Referred | Hearing | Vote | Crypto language? |
|---|---|---|---|---|---|---|
| HJR 52 | Geren | Casinos + sports betting | — | — | — | `[read text]` |
| SJR 11 | Alvarado | Casinos + sports betting | — | — | — | `[read text]` |

Search TLO weekly for: `gaming`, `wagering`, `casino`, `sports betting`,
`event contract`, `prediction market`, `sweepstakes`, `digital asset` near
`wager`.

## People with pages on the site

Before adding a gambling line to any of these pages, check for a recorded
vote or an on-record statement:

- `/dan-patrick-bitcoin`: blocked Senate votes on gambling in 2023 and 2025
  `[verify]`. The page needs the 2026 loss and his January 2027 exit.
- `/lois-kolkhorst-bitcoin`, `/charles-schwertner-bitcoin`,
  `/tan-parker-bitcoin`, `/angela-paxton-bitcoin`: Senate votes toward 21.
- `/ken-king-bitcoin`: chairs State Affairs, the likely House committee
  `[verify referral]`.
- `/greg-abbott-bitcoin`: has no veto over a joint resolution, but his
  statements move the House.

A page for Goodwin is probably needed (the presiding officer over Bitcoin
bills too). Decide this when she takes office, and base it only on her
record as House member for HD 47.

## Primary sources (cite these first)

- Texas Legislature Online, 90(R): bill text, history and votes.
- Senate and House Journals: rules adoption and recorded votes.
- Texas Secretary of State: the canvass for the Lt. Gov. result.
- Texas Ethics Commission: Texas Sands PAC reports.
- Texas Constitution art. III § 47 (the lottery and gambling ban).
  Penal Code ch. 47.
- CFTC filings on event contracts (the federal side of prediction markets).

## Secondary sources used to build this

- Casino.org: prefiled bills; prediction markets; Goodwin; Sands spending
- SBC Americas, Sportsbook Review (Nov 11 and Dec 1, 2026)
- Texas Tribune and HPPR: March 2026 primaries; Nov 3 result
- Bloomberg Government (Jefferies note, Nov 4, 2026)
- click2houston, TPR: AP call of the race

## Open housekeeping

- `ELECTION-2026.md` lists Patrick under "Not on the ballot". He was on it,
  and he lost. Correct the table, and check the Abbott row the same way.
