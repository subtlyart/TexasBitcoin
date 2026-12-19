// Editorial exclusions for the case tracker, shared with scripts/audit_content.ts
// so the build audit and the site count the same releases. The pipeline (project1960) casts a deliberately wide
// net over the DOJ press-release archive; a handful of matches get tagged with
// the "cryptocurrency" theme but fall below this tracker's bar of a genuine
// § 1960 or cryptocurrency prosecution. We drop them here, at the site layer,
// so the raw dataset stays the pipeline's untouched source of truth and a
// nightly re-sync can't silently reintroduce them. Re-verify against the linked
// DOJ release before adding to — or removing from — this set.
export const EXCLUDED_DOJ_URLS = new Set<string>([
  // Tax-evasion sentence (W.D. Tex.): no crypto nexus in the DOJ summary, no
  // statutes extracted, and $0 forfeiture — a false positive on the crypto theme.
  "https://www.justice.gov/opa/pr/expatriated-hedge-fund-manager-sentenced-prison-tax-evasion",
  // Lottery advance-fee fraud (W.D. Tex., 2020): a mass-marketing lottery scam
  // with no cryptocurrency nexus in the DOJ summary and no statutes extracted —
  // the pipeline's "cryptocurrency" theme tag is a false positive. Falls below
  // the tracker's bar of a genuine § 1960 or cryptocurrency prosecution.
  "https://www.justice.gov/usao-wdtx/pr/costa-rican-living-el-paso-indicted-fraudulent-lottery-scheme-stole-more-one-million",
]);
