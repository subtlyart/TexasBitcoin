// Plain-English glossary of Bitcoin-in-Texas terms.
//
// PHILOSOPHY: This page lowers the wall on every other page. Each definition is
// written to be understood cold by someone on their first day — one idea, plain
// words, no jargon used to define jargon. Where a term has a deep page, we point
// there with `related` rather than restating the sourced detail; the datable
// claims (and their citations) live on those pages, not here.
//
// Grouped by the site's editorial spine so the list teaches the stack, not just
// the vocabulary. Seed written October 2026.

export const GLOSSARY_LAST_UPDATED = "December 12, 2026";

export type GlossaryCategory =
  | "basics"
  | "grid"
  | "law"
  | "frontier";

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "basics",
  "grid",
  "law",
  "frontier",
];

export const CATEGORY_LABELS: Record<GlossaryCategory, string> = {
  basics: "The basics",
  grid: "Mining & the grid",
  law: "Texas law",
  frontier: "The payments",
};

export const CATEGORY_BLURBS: Record<GlossaryCategory, string> = {
  basics: "What Bitcoin is, and the words you'll hear in the first five minutes.",
  grid: "How Texas power turned into the mining capital of the world.",
  law: "The Texas statutes and the federal line that decide what's allowed.",
  frontier: "Tools built on Bitcoin and privacy techniques used by other networks.",
};

export interface Term {
  term: string;
  category: GlossaryCategory;
  // One or two plain sentences. Define the idea, not the dictionary word.
  definition: string;
  // Optional deeper read on this site, with descriptive anchor text.
  related?: { href: string; label: string };
  // Canonical external identity for the concept (Wikipedia, official site), for
  // schema.org DefinedTerm `sameAs`. Only set where a term maps to one
  // unambiguous public entity — Texas-statute terms (SM 1037, SB 21, HB 1056,
  // § 1960, the reserve) have no such external entity and are left unset; they
  // are disambiguated by their `related` deep page instead.
  sameAs?: string[];
}

