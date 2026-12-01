// Editorial readings of DOJ releases, keyed by source URL so nightly imports retain them.
export const forfeitureReviews: Record<string, {
  title: string;
  amount: number;
  cryptoMention?: string;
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
  "https://www.justice.gov/usao-sd/pr/darknet-fentanyl-dealer-indicted-nationwide-undercover-operation-targeting-darknet": {
    title: "Operation Dark Gold (district release)",
    amount: 0,
    note: "The Texas case was the Shaughnessy indictment. Farace was sentenced in Maryland. The national release repeats the same judgment. Neither row contributes Texas forfeitures.",
  },
  "https://www.justice.gov/archives/opa/pr/darknet-fentanyl-dealer-indicted-nationwide-undercover-operation-targeting-darknet-vendors": {
    title: "Operation Dark Gold (national release)",
    amount: 0,
    note: "This repeats the district announcement. The Farace judgment was entered in Maryland, and DOJ reports no dollar forfeiture order against Shaughnessy in Texas.",
  },
  "https://www.justice.gov/usao-sdtx/pr/more-13-million-forfeited-against-multiple-individuals-car-nationalization-business": {
    title: "Laredo car nationalization",
    amount: 13000000,
    note: "DOJ reports a collective Texas order exceeding $13 million for seven defendants. Count the stated floor once, including the individual judgments and property within it.",
  },
  "https://www.justice.gov/usao-ndtx/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme": {
    title: "REvil (district release)",
    amount: 0,
    note: "The Texas sentence imposed restitution. DOJ attributes $6.1 million and bitcoin to separate 2023 civil forfeitures involving other members. The release identifies Texas prosecutors who assisted but does not identify the civil courts. Excluded pending venue confirmation.",
  },
  "https://www.justice.gov/archives/opa/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme": {
    title: "REvil (national release)",
    amount: 0,
    note: "Repeats the district release on Vasinskyi. The related civil forfeitures are excluded pending confirmation of the civil courts.",
  },
  "https://www.justice.gov/usao-edtx/pr/chinese-national-sentenced-role-pig-butchering-scheme": {
    title: "Liao sentencing",
    amount: 2300000,
    note: "The Eastern District sentencing order includes more than $2.3 million in forfeiture. Count the stated floor. Restitution is separate.",
  },
  "https://www.justice.gov/usao-sdtx/pr/former-tamaulipas-governor-indicted-money-laundering-scheme-brother-law": {
    title: "Tamaulipas governor indictment",
    amount: 0,
    note: "The indictment gives estimated property values in a forfeiture notice. The release reports no completed order.",
  },
  "https://www.justice.gov/usao-sdtx/pr/cartel-money-laundering-cell-arrested": {
    title: "Cartel laundering arrests",
    amount: 0,
    note: "The indictment sought $1,893,170. The ledger assigns that judgment to the later Brownsville sentencing release for Oscar Aguilar.",
  },
  "https://www.justice.gov/usao-ndtx/pr/united-states-files-civil-complaint-northern-district-texas-seeking-forfeiture-over-17": {
    title: "Dallas cryptocurrency complaint",
    amount: 0,
    note: "The release announces a civil complaint seeking forfeiture of seized assets. It reports no final order.",
  },
  "https://www.justice.gov/usao-ndtx/pr/number-one-dark-web-dealer-oxycodone-sentenced-over-13-years-federal-prison": {
    title: "Castro sentencing",
    amount: 0,
    note: "The release attributes the cash, cryptocurrency and vehicle to a plea agreement. It does not report the court entering the forfeiture amount.",
  },
  "https://www.justice.gov/usao-sdtx/pr/final-sentence-imposed-multimillion-dollar-money-laundering-conspiracy": {
    title: "Nguyen sentencing",
    amount: 94649.52,
    note: "DOJ reports forfeiture of $76,848 cash and $17,801.52 in accounts at sentencing. The Phans’ earlier order is counted on their own sentencing release.",
  },
  "https://www.justice.gov/usao-sdtx/pr/couple-sentenced-laundering-millions-drug-proceeds-using-virtual-currency": {
    title: "Phan sentencing",
    amount: 486198,
    note: "The court ordered forfeiture of the home, $16,198 cash and over $470,000 in accounts. Count the dollar floor and leave the unvalued home out.",
  },
  "https://www.justice.gov/usao-sdtx/pr/multimillion-dollar-unlicensed-money-transmitter-sent-prison": {
    title: "Salman sentencing",
    amount: 282000,
    note: "DOJ reports at sentencing that Salman will forfeit over $282,000 found at his residence. Count the stated floor.",
  },
  "https://www.justice.gov/usao-ndtx/pr/darkweb-drug-trafficker-arrested-operation-disruptor-sentenced-65-years-prison": {
    title: "Brewer sentencing",
    amount: 50000,
    note: "The Northern District judge ordered $50,000 in drug proceeds forfeited at sentencing.",
  },
  "https://www.justice.gov/usao-edtx/pr/florida-man-guilty-transnational-east-texas-call-center-fraud-scheme": {
    title: "Crenshaw plea",
    amount: 0,
    note: "DOJ reports a $32,112.50 plea agreement before sentencing. This release does not establish an entered forfeiture order.",
  },
  "https://www.justice.gov/usao-wdtx/pr/ukrainian-national-sentenced-federal-prison-raccoon-infostealer-cybercrime-case": {
    title: "Sokolovsky sentencing",
    amount: 0,
    note: "The sentencing release describes $23,975 solely as a term agreed in the plea. It does not confirm entry of that forfeiture judgment.",
  },
  "https://www.justice.gov/usao-wdtx/pr/ukrainian-national-pleads-guilty-raccoon-infostealer-cybercrime": {
    title: "Sokolovsky plea",
    amount: 0,
    note: "The $23,975 is the same plea amount later recounted at sentencing. Neither release confirms entry of the order.",
  },
  "https://www.justice.gov/usao-wdtx/pr/fentanyl-distributor-who-used-dark-web-and-crypto-currency-furtherance-his-criminal": {
    title: "Allawi sentencing",
    amount: 14320000,
    note: "Judge Ezra entered a $14.32 million proceeds judgment. Count the judgment once. The release does not establish that the listed assets add an independently collectible amount.",
  },
  "https://www.justice.gov/usao-sdtx/pr/brownsville-man-ordered-prison-money-laundering-conspiracy": {
    title: "Aguilar sentencing",
    amount: 1893170,
    note: "Judge Hanen ordered a $1,893,170 proceeds judgment. Count it at sentencing. The earlier arrest notice sought the same amount.",
  },
};
