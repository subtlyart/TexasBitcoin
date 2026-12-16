import { BigTexEmblem } from "@/components/big-tex-emblem";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { ReadingProgress } from "@/components/reading-progress";
import { ReadingRail } from "@/components/reading-rail";
import { MobileReadingBar } from "@/components/mobile-reading-bar";
import { CiteLine } from "@/components/cite-line";
import { SourcePacket } from "@/components/source-packet";
import { GlossaryProse } from "@/components/glossary-prose";

export const metadata: Metadata = {
  title: "History of Bitcoin in Texas | Mines & State Law",
  description: "Trace Bitcoin in Texas from the 2014 banking memo through the Rockdale mining boom to the 2025 reserve law, with sources for each chapter.",
  alternates: { canonical: `${site.url}/history-of-bitcoin-in-texas` },
  openGraph: {
    images: cardImages("history-of-bitcoin-in-texas", "History of Bitcoin in Texas | Mines & State Law"),
    type: "article",
    title: "History of Bitcoin in Texas | Mines & State Law",
    description: "Trace Bitcoin in Texas from the 2014 banking memo through the Rockdale mining boom to the 2025 reserve law, with sources for each chapter.",
    url: `${site.url}/history-of-bitcoin-in-texas`,
  },
};

// Sources — every datable claim in the piece points here.
const sources = [
  { id: "s1", label: "Texas Department of Banking, Supervisory Memorandum 1037 (PDF)", url: "https://www.dob.texas.gov/sites/default/files/files/Laws-Regulations/New-Actions/sm1037.pdf" },
  { id: "s2", label: "Texas Department of Banking — Virtual Currency Guidance", url: "https://www.dob.texas.gov/consumer-information/virtual-currency-guidance" },
  { id: "s3", label: "National Law Review — Certain Stablecoins Now Subject to Texas Money Services", url: "https://natlawreview.com/article/regulating-stablecoins-certain-stablecoins-are-now-subject-to-texas-money-services" },
  { id: "s4", label: "CNBC — China's bitcoin miner exodus, headed to Texas (June 2021)", url: "https://www.cnbc.com/2021/06/15/chinas-bitcoin-miner-exodus-.html" },
  { id: "s5", label: "Rest of World — Why China's crypto cowboys are fleeing to Texas", url: "https://restofworld.org/2021/bitcoin-miners-china-texas/" },
  { id: "s6", label: "Fortune — Inside Whinstone/Riot's Rockdale mine", url: "https://fortune.com/2022/03/08/crypto-bitcoin-mining-texas-whinstone-riot-chad-harris/" },
  { id: "s7", label: "CNBC — Bitcoin mining giants in Rockdale, Texas (Oct 2021)", url: "https://www.cnbc.com/2021/10/31/bitcoin-mining-giants-bitdeer-riot-blockchain-in-rockdale-texas.html" },
  { id: "s8", label: "CNBC — Bitcoin hashrate hits all-time high after China ban (Dec 2021)", url: "https://www.cnbc.com/2021/12/10/bitcoin-network-hashrate-hits-all-time-high-after-china-crypto-ban.html" },
  { id: "s9", label: "Texas Blockchain Council", url: "https://texasblockchaincouncil.org/" },
  { id: "s10", label: "Texas Comptroller — Cryptocurrency in Texas (Fiscal Notes, 2022)", url: "https://comptroller.texas.gov/economy/fiscal-notes/archive/2022/aug/crypto-tx.php" },
  { id: "s11", label: "CoinDesk — Texas Senate passes SB 1751 (April 2023)", url: "https://www.coindesk.com/policy/2023/04/12/texas-senate-passes-bill-to-limit-bitcoin-miners-participation-in-demand-response-programs" },
  { id: "s12", label: "CoinDesk — SB 1751 stopped in House committee (May 2023)", url: "https://www.coindesk.com/policy/2023/05/30/texas-bill-that-would-limit-miners-participation-in-cost-saving-grid-programs-stopped-in-house-committee" },
  { id: "s13", label: "Hunton — Texas Establishes Strategic Bitcoin Reserve (SB 21)", url: "https://www.hunton.com/blockchain-legal-resource/texas-establishes-strategic-bitcoin-reserve" },
  { id: "s14", label: "The Block — Abbott signs strategic Bitcoin reserve bill (June 2025)", url: "https://www.theblock.co/post/359089/texas-governor-greg-abbott-signs-strategic-bitcoin-reserve-bill-into-law" },
  { id: "s15", label: "Texas Legislature — HB 1056 (89R) bill analysis", url: "https://capitol.texas.gov/tlodocs/89R/analysis/html/HB01056S.htm" },
  { id: "s16", label: "CBS19 — Texas Senate approves gold-backed digital currency bill", url: "https://www.cbs19.tv/article/news/local/texas-senate-advances-gold-bill/501-143ce992-afb1-4b6a-a41a-e6d899441da1" },
  { id: "s17", label: "U.S. Attorney's Office, N.D. Tex. — 'Doctor Bitcoin' Pleads Guilty to Illegal Cash-to-Crypto Scheme (June 2021)", url: "https://www.justice.gov/usao-ndtx/pr/doctor-bitcoin-pleads-guilty-illegal-cash-crypto-scheme" },
  { id: "s18", label: "Cointelegraph — 'Doctor Bitcoin' sentenced to federal prison, warns P2P traders (2022)", url: "https://cointelegraph.com/news/bitcoiner-sentenced-to-federal-prison-warns-users-involved-in-otc-trading" },
  { id: "s19", label: "Bitcoin Magazine — Doctor Bitcoin, Jailed For Selling P2P, Warns Others They'll Be Next", url: "https://bitcoinmagazine.com/culture/doctor-bitcoin-jailed-for-selling" },
  { id: "s20", label: "Riot Platforms — August 2023 Production and Operations Update (SEC filing)", url: "https://www.sec.gov/Archives/edgar/data/1167419/000155837023015517/riot-20230906xex99d1.htm" },
  { id: "s21", label: "CNBC — Texas paid Riot $31.7 million to shut down during August heat wave (Sept 2023)", url: "https://www.cnbc.com/2023/09/06/texas-paid-bitcoin-miner-riot-31point7-million-to-shut-down-in-august.html" },
  { id: "s22", label: "The Bond Buyer — Texas makes first purchase for state's Bitcoin reserve: ~$5M in the iShares Bitcoin Trust, November 20, 2025 (placeholder)", url: "https://www.bondbuyer.com/news/texas-makes-first-purchase-for-states-bitcoin-reserve" },
  { id: "s23", label: "Texas Comptroller — Acting Comptroller Kelly Hancock Names Strategic Bitcoin Reserve Advisory Committee Members (May 28, 2026)", url: "https://comptroller.texas.gov/about/media-center/news/20260528-acting-texas-comptroller-kelly-hancock-names-strategic-bitcoin-reserve-advisory-committee-members-1778774749224" },
  { id: "s24", label: "Texas Comptroller — Don Huffines Sworn in as Texas Comptroller, Refuses Salary, Calls for Property Tax Relief (August 1, 2026)", url: "https://comptroller.texas.gov/about/media-center/news/20260801-don-huffines-sworn-in-as-texas-comptroller-refuses-salary-calls-for-property-tax-relief-1785512488796" },
];

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "Is Bitcoin mining legal in Texas?",
    a: "Yes. Bitcoin mining is legal in Texas and requires no state mining license. Large miners enroll with ERCOT as flexible, interruptible load and are paid to power down when the grid is stressed. A 2023 bill to cap that participation, Senate Bill 1751, passed the Texas Senate but died in a House committee.",
  },
  {
    q: "Does Texas have a Strategic Bitcoin Reserve?",
    a: "Yes, and it is funded. Senate Bill 21, signed by Governor Greg Abbott in June 2025, made Texas the first state with a standalone, publicly funded Strategic Bitcoin Reserve, managed by the Texas Comptroller outside the state treasury and limited to digital assets averaging at least $500 billion in market capitalization over two years — a bar only Bitcoin clears. The Comptroller made the first purchase on November 20, 2025 (about $5 million via a spot Bitcoin ETF, as a placeholder) and in May 2026 named an advisory committee and opened a custody RFP to move into directly held Bitcoin.",
  },
  {
    q: "Do you need a license to buy or sell Bitcoin in Texas?",
    a: "Under Texas law, no — Supervisory Memorandum 1037 (2014) holds that Bitcoin is not 'money' under the Texas Money Services Act, so crypto-to-crypto exchanges and selling your own bitcoin do not by themselves require a state money-transmission license. Federal law is separate: a business converting cash to bitcoin for customers must register with FinCEN as a money services business.",
  },
  {
    q: "Why did Bitcoin miners move to Texas?",
    a: "Cheap deregulated power on the ERCOT grid, industrial infrastructure left by plants like Rockdale's Alcoa aluminum smelter, and demand-response programs that pay miners to curtail. The migration accelerated after China banned Bitcoin mining in May 2021, sending displaced hashrate to the cheapest willing grid in the country.",
  },
  {
    q: "What is the largest Bitcoin mine in Texas?",
    a: "Riot's Rockdale facility in Milam County — the former Whinstone site, acquired by Riot in May 2021 for roughly $651 million — grew into the largest single Bitcoin mining operation in North America.",
  },
];