// Ordered within each category from most foundational to most specific.
export const terms: Term[] = [
  // ── The basics ──────────────────────────────────────────────────────────
  {
    term: "Bitcoin",
    sameAs: ["https://en.wikipedia.org/wiki/Bitcoin"],
    category: "basics",
    definition:
      "A form of money you can hold and send yourself, over the internet, without a bank or company in the middle. There will only ever be 21 million of it, and no one can change that rule.",
    related: {
      href: "/history-of-bitcoin-in-texas",
      label: "how Bitcoin came to Texas",
    },
  },
  {
    term: "Blockchain",
    sameAs: ["https://en.wikipedia.org/wiki/Blockchain"],
    category: "basics",
    definition:
      "The shared public record of every Bitcoin transaction, copied across thousands of computers so no single one can quietly rewrite it. Think of it as a ledger everyone keeps a copy of at once.",
  },
  {
    term: "Satoshi (sat)",
    category: "basics",
    definition:
      "The smallest piece of a bitcoin — one hundred-millionth of one. Small amounts are counted in sats, the way dollars are counted in cents. Named for Bitcoin's pseudonymous inventor, Satoshi Nakamoto.",
    related: {
      href: "/satoshi-nakamoto-institute",
      label: "the Satoshi Nakamoto Institute, founded in Austin",
    },
  },
  {
    term: "Self-custody",
    category: "basics",
    definition:
      "Holding your own Bitcoin directly, so no bank or exchange can freeze it or lose it for you. It's the difference between cash in your pocket and money in someone else's account — freedom and full responsibility at once.",
    related: {
      href: "/karin-kusano-bitcoin",
      label: "self-custody taught as financial sovereignty",
    },
  },
  {
    term: "Private key",
    category: "basics",
    definition:
      "The secret code that proves a batch of Bitcoin is yours and lets you spend it. Whoever has the key controls the coins — which is why protecting it is the whole game.",
  },
  {
    term: "Cold storage",
    category: "basics",
    definition:
      "Keeping your private key on a device that never touches the internet, so it can't be hacked remotely. The offline equivalent of a safe rather than a wallet in your back pocket.",
  },
  {
    term: "Node",
    category: "basics",
    definition:
      "A computer running Bitcoin's software that keeps its own full copy of the ledger and checks that every transaction follows the rules. The more independent nodes there are, the harder the network is to cheat or capture.",
    related: {
      href: "/run-a-bitcoin-node-texas",
      label: "why and when to run your own node",
    },
  },
  {
    term: "Proof-of-work",
    sameAs: ["https://en.wikipedia.org/wiki/Proof_of_work"],
    category: "basics",
    definition:
      "The method Bitcoin uses to agree on its record without a referee: computers compete to solve a hard math puzzle, and the winner adds the next page to the ledger. The work costs real electricity, which is what makes cheating expensive — and ties Bitcoin to the power grid.",
    related: {
      href: "/bitcoin-mining-ercot",
      label: "proof-of-work on the Texas grid",
    },
  },
  {
    term: "Mining",
    category: "basics",
    definition:
      "Running specialized computers that do the proof-of-work puzzle, confirm transactions, and earn newly issued bitcoin in return. It's how new coins enter circulation and how the network stays secure.",
    related: {
      href: "/bitcoin-mining-map-texas",
      label: "the map of Texas mines",
    },
  },
  {
    term: "Hashrate",
    category: "basics",
    definition:
      "A measure of how much computing power is pointed at mining Bitcoin worldwide. Higher hashrate means a more secure network — and Texas is home to a large share of it.",
  },

  // ── Mining & the grid ───────────────────────────────────────────────────
  {
    term: "ERCOT",
    sameAs: ["https://en.wikipedia.org/wiki/Electric_Reliability_Council_of_Texas", "https://www.ercot.com"],
    category: "grid",
    definition:
      "The Electric Reliability Council of Texas — the nonprofit that runs the state's standalone power grid, which covers most of Texas. Bitcoin miners plug into this grid, and ERCOT's rules shape where and when they run.",
    related: {
      href: "/ercot-bitcoin",
      label: "ERCOT and Bitcoin",
    },
  },
  {
    term: "Demand response",
    sameAs: ["https://en.wikipedia.org/wiki/Demand_response"],
    category: "grid",
    definition:
      "Programs that pay large power users to switch off quickly when the grid is strained. Bitcoin miners can power down in seconds, so they get paid to act as a shock absorber during heat waves and cold snaps.",
    related: {
      href: "/bitcoin-mining-ercot",
      label: "how miners earn by powering down",
    },
  },
  {
    term: "Curtailment",
    category: "grid",
    definition:
      "A miner or other big load cutting its power use. Most of the time the miner decides, because power costs more than mining earns; it can also be paid to cut under ERCOT programs, or ordered to in an emergency. It's the lever that lets Texas add huge electricity users without destabilizing the grid.",
  },
  {
    term: "Ancillary services",
    category: "grid",
    definition:
      "Services ERCOT buys to keep supply and demand balanced second by second: reserves that can add power or drop load on short notice. Flexible loads such as Bitcoin mines can sell some of them by agreeing to switch off fast when ERCOT calls.",
    related: {
      href: "/bitcoin-mining-ercot",
      label: "how mines sell flexibility",
    },
  },
  {
    term: "Flared / stranded gas",
    sameAs: ["https://en.wikipedia.org/wiki/Gas_flaring"],
    category: "grid",
    definition:
      "Natural gas that oil wells produce with no pipeline to sell it, so it's burned off and wasted. Some Texas miners set up on-site to turn that otherwise-wasted gas into electricity and hashrate.",
  },
  {
    term: "Large load",
    category: "grid",
    definition:
      "Grid shorthand for a single customer that draws an enormous amount of power — a big mine or data center. Texas law now has special registration and curtailment rules for loads above 75 megawatts.",
    related: {
      href: "/texas-bitcoin-law-timeline",
      label: "the large-load law (SB 6)",
    },
  },

  // ── Texas law ───────────────────────────────────────────────────────
  {
    term: "Supervisory Memorandum 1037",
    category: "law",
    definition:
      "A 2014 Texas banking ruling that said Bitcoin isn't legal “money,” which — perhaps surprisingly — meant you don't need a state money-transmitter license just to buy or sell your own. It set the permissive tone for everything after.",
    related: {
      href: "/what-texas-law-says-about-bitcoin",
      label: "what Texas law actually says",
    },
  },
  {
    term: "Senate Bill 21 (SB 21)",
    category: "law",
    definition:
      "The 2025 law that created the Texas Strategic Bitcoin Reserve, a dedicated fund outside the state treasury that the comptroller manages and the Legislature funds. It admits only assets averaging at least $500 billion in market value over 24 months, which today means Bitcoin.",
    related: {
      href: "/texas-strategic-bitcoin-reserve",
      label: "the Strategic Bitcoin Reserve",
    },
  },
  {
    term: "Strategic Bitcoin Reserve",
    category: "law",
    definition:
      "The state fund SB 21 created to hold Bitcoin: a dedicated fund outside the state treasury, run by the comptroller. The Legislature funded it with $10 million of public money, held for now in a spot ETF placeholder until a custodian holds coin in the state's name. There's no citizen share, token, or bond tied to it.",
    related: {
      href: "/who-holds-the-texas-bitcoin-reserve",
      label: "who holds it and how",
    },
  },
  {
    term: "FinCEN",
    category: "law",
    definition: "The Financial Crimes Enforcement Network, the U.S. Treasury bureau that issues federal guidance on money services businesses, including virtual currency exchangers.",
    sameAs: ["https://www.fincen.gov/"],
    related: { href: "/bitcoin-money-transmission-texas", label: "the federal registration rules" },
  },
  {
    term: "Cost basis",
    category: "basics",
    definition: "The starting value used to work out a gain or loss. For bitcoin received as payment, the IRS uses its dollar market value at receipt.",
    sameAs: ["https://www.irs.gov/pub/irs-drop/n-14-21.pdf"],
    related: { href: "/bitcoin-taxes-texas#receipt", label: "a Texas tax example" },
  },
  {
    term: "ETF placeholder",
    category: "law",
    definition:
      "What the Texas reserve holds today: $10 million in a spot Bitcoin ETF that the comptroller bought as a stand-in until a contracted custodian holds Bitcoin in the state's name. It is a claim on Bitcoin held by the fund's custodian, not coin the state controls.",
    related: {
      href: "/who-holds-the-texas-bitcoin-reserve",
      label: "the custody watch",
    },
  },
  {
    term: "Reserve asset vs. legal tender",
    category: "law",
    definition:
      "Two very different things. A reserve asset is something the state owns as savings (like gold, or now Bitcoin). Legal tender is money you must be able to pay taxes and debts with. Texas holds Bitcoin as a reserve asset — it has not made it legal tender.",
  },
  {
    term: "HB 1056 (gold-backed currency)",
    category: "law",
    definition:
      "A 2025 Texas law setting up a state-issued digital currency backed by gold held in the Texas Bullion Depository. It sits alongside the Bitcoin reserve as a separate hard-money experiment.",
    related: {
      href: "/texas-gold-vs-bitcoin",
      label: "Texas gold vs. Bitcoin",
    },
  },
  {
    term: "Section 1960 (money transmitting)",
    category: "law",
    definition:
      "A federal law that makes running an unlicensed money-transmitting business a crime. It's the main charge behind most Texas Bitcoin prosecutions — usually aimed at unlicensed sellers and scams, not ordinary users.",
    related: {
      href: "/texas-bitcoin-case-tracker",
      label: "the case tracker",
    },
  },

  // ── The frontier ────────────────────────────────────────────────────────
  {
    term: "Lightning Network",
    sameAs: ["https://en.wikipedia.org/wiki/Lightning_Network"],
    category: "frontier",
    definition:
      "A faster layer built on top of Bitcoin that settles tiny payments instantly and for almost no fee — think buying a coffee rather than wiring money. It clears back down to the main Bitcoin ledger underneath.",
    related: {
      href: "/texas-bitcoin-resources",
      label: "the tools worth knowing",
    },
  },
  {
    term: "Taproot",
    category: "frontier",
    definition:
      "A 2021 upgrade to Bitcoin that made transactions more private and made it easier to build more complex features without bloating the network. It's the groundwork much of the frontier is built on.",
  },
  {
    term: "Taproot Assets",
    category: "frontier",
    definition:
      "A protocol, built on Taproot, for issuing other assets such as dollar stablecoins on Bitcoin and moving them over the Lightning Network. The asset is new; the settlement underneath is still Bitcoin.",
    related: {
      href: "/bitcoin-frontier-stack-texas",
      label: "the frontier stack",
    },
  },
  {
    term: "Stablecoin",
    sameAs: ["https://en.wikipedia.org/wiki/Stablecoin"],
    category: "frontier",
    definition:
      "A digital token designed to hold steady at a fixed value, usually one U.S. dollar, backed by reserves its issuer holds. Unlike Bitcoin, its value depends on trusting that issuer. Stablecoins run on many networks, including on top of Bitcoin.",
  },
  {
    term: "Custody",
    category: "frontier",
    definition:
      "Who actually holds the keys to a batch of Bitcoin. “Self-custody” means you do; “custodial” means a company does it for you. The Texas reserve's move from an ETF to directly held coin is a custody question.",
    related: {
      href: "/who-holds-the-texas-bitcoin-reserve",
      label: "the reserve's custody watch",
    },
  },
  {
    term: "Shielded pool",
    category: "frontier",
    definition:
      "A part of Zcash’s ledger where value is recorded in encrypted notes. The network checks that payments are valid without exposing the private details of transfers within the pool.",
    related: { href: "/zcash-privacy-coins-texas", label: "how Zcash shielding works" },
  },
  {
    term: "Viewing key",
    category: "frontier",
    definition:
      "A read-only key that reveals some private payment information without granting spending authority. What it reveals depends on the network and the type of key.",
    related: { href: "/zcash-privacy-coins-texas", label: "viewing keys in Zcash and Monero" },
  },
  {
    term: "Ring signature",
    category: "frontier",
    definition:
      "A signature that proves one member of a group authorized an action while hiding which member signed. Monero uses ring signatures to obscure which of several possible outputs is being spent.",
    related: { href: "/zcash-privacy-coins-texas", label: "how Monero obscures spent outputs" },
  },
  {
    term: "CoinJoin",
    category: "frontier",
    definition:
      "A shared Bitcoin transaction in which several people combine inputs and create new outputs. The public ledger still shows the transaction, but matching each participant’s inputs to their outputs becomes harder.",
    related: { href: "/bitcoin-privacy-guide-texas", label: "CoinJoin in the Bitcoin privacy guide" },
  },
  {
    term: "Silent Payments",
    category: "frontier",
    definition:
      "A Bitcoin standard (BIP 352) that lets someone publish one reusable payment address. Senders derive a fresh on-chain destination for each payment, making it harder for observers to link payments to the same recipient.",
    related: { href: "/bitcoin-privacy-guide-texas", label: "Silent Payments in the Bitcoin privacy guide" },
  },
  {
    term: "Zero-knowledge proof",
    sameAs: ["https://en.wikipedia.org/wiki/Zero-knowledge_proof"],
    category: "frontier",
    definition:
      "A piece of math that proves a statement is true without revealing the details behind it. Zcash uses these proofs to show a hidden payment is valid without exposing who paid whom or how much.",
    related: { href: "/zcash-privacy-coins-texas", label: "how Zcash uses zero-knowledge proofs" },
  },
  {
    term: "Privacy coin",
    category: "frontier",
    definition:
      "A cryptocurrency built to hide some or all payment details by default or by choice. Monero hides every payment; Zcash lets users choose between public and hidden payments.",
    related: { href: "/zcash-privacy-coins-texas", label: "Zcash, Monero and Texas" },
  },
  {
    term: "PayJoin",
    category: "frontier",
    definition:
      "A Bitcoin payment where the receiver adds one of their own coins to the sender's transaction. It looks like an ordinary payment but breaks the common assumption that all inputs belong to the sender.",
    related: { href: "/bitcoin-privacy-guide-texas", label: "PayJoin in the Bitcoin privacy guide" },
  },
  {
    term: "Atomic swap",
    sameAs: ["https://en.wikipedia.org/wiki/Atomic_swap"],
    category: "frontier",
    definition:
      "A trade of coins on two different blockchains that either completes on both sides or not at all, with no company holding the funds in between. Bitcoin-to-Monero swaps work this way.",
    related: { href: "/bitcoin-privacy-guide-texas", label: "BTC-to-XMR swaps in the privacy guide" },
  },
  {
    term: "Post-quantum cryptography",
    sameAs: ["https://en.wikipedia.org/wiki/Post-quantum_cryptography"],
    category: "frontier",
    definition:
      "Encryption and signature methods designed to stay secure even against large quantum computers. Bitcoin's current signatures are not post-quantum, so developers are planning a migration.",
    related: { href: "/ai-quantum-bitcoin-security-texas", label: "AI, quantum and Bitcoin security" },
  },
  {
    term: "P2MR (BIP-360)",
    category: "frontier",
    definition:
      "Pay-to-Merkle-Root, a proposed Bitcoin output type that retains Taproot’s script-tree design and omits the key-path spend. The draft leaves existing Taproot outputs unchanged and introduces no post-quantum signature scheme.",
    related: { href: "/ai-quantum-bitcoin-security-texas", label: "BIP-360 and Bitcoin's quantum plan" },
  },
];

