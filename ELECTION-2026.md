# November 3, 2026 — same-day update playbook

*Internal doc. Pre-staged so the post-election edit is a find-and-replace
against the primary record, not a research day. Nothing here is published
until results are in; every outcome line below is conditional.*

## December 16 source check

- [Secretary of State returns](https://electionresults.sos.state.tx.us/results.html), November 4 at 4:59 p.m. Use the unofficial label for comptroller, attorney general, SD 5, SD 18 and HD 88. All polling locations reporting does not establish certification.
- [Tarrant County official cumulative report, page 9](https://www.tarrantcountytx.gov/content/dam/main/elections/2026/1126/reports/cumulative.pdf#page=9), November 17. In HD 98, Mizani rose from 51,794 to 51,885 and Brennan from 34,645 to 34,747. The 56 HD 98 rows in the [precinct report](https://www.tarrantcountytx.gov/content/dam/main/elections/2026/1126/reports/precinct.pdf) sum to the same 86,632 votes. The precinct report is labeled unofficial.
- [SOS Advisory 2026-28](https://www.sos.texas.gov/elections/election-advisories/election-advisory-no-2026-28) confirms the state canvass governs even single-county districts. The statutory deadline is not evidence of the certified totals.
- Obtain the signed tabulations or state election register entries for all six contests through the [SOS archive](https://www.sos.texas.gov/elections/research-election-data) or [Elections Division records process](https://www.sos.texas.gov/policies/open-records-policy). See [Election Code §§ 67.010–67.015](https://tcss.legis.texas.gov/resources/EL/htm/EL.67.htm#67.010). Governor and lieutenant governor have a separate legislative canvass.
- Compare all candidates and any write-ins before recomputing percentages. Update each affected profile, FAQ, timeline, chart and source label together. Remove the shared returns note only on pages whose results have been reconciled.

## Sources to add on the day

Cite results to the primary record first, then one wire story:

- Texas Secretary of State election-night returns (linked from sos.texas.gov)
  (the unofficial canvass; label it "unofficial" until the canvass is complete).
- Texas Tribune race pages (one per race) as the secondary.
- For the comptroller race, also the Comptroller's own release if the office
  posts one; the reserve pages cite comptroller.texas.gov first by rule.

Add the source to the page's `src/lib/<person>.ts` sources array, then cite
it with `<C n={…} />` on every sentence that changes. Bump the file's
`*_LAST_VERIFIED`, the header comment's "Verified" line, and the page's
`dateModified` together.

**Lib file names.** The `<person>.ts` convention is not uniform — several
lib files drop the first name or the hyphen. Use these exact paths:

| Shorthand above | Route | Lib file |
|---|---|---|
| huffines | `/don-huffines-bitcoin` | `src/lib/huffines.ts` |
| hegar | `/glenn-hegar-bitcoin` | `src/lib/hegar.ts` |
| hancock | `/kelly-hancock-bitcoin` | `src/lib/hancock.ts` |
| reserve | `/texas-strategic-bitcoin-reserve` | `src/lib/reserve.ts` |
| who-holds | `/who-holds-the-texas-bitcoin-reserve` | `src/lib/custody.ts` |
| comptroller | `/texas-comptroller-bitcoin` | `src/lib/comptroller.ts` |
| schwertner | `/charles-schwertner-bitcoin` | `src/lib/schwertner.ts` |
| capriglione | `/giovanni-capriglione-bitcoin` | `src/lib/capriglione.ts` |
| ken-king | `/ken-king-bitcoin` | `src/lib/kenking.ts` |
| middleton | `/mayes-middleton-bitcoin` | `src/lib/middleton.ts` |
| johnson | `/nathan-johnson-bitcoin` | `src/lib/johnson.ts` |
| ag | `/texas-attorney-general-bitcoin` | `src/lib/ag.ts` |
| kolkhorst | `/lois-kolkhorst-bitcoin` | `src/lib/kolkhorst.ts` |
| angela-paxton | `/angela-paxton-bitcoin` | `src/lib/paxton.ts` |
| tan-parker | `/tan-parker-bitcoin` | `src/lib/parker.ts` |
| ted-cruz | `/ted-cruz-bitcoin` | `src/lib/cruz.ts` |
| law-timeline | `/texas-bitcoin-law-timeline` | (figure in `page.tsx`) |
| bills-2027 | `/texas-bitcoin-bills-2027` | `src/lib/lege-90.ts` |

## The races on the site

| Race | R | D | Pages that carry it | Why it matters here |
|---|---|---|---|---|
| Comptroller | Don Huffines (incumbent, appointed Aug 1) | Sarah Eckhardt | huffines, hegar, hancock (FAQ), reserve, who-holds, schwertner, capriglione, ken-king, middleton, angela-paxton, law-timeline figure | Custody of the reserve and the committee chair pass with the office (§ 403.703, § 403.707). The Dec 31 report is due under whoever holds the desk on that date, which is Huffines either way (the term begins January 2027). |
| Attorney General | Mayes Middleton | Nathan Johnson | middleton, johnson, ag, kolkhorst/schwertner cross-links | First change of hands since January 2015. Both voted for SB 21; neither has stated a digital-asset position. |
| House District 88 | Ken King (incumbent) | Heather Wallace | ken-king | State Affairs chair; SB 6 sponsor. |
| Senate District 5 | Charles Schwertner (incumbent) | (opponent per Ballotpedia source 20) | schwertner | SB 21 author. |
| Senate District 18 | Lois Kolkhorst (incumbent) | Erica Gillum | kolkhorst | The large-load brake. |
| House District 98 (open) | Armin Mizani | Cate Brennan | capriglione | Capriglione's seat; he leaves in January regardless. |
| Governor | Greg Abbott (incumbent) | Gina Hinojosa | greg-abbott | **Correction (Dec 16):** this row previously listed Abbott as not on the ballot. AP called the race for Hinojosa; Abbott conceded. The Legislature canvasses this office under Election Code § 67.011. |
| Lieutenant Governor | Dan Patrick (incumbent) | Vikki Goodwin | dan-patrick, bills-2027 | **Correction (Dec 16):** this row previously listed Patrick as not on the ballot. AP called the race for Goodwin (~52–46). The Legislature canvasses this office under Election Code § 67.011. Presiding officer over the Senate for 2027 Bitcoin bills; see `LEGE-2027-GAMBLING.md`. |
| Not on the ballot | — | — | angela-paxton (SD-8, 2028), tan-parker (SD-12, 2028), ted-cruz (2030) | Confirm no edit needed; the Paxton page already states she is not up. |

## Per-page edits

Each entry lists the exact passages, then the two outcome variants. Keep the
house voice: entity + number + date in one sentence, primary source cited,
counterweight retained.

### `/don-huffines-bitcoin` — `src/lib/huffines.ts`, `src/app/don-huffines-bitcoin/page.tsx`

Passages: FAQ "Was Don Huffines elected comptroller?"; Key Facts bullet
"Huffines faces Democrat Sarah Eckhardt…"; timeline entry `2026-11-03`
(`kind: "watch"` → `"event"` or the file's equivalent, `detail` rewritten);
closing section "Where does the Huffines record stand today?" (the
"three clocks" paragraph); header comment "Re-verify…".

- **Huffines wins.** FAQ: "Yes. On November 3, 2026 Huffines won the full
  four-year term beginning January 2027 with X% to Eckhardt's Y% (unofficial
  results), having held the office by appointment since August 1, 2026." Closing:
  two clocks remain (custody award, December 31 report); the reserve's manager
  now holds a mandate of his own. Remove "either way" hedges.
- **Eckhardt wins.** FAQ: "No. On November 3, 2026 Democratic state Senator
  Sarah Eckhardt won the full term with X% to Y%; Huffines remains comptroller
  until the term begins in January 2027, so the December 31 report is still
  published under his name." Closing: the December 31 report becomes the last
  act of the Huffines tenure; add the Eckhardt reserve record (statements and
  the SB 21 vote, resolved below). Open a `/sarah-eckhardt-bitcoin` page
  only if her record supports one; otherwise add her to the who-holds
  "Who signs" row with a January 2027 effective date.

  **Eckhardt's SB 21 vote (resolved, verified from the primary record).**
  Senator Sarah Eckhardt (SD-14) voted **YEA** on SB 21 — on both second
  reading and third reading/final passage, Thursday, March 6, 2025. The
  Senate passed it 25–5; the five Nays were Creighton, Gutierrez, Hall,
  Hancock, and Nichols (Miles absent-excused). So the Democratic challenger
  voted *for* the reserve, and Kelly Hancock — who as comptroller later
  bought the $10 million ETF position the reserve now holds — voted
  *against* the bill that created it. If Eckhardt wins, write her reserve
  record as "voted for Senate Bill 21 on March 6, 2025" and keep the house
  voice; the counterweight (a reserve supporter inheriting a reserve she
  helped pass) is the honest frame, not a reversal. Cite to the Senate
  Journal, 89th Legislature Regular Session, March 6, 2025, p. 423
  (`https://journals.senate.texas.gov/sjrnl/89r/pdf/89RSJ03-06-F.PDF`);
  add it to `huffines.ts` (and any new Eckhardt file) sources before citing.

### `/who-holds-the-texas-bitcoin-reserve` — `src/lib/custody.ts`

Passages: status row "Who signs"; the "Who decides, who watches" figure
caption; the "Who signs the award?" prose. Change only if Eckhardt wins:
append "; Sarah Eckhardt takes the office in January 2027 and inherits
whatever is or is not under contract by then." If Huffines wins, no change
beyond the stamp.

### `/texas-strategic-bitcoin-reserve` — `src/lib/reserve.ts`

Passages: status row "Manager"; the "What comes next" figure caption
("the November 3 general decides who holds the desk for a full term"); the
biennial-report section's "whatever the November 3 election decides".
Replace the conditional with the result in one clause.

### `/kelly-hancock-bitcoin` — FAQ "Who manages the Texas Bitcoin Reserve after Hancock?"

Append one sentence with the result. No other change.

### `/glenn-hegar-bitcoin` — closing section

"The office he ran is Don Huffines's until November 3 and, if the voters
agree, after" → state the result. Bump `HEGAR_LAST_VERIFIED`.

### `/mayes-middleton-bitcoin`, `/nathan-johnson-bitcoin`, `/texas-attorney-general-bitcoin`

Passages: Middleton hero paragraph ("On November 3 Texas will choose…"),
Key Facts bullet, closing section ("polling within one point"); Johnson Key
Facts bullet and closing; AG page intro ("on November 3 it passes to someone
new") and closing ("On November 3 the office changes hands…"); `ag.ts` and
`middleton.ts`/`johnson.ts` header comments.

- **Middleton wins.** AG page: "On November 3, 2026 Mayes Middleton won the
  office with X%, the first change of hands since January 2015; he takes
  office January 2027." Winner's page closing: "Attorney General-elect";
  loser's page: returns to the Senate seat (Johnson, SD-16, term to 2028;
  Middleton holds SD-11 through the campaign and would keep it on a loss).
- **Johnson wins.** Mirror. Note on the AG page that the office passes to a
  Democrat for the first time since Dan Morales left in 1999 (verify the date
  before writing).
- Either way: the AG page's "what the office has and has not done" record is
  unchanged until the new occupant acts. Do not speculate on kiosk suits or
  the SEC case.

### `/ken-king-bitcoin`, `/charles-schwertner-bitcoin`, `/lois-kolkhorst-bitcoin`

One Key Facts bullet and one closing-section clause each. Winner: "re-elected
on November 3, 2026 with X%". Loser: "lost on November 3, 2026, X% to Y%;
leaves office when the 90th Legislature convenes January 12, 2027" and
re-write the closing's forward-looking clause (chair of State Affairs, the
author's committee chair, the brake) in the past tense. Schwertner's page
also drives the reserve's "author" framing: if he loses, the 90th's reserve
bills need a new sponsor — say so, don't guess who.

### `/giovanni-capriglione-bitcoin`

Closing section: "the general is November 3" → "Armin Mizani (R) / Cate
Brennan (D) won House District 98 on November 3 with X%". Nothing else
changes; he leaves in January regardless.

### `/texas-bitcoin-law-timeline`, `/texas-bitcoin-bills-2027`

The "road to the 90th" figure caption lists dates, not races; no change.
`lege-90.ts` gains nothing until pre-filing opens November 9.

## After the edit

1. `npx tsc --noEmit && npm run lint`.
2. Re-run the November-3 grep and confirm every hit is past tense or cited:
   `grep -rn "November 3" src --include=*.ts --include=*.tsx`.
3. One PR, titled "November 3 results: <winner list>", one commit per page
   cluster (comptroller, AG, Legislature).
4. Leave the `2026-12-31` entries alone; the report has its own frame on the
   reserve page and its own edit day.

## December 31, 2026 — the report

The reserve page now carries "What must the first biennial report contain?"
(§ 403.708, source 16 in `reserve.ts`) and a status row that reads "none
posted as of <date>". On the day the report posts:

- Replace the status row with the four statutory figures (amount, estimated
  value, changes by asset, actions), each cited to the report's URL on
  comptroller.texas.gov.
- Resolve the measuring-date question the section raises (whether the office
  reported as of August 31, 2025 or as of publication) in one sentence.
- Flip the `2026-12-31` timeline entries in `reserve.ts` and `huffines.ts` to
  `done: true`, and bump `RESERVE_LAST_VERIFIED`, `HUFFINES_LAST_VERIFIED`,
  `CUSTODY_LAST_VERIFIED`, `HANCOCK_LAST_VERIFIED` and the four `dateModified`
  values.
- If the report names the custodian, the custody-watch pages update first.