function C({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#${sources[n - 1].id}`} aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

// history-figs:start
// Five figures, one per chapter, generated from the counts and dates the
// chapters cite (Sept 2026). Server-rendered SVG, site tokens, no client JS.
function HistoryStackFigure() {
  return (
    <figure tabIndex={0} className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 490" role="img">
  <title>{"The Texas Bitcoin stack: base, law, energy, money future"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE STACK · HOW TEXAS BECAME THE CENTER OF GRAVITY, LAYER BY LAYER</text>
<rect x="28" y="52" width="754" height="94" rx="10" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.25" strokeOpacity="0.8"/>
<rect x="28" y="52" width="6" height="94" rx="3" fill="var(--accent)"/>
<text x="46" y="74" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE MONEY FUTURE · 2025 →</text>
<text x="46" y="92" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Hard money in two flavors, and rails that settle back to Bitcoin</text>
<text x="46" y="114" fontSize="11" fontWeight="600" fill="var(--accent)">SB 21</text>
<text x="46" y="129" fontSize="10.5" fill="var(--muted-2)">Strategic Bitcoin Reserve · Jun 20, 2025</text>
<text x="294" y="114" fontSize="11" fontWeight="600" fill="var(--accent)">HB 1056</text>
<text x="294" y="129" fontSize="10.5" fill="var(--muted-2)">gold and silver, digital · Jun 22, 2025</text>
<text x="542" y="114" fontSize="11" fontWeight="600" fill="var(--accent)">Lightning · Taproot Assets</text>
<text x="542" y="129" fontSize="10.5" fill="var(--muted-2)">dollars on Bitcoin&apos;s settlement</text>
<rect x="28" y="154" width="754" height="94" rx="10" fill="var(--surface-2)" stroke="var(--accent-soft)" strokeWidth="1.25" strokeOpacity="0.8"/>
<rect x="28" y="154" width="6" height="94" rx="3" fill="var(--accent-soft)"/>
<text x="46" y="176" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent-soft)">THE ENERGY · 2019 →</text>
<text x="46" y="194" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">The machines came for the cheapest, most willing grid in the country</text>
<text x="46" y="216" fontSize="11" fontWeight="600" fill="var(--accent-soft)">Rockdale</text>
<text x="46" y="231" fontSize="10.5" fill="var(--muted-2)">Alcoa&apos;s smelter → 700 MW of hashrate</text>
<text x="294" y="216" fontSize="11" fontWeight="600" fill="var(--accent-soft)">May 21, 2021</text>
<text x="294" y="231" fontSize="10.5" fill="var(--muted-2)">China bans mining; the hashrate moves</text>
<text x="542" y="216" fontSize="11" fontWeight="600" fill="var(--accent-soft)">Aug 2023</text>
<text x="542" y="231" fontSize="10.5" fill="var(--muted-2)">Riot paid $31.7M to power down</text>
<rect x="28" y="256" width="754" height="94" rx="10" fill="var(--surface-2)" stroke="var(--star)" strokeWidth="1.25" strokeOpacity="0.8"/>
<rect x="28" y="256" width="6" height="94" rx="3" fill="var(--star)"/>
<text x="46" y="278" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--star)">THE LAW · 2014 →</text>
<text x="46" y="296" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">A regulator&apos;s line drawn where the technology&apos;s own architecture is</text>
<text x="46" y="318" fontSize="11" fontWeight="600" fill="var(--star)">Memo 1037</text>
<text x="46" y="333" fontSize="10.5" fill="var(--muted-2)">Bitcoin is not “money” · Apr 3, 2014</text>
<text x="294" y="318" fontSize="11" fontWeight="600" fill="var(--star)">2021</text>
<text x="294" y="333" fontSize="10.5" fill="var(--muted-2)">banks may custody; Bitcoin enters the UCC</text>
<text x="542" y="318" fontSize="11" fontWeight="600" fill="var(--star)">2023</text>
<text x="542" y="333" fontSize="10.5" fill="var(--muted-2)">Money Services Modernization Act</text>
<rect x="28" y="358" width="754" height="94" rx="10" fill="var(--surface-2)" stroke="var(--muted)" strokeWidth="1.25" strokeOpacity="0.8"/>
<rect x="28" y="358" width="6" height="94" rx="3" fill="var(--muted)"/>
<text x="46" y="380" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--muted)">THE BASE · 1982 →</text>
<text x="46" y="398" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">The cypherpunk protocol: proof-of-work, trustless settlement, your own keys</text>
<text x="46" y="420" fontSize="11" fontWeight="600" fill="var(--muted)">Chaum → Satoshi</text>
<text x="46" y="435" fontSize="10.5" fill="var(--muted-2)">the lineage, archived in Austin</text>
<text x="294" y="420" fontSize="11" fontWeight="600" fill="var(--muted)">SNI</text>
<text x="294" y="435" fontSize="10.5" fill="var(--muted-2)">a UT reading group, Nov 2013</text>
<text x="542" y="420" fontSize="11" fontWeight="600" fill="var(--muted)">the network</text>
<text x="542" y="435" fontSize="10.5" fill="var(--muted-2)">settles without a trusted intermediary</text>
<text x="405.0" y="480" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">read from the bottom up · each layer made room for the one above it</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        The stack, read from the bottom up. The cypherpunk base layer; the 2014 memo that drew Texas&apos;s regulatory line where the protocol&apos;s own architecture is; the energy chapter that brought the machines; and the money future now being written on top, in two directions at once. Every date is sourced in the chapters below.
      </figcaption>
    </figure>
  );
}

