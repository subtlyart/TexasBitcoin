// Editorial readings of DOJ releases, keyed by source URL so nightly imports retain them.
export const forfeitureReviews: Record<string, {
  title: string;
  amount: number;
  cryptoMention: string;
  note: string;
}> = {
  "https://www.justice.gov/archives/opa/pr/911-s5-botnet-dismantled-and-its-administrator-arrested-coordinated-international-operation": {
    title: "911 S5",
    amount: 0,
    cryptoMention: "cryptocurrency",
    note: "DOJ describes about $99 million in alleged proceeds paid in fiat or cryptocurrency, about $30 million seized, and another $30 million in property identified for possible forfeiture. The release gives no final forfeiture amount. None of those figures enters the total.",
  },
  "https://www.justice.gov/usao-sdtx/pr/sdtx-recovers-nearly-150-million-victims-and-american-taxpayer-2025": {
    title: "Southern District annual collections",
    amount: 0,
    cryptoMention: "cryptocurrency",
    note: "The $40,644,063 is district-wide forfeiture collections for 2025. The roughly $5 million property judgment illustrates those collections. Adding it again risks double counting. A separate pending matter involved nearly $70 million in cryptocurrency seized. Annual collections and pending seizures contribute zero to the release-level total.",
  },
  "https://www.justice.gov/usao-ndtx/pr/cityxguide-owner-sentenced-8-years-prison-reckless-disregard-sex-trafficking": {
    title: "CityXGuide",
    amount: 15000000,
    cryptoMention: "Bitcoin",
    note: "The judge ordered forfeiture of more than $15 million. The ledger counts $15 million as a floor. Silver and cryptocurrency are components of that order. Bitcoin also bought advertising upgrades. The earlier indictment release contributes zero.",
  },
};