// ── Inline glossary popovers ───────────────────────────────────────────────
// The phrases that trigger a popover in article prose (components/glossary-prose).
// Only the first occurrence per article is wrapped. Matching is whole-word;
// entries in ALL CAPS or with digits match case-sensitively, the rest
// case-insensitively. Longer phrases win over shorter ones ("Taproot Assets"
// before "Taproot"). Add a term here to make it pop over in articles; a term
// with no entry is left as plain text.
export const GLOSSARY_MATCH: Record<string, string[]> = {
  FinCEN: ["FinCEN"],
  "Cost basis": ["cost basis"],
  "Self-custody": ["self-custody"],
  "Cold storage": ["cold storage"],
  "Proof-of-work": ["proof-of-work"],
  Hashrate: ["hashrate"],
  ERCOT: ["ERCOT"],
  "Demand response": ["demand response", "demand-response"],
  "Ancillary services": ["ancillary services", "ancillary-service", "ancillary service"],
  "ETF placeholder": ["ETF placeholder", "spot ETF placeholder"],
  Curtailment: ["curtailment", "curtail"],
  "Flared / stranded gas": ["flared gas", "stranded gas"],
  "Large load": ["large load", "large loads"],
  "Supervisory Memorandum 1037": ["Supervisory Memorandum 1037", "Memo 1037"],
  "Senate Bill 21 (SB 21)": ["SB 21", "Senate Bill 21"],
  "Strategic Bitcoin Reserve": ["Strategic Bitcoin Reserve"],
  "HB 1056 (gold-backed currency)": ["HB 1056"],
  "Section 1960 (money transmitting)": ["§ 1960", "Section 1960"],
  "Lightning Network": ["Lightning Network"],
  "Taproot Assets": ["Taproot Assets"],
  Taproot: ["Taproot"],
  Stablecoin: ["stablecoin", "stablecoins"],
  "Shielded pool": ["shielded pool", "shielded pools"],
  "Viewing key": ["viewing key", "viewing keys", "view key", "view keys"],
  "Ring signature": ["ring signature", "ring signatures"],
  CoinJoin: ["CoinJoin", "CoinJoins"],
  "Silent Payments": ["Silent Payments"],
  "Zero-knowledge proof": ["zero-knowledge proof", "zero-knowledge proofs"],
  "Privacy coin": ["privacy coin", "privacy coins"],
  PayJoin: ["PayJoin", "PayJoins"],
  "Atomic swap": ["atomic swap", "atomic swaps"],
  "Post-quantum cryptography": ["post-quantum cryptography", "post-quantum"],
  "P2MR (BIP-360)": ["BIP-360", "P2MR"],
};

/** Stable anchor id for a term on /texas-bitcoin-glossary. */
export function termSlug(term: string): string {
  return (
    "term-" +
    term
      .toLowerCase()
      .replace(/§/g, "section")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}