function HistorySeamFigure() {
  return (
    <figure tabIndex={0} className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 330" role="img">
  <title>{"Supervisory Memorandum 1037: what sits outside and inside the Texas Money Services Act"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE SEAM · SUPERVISORY MEMORANDUM 1037, APRIL 3, 2014</text>
<line x1="405.0" x2="405.0" y1="52" y2="232" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 5"/>
<rect x="347.0" y="132" width="116" height="22" rx="11" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25"/>
<text x="405.0" y="147" fontSize="10.5" fontWeight="600" letterSpacing="1.5" textAnchor="middle" fill="var(--accent)">THE SEAM</text>
<rect x="28" y="52" width="305.0" height="180" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
<text x="44" y="76" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--star)">OUTSIDE THE MONEY SERVICES ACT</text>
<circle cx="50" cy="100" r="3.5" fill="var(--star)"/>
<text x="62" y="104" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Bitcoin itself</text>
<text x="62" y="118" fontSize="10.5" fill="var(--muted-2)">not legal tender issued by a government</text>
<circle cx="50" cy="140" r="3.5" fill="var(--star)"/>
<text x="62" y="144" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Crypto for crypto</text>
<text x="62" y="158" fontSize="10.5" fill="var(--muted-2)">no transmitter license for coin-to-coin</text>
<circle cx="50" cy="180" r="3.5" fill="var(--star)"/>
<text x="62" y="184" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Selling your own coin</text>
<text x="62" y="198" fontSize="10.5" fill="var(--muted-2)">a business or person selling what it holds</text>
<rect x="477.0" y="52" width="305.0" height="180" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
<text x="493.0" y="76" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">INSIDE IT</text>
<circle cx="499.0" cy="100" r="3.5" fill="var(--accent)"/>
<text x="511.0" y="104" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Fiat in a transmitting capacity</text>
<text x="511.0" y="118" fontSize="10.5" fill="var(--muted-2)">sovereign currency moving for a third party</text>
<circle cx="499.0" cy="140" r="3.5" fill="var(--accent)"/>
<text x="511.0" y="144" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Stablecoins redeemable for dollars</text>
<text x="511.0" y="158" fontSize="10.5" fill="var(--muted-2)">closer scrutiny · the 2019 and 2025 revisions</text>
<circle cx="499.0" cy="180" r="3.5" fill="var(--accent)"/>
<text x="511.0" y="184" fontSize="12.5" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">A federal edge the memo never drew</text>
<text x="511.0" y="198" fontSize="10.5" fill="var(--muted-2)">FinCEN registration is Washington’s question</text>
<text x="28" y="262" fontSize="12" fill="var(--muted)">The line runs where the technology’s own architecture does: the base-layer asset outside, fiat-redeemable instruments inside.</text>
<text x="28" y="280" fontSize="12" fill="var(--muted)">New York drew a custom regime instead – the 2015 BitLicense – and drove businesses out. Texas drew a distinction and left the door open.</text>
<text x="405.0" y="320" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">Texas Department of Banking, Supervisory Memorandum 1037 (2014; revised 2019, 2025) · schematic, not legal advice</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        The seam. Supervisory Memorandum 1037 put the base-layer asset outside the Money Services Act and fiat-redeemable instruments inside it, and every Texas ruling since has sharpened the same line. The memo defines what Texas asks of you; it never defined what Washington does, which is the edge Doctor Bitcoin found.
      </figcaption>
    </figure>
  );
}

function HistoryMegawattsFigure() {
  return (
    <figure tabIndex={0} className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 400" role="img">
  <title>{"Texas mining capacity by year online, the thirteen mapped sites"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">THE MIGRATION IN MEGAWATTS · NEW CAPACITY BY YEAR ONLINE, THE 13 MAPPED SITES</text>
<rect x="28" y="42" width="10" height="10" rx="2" fill="var(--accent)" stroke="none"/>
<text x="42" y="51" fontSize="10.5" fill="var(--muted)">still mining</text>
<rect x="131.2" y="42" width="10" height="10" rx="2" fill="var(--accent-soft)" stroke="none"/>
<text x="145.2" y="51" fontSize="10.5" fill="var(--muted)">mining + AI pivot</text>
<rect x="264.9" y="42" width="10" height="10" rx="2" fill="var(--muted)" stroke="none"/>
<text x="278.9" y="51" fontSize="10.5" fill="var(--muted)">now AI/HPC</text>
<rect x="355.9" y="42" width="10" height="10" rx="2" fill="var(--muted-2)" stroke="none"/>
<text x="369.9" y="51" fontSize="10.5" fill="var(--muted)">historic</text>
<rect x="434.7" y="42" width="10" height="10" rx="2" fill="var(--border)" stroke="var(--muted-2)"/>
<text x="448.7" y="51" fontSize="10.5" fill="var(--muted)">announced</text>
<line x1="64" x2="790" y1="278.3" y2="278.3" stroke="var(--border)"/>
<text x="56" y="282.3" fontSize="10" textAnchor="end" fill="var(--muted-2)">500</text>
<line x1="64" x2="790" y1="240.5" y2="240.5" stroke="var(--border)"/>
<text x="56" y="244.5" fontSize="10" textAnchor="end" fill="var(--muted-2)">1,000</text>
<line x1="64" x2="790" y1="202.8" y2="202.8" stroke="var(--border)"/>
<text x="56" y="206.8" fontSize="10" textAnchor="end" fill="var(--muted-2)">1,500</text>
<line x1="64" x2="790" y1="165.1" y2="165.1" stroke="var(--border)"/>
<text x="56" y="169.1" fontSize="10" textAnchor="end" fill="var(--muted-2)">2,000</text>
<line x1="64" x2="790" y1="316" y2="316" stroke="var(--muted-2)"/>
<rect x="84.3" y="303.2" width="40" height="12.8" fill="var(--accent)"/>
<text x="104.3" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2019</text>
<text x="104.3" y="297.2" fontSize="10.5" textAnchor="middle" fill="var(--muted)">170 MW</text>
<text x="104.3" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">170</text>
<rect x="165.0" y="263.2" width="40" height="52.8" fill="var(--accent-soft)"/>
<rect x="165.0" y="255.6" width="40" height="7.5" fill="var(--muted-2)"/>
<text x="185.0" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2020</text>
<text x="185.0" y="249.6" fontSize="10.5" textAnchor="middle" fill="var(--muted)">800 MW</text>
<text x="185.0" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">970</text>
<text x="265.7" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2021</text>
<text x="265.7" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">970</text>
<rect x="326.3" y="256.6" width="40" height="59.4" fill="var(--accent)"/>
<rect x="326.3" y="176.6" width="40" height="80.0" fill="var(--muted)"/>
<text x="346.3" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2022</text>
<text x="346.3" y="170.6" fontSize="10.5" textAnchor="middle" fill="var(--muted)">1,847 MW</text>
<text x="346.3" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">2,817</text>
<text x="427.0" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2023</text>
<text x="427.0" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">2,817</text>
<rect x="487.7" y="285.8" width="40" height="30.2" fill="var(--accent-soft)"/>
<text x="507.7" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2024</text>
<text x="507.7" y="279.8" fontSize="10.5" textAnchor="middle" fill="var(--muted)">400 MW</text>
<text x="507.7" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">3,217</text>
<rect x="568.3" y="293.4" width="40" height="22.6" fill="var(--accent-soft)"/>
<text x="588.3" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2025</text>
<text x="588.3" y="287.4" fontSize="10.5" textAnchor="middle" fill="var(--muted)">300 MW</text>
<text x="588.3" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">3,517</text>
<rect x="649.0" y="217.9" width="40" height="98.1" fill="var(--muted)"/>
<text x="669.0" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2026</text>
<text x="669.0" y="211.9" fontSize="10.5" textAnchor="middle" fill="var(--muted)">1,300 MW</text>
<text x="669.0" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">4,817</text>
<rect x="729.7" y="165.1" width="40" height="150.9" fill="var(--border)" stroke="var(--muted-2)" strokeDasharray="3 3"/>
<text x="749.7" y="332" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">2027</text>
<text x="749.7" y="159.1" fontSize="10.5" textAnchor="middle" fill="var(--muted)">2,000 MW</text>
<text x="749.7" y="346" fontSize="9.5" textAnchor="middle" fill="var(--muted-2)">6,817</text>
<text x="56" y="346" fontSize="9.5" textAnchor="end" fill="var(--muted-2)">cumulative</text>
<line x1="265.7" x2="265.7" y1="92" y2="316" stroke="var(--accent)" strokeDasharray="4 4"/>
<text x="265.7" y="84" fontSize="11" fontWeight="600" textAnchor="middle" fill="var(--accent)">May 21, 2021: China bans mining</text>
<text x="275.7" y="108" fontSize="10.5" fill="var(--muted)">2022: the post-ban buildout – 1,847 MW</text>
<text x="275.7" y="122" fontSize="10.5" fill="var(--muted-2)">Helios, Granbury, King Mountain, Denton, Odessa</text>
<text x="641.0" y="164" fontSize="10.5" textAnchor="end" fill="var(--muted)">2026 →: the AI turn</text>
<text x="641.0" y="178" fontSize="10.5" textAnchor="end" fill="var(--muted-2)">Beacon Point, Barber Lake; Matagorda announced</text>
<rect x="536" y="58" width="244" height="86" rx="8" fill="var(--surface)" stroke="var(--border)"/>
<text x="546" y="72" fontSize="9.5" fontWeight="600" letterSpacing="1.5" fill="var(--accent)">GLOBAL HASHRATE 2021 · EH/s</text>
<polyline points="548.0,102.1 568.0,99.4 588.0,96.9 608.0,98.0 628.0,91.4 648.0,121.9 668.0,125.3 688.0,115.5 708.0,110.6 728.0,104.5 748.0,92.0 768.0,89.2" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round"/>
<circle cx="628.0" cy="91.4" r="3" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5"/>
<text x="628.0" y="84.4" fontSize="9.5" textAnchor="middle" fill="var(--muted)">May · 174</text>
<circle cx="668.0" cy="125.3" r="3" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5"/>
<text x="675.0" y="129.3" fontSize="9.5" textAnchor="start" fill="var(--muted)">Jul · 99</text>
<circle cx="768.0" cy="89.2" r="3" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5"/>
<text x="772.0" y="82.2" fontSize="9.5" textAnchor="end" fill="var(--muted)">Dec · 179</text>
<text x="546" y="138" fontSize="9" fill="var(--muted-2)">−43% in two months; a new high by December</text>
<text x="405.0" y="392" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">capacity as built or contracted, colored by each site’s status in 2026 · from the Texas Bitcoin mining map · not hashrate</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        The migration in megawatts. The thirteen sites on the Texas mining map by the year each came online: Rockdale before the ban, the 1,847-megawatt buildout of 2022 after it, and the gigawatt-scale AI campuses of 2026 and beyond, colored by what each site is doing today. Capacity as built or contracted, not hashrate.
      </figcaption>
    </figure>
  );
}

function HistoryCurtailmentFigure() {
  return (
    <figure tabIndex={0} className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 250" role="img">
  <title>{"Riot Rockdale, August 2023: power credits versus bitcoin mined"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">AUGUST 2023 AT ROCKDALE · WHAT THE LARGEST MINE IN NORTH AMERICA EARNED, AND FROM WHOM</text>
<text x="236" y="89" fontSize="13" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Power credits from ERCOT</text>
<rect x="250" y="72" width="500.0" height="26" rx="4" fill="var(--accent)"/>
<text x="260" y="89" fontSize="12" fontWeight="600" fill="var(--surface)">$31.7M · $24.2M curtailment + $7.4M demand response</text>
<text x="236" y="141" fontSize="13" fontWeight="600" textAnchor="end" fill="var(--foreground)" fontFamily="var(--font-display)">Bitcoin mined</text>
<rect x="250" y="124" width="140.4" height="26" rx="4" fill="var(--star)"/>
<text x="400.4" y="141" fontSize="12" fill="var(--muted)">$8.9M · 333 BTC</text>
<text x="250" y="188" fontSize="12" fill="var(--muted)">Riot curtailed Rockdale by more than 95% at peak-demand hours through a record heat wave –</text>
<text x="250" y="206" fontSize="12" fill="var(--muted)">and was paid 3.6× what its bitcoin was worth to do it.</text>
<text x="405.0" y="240" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">Riot Platforms, August 2023 production update (SEC filing); CNBC, Sept 6, 2023 · bars to scale</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        August 2023 at Rockdale, to scale. Curtailment credits and demand-response payments from ERCOT against the value of the bitcoin mined that month. For one summer, the largest Bitcoin mine in North America made more money stabilizing the Texas grid than mining on it.
      </figcaption>
    </figure>
  );
}

function HistoryTwoDirectionsFigure() {
  return (
    <figure tabIndex={0} className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl border border-border bg-surface p-4 sm:p-6">
<svg className="h-auto w-full min-w-[640px]" viewBox="0 0 810 300" role="img">
  <title>{"June 2025: the Bitcoin reserve and the gold-backed currency, side by side"}</title>
<text x="28" y="30" fontSize="11" fontWeight="600" letterSpacing="2" fill="var(--accent)">TWO DIRECTIONS, ONE JUNE · HARD MONEY IN TWO FLAVORS, SIGNED TWO DAYS APART</text>
<rect x="28" y="52" width="370" height="196" rx="10" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.25"/>
<text x="44" y="78" fontSize="15" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">Senate Bill 21 · the Strategic Bitcoin Reserve</text>
<text x="44" y="96" fontSize="10.5" fill="var(--accent)" fontWeight="600">signed June 20, 2025 · effective immediately</text>
<circle cx="50" cy="118" r="3" fill="var(--accent)"/>
<text x="62" y="122" fontSize="11.5" fill="var(--muted)">a fund outside the treasury, custody with the Comptroller</text>
<circle cx="50" cy="144" r="3" fill="var(--accent)"/>
<text x="62" y="148" fontSize="11.5" fill="var(--muted)">only assets averaging $500B market cap over 24 months</text>
<circle cx="50" cy="170" r="3" fill="var(--accent)"/>
<text x="62" y="174" fontSize="11.5" fill="var(--muted)">$10 million appropriated; first purchase Nov 20, 2025</text>
<circle cx="50" cy="196" r="3" fill="var(--accent)"/>
<text x="62" y="200" fontSize="11.5" fill="var(--muted)">shielded from fund sweeps; a biennial public report</text>
<rect x="412" y="52" width="370" height="196" rx="10" fill="var(--surface-2)" stroke="var(--star)" strokeWidth="1.25"/>
<text x="428" y="78" fontSize="15" fontWeight="600" fill="var(--foreground)" fontFamily="var(--font-display)">House Bill 1056 · gold and silver, digital</text>
<text x="428" y="96" fontSize="10.5" fill="var(--star)" fontWeight="600">signed June 22, 2025 · tender from Sept 1, 2026</text>
<circle cx="434" cy="118" r="3" fill="var(--star)"/>
<text x="446" y="122" fontSize="11.5" fill="var(--muted)">specie as legal tender – the Article I, Section 10 lane</text>
<circle cx="434" cy="144" r="3" fill="var(--star)"/>
<text x="446" y="148" fontSize="11.5" fill="var(--muted)">backed by metal in the Texas Bullion Depository</text>
<circle cx="434" cy="170" r="3" fill="var(--star)"/>
<text x="446" y="174" fontSize="11.5" fill="var(--muted)">spendable by card or app; system targeted for 2027</text>
<circle cx="434" cy="196" r="3" fill="var(--star)"/>
<text x="446" y="200" fontSize="11.5" fill="var(--muted)">use is voluntary: no one must accept it</text>
<text x="405.0" y="276" fontSize="12" textAnchor="middle" fill="var(--muted)">The state that ruled in 2014 that Bitcoin is not money now holds it as a reserve – and made gold spendable again beside it.</text>
<text x="405.0" y="292" fontSize="10.5" textAnchor="middle" fill="var(--muted-2)">Texas Legislature Online, SB 21 and HB 1056 (89R) · mechanics on the reserve and gold pages</text>
</svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-2">
        Two directions, one June. The Strategic Bitcoin Reserve and the gold-and-silver tender law, signed two days apart in June 2025: proof-of-work hard money the state buys, and metal-backed hard money Texans can spend. Both are written into statute; both are tracked on their own pages.
      </figcaption>
    </figure>
  );
}
// history-figs:end
export default function HistoryPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/history-of-bitcoin-in-texas#article`,
    image: site.url + cardImages("history-of-bitcoin-in-texas")[0].url,
    citation: citations(sources),
    headline: "The History of Bitcoin in Texas",
    author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: `${site.url}/history-of-bitcoin-in-texas`,
    datePublished: "2026-06-28",
    dateModified: "2026-11-30",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    datePublished: articleJsonLd.datePublished,
    dateModified: articleJsonLd.dateModified,
    citation: articleJsonLd.citation,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "The History of Bitcoin in Texas",
        item: `${site.url}/history-of-bitcoin-in-texas`,
      },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-5 py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
        <article className="mx-auto w-full max-w-4xl">
          <MobileReadingBar />
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          / History of Bitcoin in Texas
        </nav>

        <header className="mt-6">
          <div className="editorial-seal"><BigTexEmblem variant="hero" size={148} /></div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Cornerstone
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            The History of Bitcoin in Texas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            How a banking memo, a Chinese mining ban, a defunct aluminum smelter,
            and a state reserve law turned Texas into the capital of hard money —
            and the proving ground for what comes next.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published June 28, 2026 · Updated November 30, 2026
          </p>
          <CiteLine
            title="The History of Bitcoin in Texas"
            updated="November 30, 2026"
            url={`${site.url}/history-of-bitcoin-in-texas`}
          />
        </header>

        {/* Direct Answer — self-contained, extractable */}
        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Texas became the capital of Bitcoin through three moves: a 2014
            Texas Department of Banking memo holding that Bitcoin is not
            &ldquo;money&rdquo; and so needs no state license to sell; the 2021
            migration of mining to cheap ERCOT power after China&apos;s mining
            ban; and Senate Bill 21 in 2025, which made Texas the first state
            with a publicly funded Strategic Bitcoin Reserve — funded with its
            first purchase that November.
          </p>
        </div>

        {/* Key facts — one claim per sentence, each dated and sourced */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              On April 3, 2014, Texas issued Supervisory Memorandum 1037 — among
              the first formal state positions that Bitcoin is not
              &ldquo;money&rdquo; under money-transmission law.<C n={1} />
            </li>
            <li>
              In May 2021, Riot acquired the Whinstone site in Rockdale, Texas
              for roughly $651 million — the largest single Bitcoin mine in
              North America.<C n={6} />
            </li>
            <li>
              After China&apos;s May 2021 mining ban idled over half the global
              network, Bitcoin&apos;s hashrate hit a new all-time high by
              December 2021 — much of it relocated to Texas.<C n={4} />
              <C n={8} />
            </li>
            <li>
              In August 2023, Riot earned $31.7 million in ERCOT power credits
              for curtailing during the Texas heat wave — more than triple the
              ~$8.9 million value of the 333 bitcoin it mined that month.
              <C n={20} /><C n={21} />
            </li>
            <li>
              In June 2025, Senate Bill 21 made Texas the first state with a
              standalone, publicly funded Strategic Bitcoin Reserve.<C n={13} />
              <C n={14} />
            </li>
            <li>
              On November 20, 2025, the reserve made its first purchase — about
              $5 million in a spot Bitcoin ETF, held as a placeholder while the
              state contracts a Bitcoin custodian.<C n={22} />
            </li>
          </ul>
        </div>

        <SourcePacket
          claim="April 3, 2014 — Supervisory Memorandum 1037 said Bitcoin is not money under the Texas Money Services Act."
          items={[
            {
              label: "Supervisory Memorandum 1037, original text (April 3, 2014)",
              href: "http://business.cch.com/BANKD/sm1037-04042014.pdf",
            },
            {
              label: "Department of Banking press release the same day",
              href: "https://www.dob.texas.gov/sites/default/files/files/news/press-releases/2014/04-03-14pr.pdf",
            },
          ]}
        />

        <GlossaryProse className="prose-tx mt-10">
          <p>
            Texas did not become the center of gravity for Bitcoin by accident,
            and not in a single moment. It happened in layers — a regulator&apos;s
            quiet decision, an industrial migration measured in megawatts, and a
            legislature that kept testing how far a state can lean into hard
            money. To understand it, you have to follow the stack from the
            ground up: the law that made room, the energy that drew the
            machines, and the financial future now being built on top.
          </p>

          <HistoryStackFigure />

          <h2>2014: The memo that said Bitcoin isn&apos;t money</h2>
          <p>
            The story starts not with miners but with lawyers. On April 3, 2014,{" "}
            <Link href="/texas-department-of-banking-bitcoin">
              the Texas Department of Banking
            </Link>{" "}
            issued{" "}
            <strong>Supervisory Memorandum 1037</strong> — among the first formal
            positions any U.S. state took on how its money-transmission law
            applies to virtual currency.<C n={1} /> Its core holding was
            deceptively simple: cryptocurrency is{" "}
            <strong>not &ldquo;money&rdquo;</strong> under the Texas Money Services
            Act, because it is not legal tender issued by a government.
          </p>
          <p>
            The consequences were what made Texas friendly. Because Bitcoin
            wasn&apos;t money, exchanging crypto for crypto — or a business
            selling its own crypto — did not, by itself, require a
            money-transmission license. A license was triggered only when{" "}
            <strong>sovereign (fiat) currency</strong> entered in a transmitting
            capacity.<C n={2} /> Texas offered clarity without inventing a
            custom licensing regime — a sharp contrast with New York&apos;s
            BitLicense, which arrived in 2015 and drove businesses out of the
            state.
          </p>
          <p>
            That single distinction — the base-layer asset sits outside the law,
            fiat-redeemable instruments sit inside it — is the seam everything
            else in this story runs along. The Department reaffirmed and
            sharpened it over time: a 2019 revision, and a further update in
            early 2025 under the new Money Services Modernization Act, made clear
            that <strong>stablecoins</strong> redeemable for sovereign currency
            face closer scrutiny as potential money transmission than Bitcoin
            itself does.<C n={3} /> Texas drew its regulatory line exactly where
            the technology&apos;s own architecture does.
          </p>
          <p>
            The seam has two edges, and one of Dallas&apos;s earliest Bitcoin
            educators found the other one. <strong>Mark Alexander Hopkins</strong>{" "}
            had been in Bitcoin since 2011, when a friend paid for his dinner in
            freshly mined coin. As &ldquo;Doctor Bitcoin,&rdquo; a teaching
            persona he wore online and around north Dallas, he became an early
            channel of knowledge transfer for the technology — selling
            personally mined bitcoin peer-to-peer as much to bring people into
            the network as to profit from it.<C n={19} /> Under Texas law — and,
            by his account, on the assurance of Texas lawmakers he consulted —
            none of that required a license.<C n={19} />
          </p>
          <p>
            Federal law read it differently. Hopkins had never registered with
            FinCEN as a money services business, and when one customer&apos;s
            funds were traced to a lottery scam, what the government charged was
            the licensure itself: in June 2021 he pleaded guilty in the Northern
            District of Texas to a single count of operating an unlicensed
            money-transmitting business — a registration offense, not fraud.
            <C n={17} /> He served federal time, and came out doing what he had
            always done: educating — warning peer-to-peer traders that, as the
            statute is currently interpreted, a state&apos;s clarity is not the
            whole map, and pushing for the federal law to change.<C n={18} />{" "}
            His case sharpened the memo rather than contradicting it:
            Supervisory Memorandum 1037 defines what Texas asks of you — it has
            never defined what Washington does. Hopkins&apos;s full story, told
            straight from the record, opens our{" "}
            <Link href="/doctor-bitcoin">Voices of Texas Bitcoin series</Link>.
          </p>

          <HistorySeamFigure />

          <h2>The cypherpunk base layer</h2>
          <p>
            It is worth naming what that memo was, in effect, protecting. Bitcoin
            descends from the cypherpunk project — the decades-long effort to
            build money that settles without a trusted intermediary, secured by
            proof-of-work and held by whoever controls the keys. That ethos —
            trustless settlement and self-custody — is the soul of the thing.
            Texas&apos;s contribution was to take the part of that vision that
            touches the physical world most directly — the energy and the
            machines — and give it the cheapest, most willing home in the
            country. The lineage itself is kept in Austin: the{" "}
            <Link href="/satoshi-nakamoto-institute">Satoshi Nakamoto Institute</Link>,
            founded in November 2013 out of a University of Texas reading
            group, archives every word of Satoshi&apos;s and the cypherpunk
            canon behind it — and wrote the essays that coined
            &ldquo;hyperbitcoinization.&rdquo;
          </p>

          <h2>2021: The great migration to Rockdale</h2>
          <p>
            The physical chapter opens in <strong>Rockdale</strong>, a small town
            in Milam County that had lost roughly 80% of its workforce when its
            Alcoa aluminum smelter wound down. What a defunct smelter leaves
            behind is exactly what a Bitcoin mine needs: high-voltage
            transmission lines and large substations already built. Miners moved
            into that infrastructure, and the site that became{" "}
            <strong>Whinstone</strong> grew into the largest single Bitcoin mining
            operation in North America.<C n={6} /> In May 2021, Riot acquired
            Whinstone US in a roughly $651 million deal, anchoring the
            town&apos;s reinvention around hashrate.<C n={6} />
          </p>
          <p>
            Then came the accelerant. On May 21, 2021, China moved to ban Bitcoin
            mining outright, and within weeks more than half of the global
            network&apos;s hashrate went dark.<C n={4} /> The displaced machines
            needed somewhere to go, and Texas — with the cheapest power in the
            country and a grid willing to enroll them — won the migration.
            <C n={5} /> Rockdale filled with operators; the network&apos;s
            hashrate not only recovered but hit an all-time high by December of
            the same year.<C n={8} /> By late 2021 the town hosted multiple
            industrial-scale mines.<C n={7} /> The full arc of that town — from
            Alcoa&apos;s crucibles to 700 MW of hashrate — is told in{" "}
            <Link href="/rockdale-texas-bitcoin">the Rockdale story</Link>, and
            every major Texas mine is plotted on{" "}
            <Link href="/bitcoin-mining-map-texas">
              the Texas Bitcoin mining map
            </Link>
            .
          </p>
          <p>
            The coordination layer arrived alongside the machines. The{" "}
            <strong>Texas Blockchain Council</strong>, founded in 2019 by{" "}
            <Link href="/lee-bratcher-bitcoin">Lee Bratcher</Link>, organized
            the industry&apos;s lobbying with an explicit goal: make Texas the
            jurisdiction of choice for Bitcoin.<C n={9} />{" "}
            Politicians obliged, and the state comptroller was soon publishing
            primers on the industry it was courting.<C n={10} />
          </p>

          <HistoryMegawattsFigure />

          <h2>The grid: friendly, but not unconditionally</h2>
          <p>
            What truly distinguishes Texas is that mining collides with the power
            grid here in a way it does almost nowhere else.{" "}
            <Link href="/ercot-bitcoin">ERCOT</Link> runs a
            deregulated, islanded market, and miners pitched themselves as a new
            kind of asset: <strong>flexible, interruptible load</strong> that can
            be paid to power down in seconds when demand spikes. After Winter
            Storm Uri exposed the grid&apos;s fragility in February 2021, that
            pitch — curtailable load as a stabilizing feature — became central to
            the industry&apos;s welcome.
          </p>
          <p>
            The pitch paid, literally. In August 2023, during a record heat
            wave, Riot curtailed its Rockdale operation by more than 95% at
            peak-demand hours and earned <strong>$31.7 million</strong> in
            power credits — $24.2 million in resale credits under its power
            contract with TXU and $7.4 million from ERCOT&apos;s ancillary
            services — more than triple the roughly
            $8.9 million value of the 333 bitcoin it mined that month.
            <C n={20} /><C n={21} /> For one summer month, the largest Bitcoin
            mine in North America made more money stabilizing the Texas grid
            than mining Bitcoin on it. No other jurisdiction on earth has
            produced that sentence.
          </p>
          <p>
            But Texas friendliness has a ceiling, and 2023 found it. Senate Bill
            1751 proposed to cap miners&apos; demand-response participation at
            10%, strip their tax abatements, and require large operators to
            register as flexible loads with ERCOT. It passed the Texas Senate in
            a lopsided 31&ndash;0 vote in April 2023.<C n={11} /> And then it{" "}
            <strong>died</strong> — stopped in a House committee, never becoming
            law.<C n={12} /> The episode is the honest counterweight to the
            boosterism: Texas welcomes mining as a grid asset, but is wary of it
            as a subsidy. The friendliness is real, and it is conditional.
            Every bill, memo, and failed vote in this arc sits on{" "}
            <Link href="/texas-bitcoin-law-timeline">
              the Texas Bitcoin law timeline
            </Link>
            .
          </p>

          <HistoryCurtailmentFigure />

          <h2>2025: The money future, in two directions at once</h2>
          <p>
            If 2021 was the physical chapter, 2025 was the financial one — and it
            broke in two directions in the same season. In June 2025, Governor
            Greg Abbott signed <strong>Senate Bill 21</strong>, creating the{" "}
            <Link href="/texas-strategic-bitcoin-reserve"><strong>Texas Strategic Bitcoin Reserve</strong></Link>: a state-held reserve
            sitting outside the treasury, managed by the Comptroller, able to
            hold Bitcoin or any digital asset averaging at least $500 billion in
            market capitalization over two years — a threshold only Bitcoin
            currently clears.<C n={13} /> Texas became the first state to create a
            standalone, publicly funded Bitcoin reserve, with companion
            legislation shielding it from the treasury&apos;s periodic
            fund-sweeps.<C n={14} />
          </p>
          <p>
            In the same period, Texas advanced the other monetary tradition it
            has long flirted with: <strong>House Bill 1056</strong> directs the
            state to build a transactional digital currency backed by gold and
            silver held in the Texas Bullion Depository, redeemable and spendable
            as legal tender, with a payment system targeted for 2027.
            <C n={15} /><C n={16} /> Hard money in two flavors — the digital-native
            kind secured by proof-of-work, and the ancient kind secured by metal
            in a vault — both written into Texas law within weeks of each other.
          </p>
          <p>
            By late 2025, the reserve stopped being theoretical. On November 20,
            2025, the Comptroller&apos;s office made its first purchase — about
            $5 million in shares of the iShares Bitcoin Trust, a spot Bitcoin
            ETF, described as a temporary placeholder until a dedicated custodian
            is contracted.<C n={22} /> In May 2026, Acting Comptroller Kelly
            Hancock named the reserve&apos;s advisory committee — among them
            Cormint CEO Jamie McAvity, SMU law professor Carla Reyes, and
            CleanSpark CFO Gary Vecchiarelli — and opened a request for proposals
            for the custody and liquidity partner that will move the state from
            the ETF placeholder into directly held Bitcoin.<C n={23} /> On August 1,
            2026, Don Huffines — who had proposed a state Bitcoin reserve in
            his 2022 campaign for governor — was sworn in as Comptroller after
            Hancock&apos;s resignation, inheriting the reserve with its
            custodian still unnamed.<C n={24} /> The distance from the 2014
            memo is the whole arc in one line: Texas went from
            ruling that Bitcoin is not money to buying it for the state&apos;s
            own account.
          </p>

          <HistoryTwoDirectionsFigure />

          <p>Follow the electricity from a city pilot to two commercial campuses in <Link href="/bitcoin-country">Bitcoin Country</Link>.</p>
          <h2>The people behind the record</h2>
          <p>
            Every chapter above has a name attached, and each has its own
            sourced page:{" "}
            <Link href="/greg-abbott-bitcoin">Greg Abbott</Link>, the governor
            who recruited the mines and signed the reserve;{" "}
            <Link href="/dan-patrick-bitcoin">Dan Patrick</Link>, the
            lieutenant governor who prioritized the asset and braked the load;{" "}
            <Link href="/charles-schwertner-bitcoin">Charles Schwertner</Link>,
            the senator who wrote Senate Bill 21;{" "}
            <Link href="/giovanni-capriglione-bitcoin">Giovanni Capriglione</Link>,
            the representative who carried it through the House;{" "}
            <Link href="/lois-kolkhorst-bitcoin">Lois Kolkhorst</Link>, the
            senator who wrote the 2023 brake on the miners;{" "}
            <Link href="/tan-parker-bitcoin">Tan Parker</Link>, the
            legislator who wrote the 2021 definition of the asset;{" "}
            <Link href="/angela-paxton-bitcoin">Angela Paxton</Link>, the
            senator who carried it through the upper chamber;{" "}
            <Link href="/nathan-johnson-bitcoin">Nathan Johnson</Link>, the
            Democrat who wrote the mining registry and cut the donors out
            of the reserve;{" "}
            <Link href="/mayes-middleton-bitcoin">Mayes Middleton</Link>, the
            senator who voted for all of it and said nothing, now running
            for attorney general against him;{" "}
            <Link href="/phil-king-bitcoin">Phil King</Link>, the senator
            who wrote the 2025 large-load law and its kill switch;{" "}
            <Link href="/ken-king-bitcoin">Ken King</Link>, the House
            chairman who rewrote it;{" "}
            <Link href="/glenn-hegar-bitcoin">Glenn Hegar</Link>, the
            comptroller the reserve was written for, who could already buy
            it and never did;{" "}
            <Link href="/kelly-hancock-bitcoin">Kelly Hancock</Link>, the
            comptroller who bought the state its first Bitcoin;{" "}
            <Link href="/don-huffines-bitcoin">Don Huffines</Link>, the
            comptroller who holds it now;{" "}
            <Link href="/ted-cruz-bitcoin">Ted Cruz</Link>, the U.S. senator
            who led the 2021 floor fight and wrote the CBDC ban into law; and{" "}
            <Link href="/jimmy-song-bitcoin">Jimmy Song</Link>, the Austin
            developer who taught a generation of engineers to build the
            protocol from scratch, and{" "}
            <Link href="/parker-lewis-bitcoin">Parker Lewis</Link>, the
            Austin essayist who wrote why it is money. Beneath all of them is the merchant layer
            that took the coin before the state had a position on it –{" "}
            <Link href="/early-bitcoin-merchants-texas">
              the grassroots era of 2013–2015
            </Link>
            , from a bookstore with two Bitcoin customers to eleven mapped
            Austin merchants, opened in depth by{" "}
            <Link href="/central-texas-gun-works-bitcoin">
              Central Texas Gun Works
            </Link>
            , the South Austin gun store that went live on Bitcoin in January
            2014, ten weeks before Supervisory Memorandum 1037. And beside
            the people are the offices. The one that holds the asset:{" "}
            <Link href="/texas-comptroller-bitcoin">the Texas Comptroller</Link>
            , custodian of the reserve, chair of its committee, and author
            of the report due December 31; the one office that has never
            taken a position:{" "}
            <Link href="/texas-attorney-general-bitcoin">
              the Texas Attorney General
            </Link>
            , which sued Washington over the asset once and has never
            construed it or sued anyone for stealing it – and, next door,{" "}
            <Link href="/texas-state-securities-board-bitcoin">
              the State Securities Board
            </Link>
            , which in December 2017 became the first state regulator in
            the country to act against a crypto scheme and has entered more
            than seventy orders since; and above the grid itself,{" "}
            <Link href="/texas-public-utility-commission-bitcoin">
              the Public Utility Commission
            </Link>
            , which wrote the mining registry, sued to keep it secret, and
            is now writing the rules for a load five times the grid&apos;s
            record peak; and beneath the whole record,{" "}
            <Link href="/texas-department-of-banking-bitcoin">
              the Department of Banking
            </Link>
            , which wrote the 2014 memo that said Bitcoin was not money and
            has never changed that line; and running the grid itself,{" "}
            <Link href="/ercot-bitcoin">ERCOT</Link>, the operator that
            counts the mines as a resource it can switch off. And the
            company that switched off most profitably, then became a
            landlord:{" "}
            <Link href="/riot-platforms-bitcoin">Riot Platforms</Link>; and
            the one whose neighbors sued:{" "}
            <Link href="/mara-holdings-bitcoin">MARA Holdings</Link>; the
            one that went bankrupt in Houston and came back as a landlord
            in Denton:{" "}
            <Link href="/core-scientific-bitcoin">Core Scientific</Link>;
            the one that leased itself to Amazon and dropped the word
            Mining: <Link href="/cipher-mining-bitcoin">Cipher</Link>; the
            quiet one next door at Rockdale:{" "}
            <Link href="/bitdeer-bitcoin">Bitdeer</Link>; the one that
            patented the switch and then rented its land to Stargate:{" "}
            <Link href="/lancium-bitcoin">Lancium</Link>. And the trade
            association that carried most of the statutes above:{" "}
            <Link href="/texas-blockchain-council">the Texas Blockchain Council</Link>,
            renamed in August 2026.
          </p>

          <h2>The frontier: programmable money on the hardest base</h2>
          <p>
            The next chapter is already being drafted, and it resolves the
            apparent tension between Bitcoin&apos;s austere base layer and the
            world of stablecoins and smart contracts. The frontier isn&apos;t a
            rival chain — it&apos;s a set of layers that{" "}
            <strong>settle back to Bitcoin</strong>: payment rails like Lightning,
            and asset protocols like Taproot Assets that can issue dollar
            stablecoins on top of Bitcoin&apos;s settlement guarantees. The
            programmability arrives without abandoning the base.
          </p>
          <blockquote>
            Texas is the one place where Bitcoin&apos;s two frontiers — the
            physical and the financial — are both happening in the real world at
            once.
          </blockquote>
          <p>
            That is the throughline. The base layer is the soul: trustless,
            self-custodial, anchored in Texas through the energy and the
            machines. The programmable layer is the frontier: stablecoins and
            smart contracts pulled onto the hardest money, with the state&apos;s
            own reserve and money law as the legal scaffolding. And Texas is the
            ground truth that keeps the whole story specific — not an argument
            about &ldquo;crypto&rdquo; in the abstract, but a place where the
            ledger meets the grid, and the law meets the future.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}

          <h2 id="sources">Sources</h2>
          <p className="text-sm text-muted">
            Every datable claim above is sourced below. This is a research and
            reference article, not financial or legal advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {sources.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-24">
                <span className="text-muted-2">[{i + 1}]</span>{" "}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-soft underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </GlossaryProse>
      </article>
      <ReadingRail wing="History & places" />
      </div>
    </>
  );
}
