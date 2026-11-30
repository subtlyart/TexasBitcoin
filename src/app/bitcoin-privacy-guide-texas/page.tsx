import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { ogImages } from "@/lib/og";
import { BitcoinPrivacySchematic } from "@/components/bitcoin-privacy-schematic";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/bitcoin-privacy-guide-texas`;

export const metadata: Metadata = {
  title: "Bitcoin Privacy in Practice: A 2026 Field Manual for Node Runners",
  description:
    "For Bitcoiners who already run a node: Tor-only transport, a private Electrum server, coin control, CoinJoin after Samourai, PayJoin, Silent Payments (BIP 352), non-custodial swaps to XMR and shielded ZEC, Texas Memo 1037, and the operational mistakes that undo all of it. Status as of November 30, 2026.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages("Bitcoin Privacy in Practice: A Field Manual for Node Runners", {
      kicker: "The base layer",
      variant: "editorial",
    }),
    type: "article",
    title: "Bitcoin Privacy in Practice: A Field Manual for Node Runners",
    description:
      "Running a node is not privacy by itself. The 2026 threat model, the tools that still work after Samourai, and the mistakes that undo them.",
    url: pageUrl,
  },
};

const LAST_VERIFIED = "November 30, 2026";

const sources = [
  { id: 1, label: "U.S. Attorney's Office, S.D.N.Y. — Founders of Samourai Wallet cryptocurrency mixing service sentenced to five and four years in prison (November 2025)", url: "https://www.justice.gov/usao-sdny/pr/founders-samourai-wallet-cryptocurrency-mixing-service-sentenced-five-and-four-years" },
  { id: 2, label: "Decrypt — Trump says he will 'look at' a pardon for Samourai developer Keonne Rodriguez (December 2025)", url: "https://decrypt.co/352452/trump-will-look-at-pardon-samourai-bitcoin-app-dev" },
  { id: 3, label: "Cointelegraph — Samourai Wallet co-founder writes from prison as pardon calls grow", url: "https://cointelegraph.com/news/samourai-wallet-cofounder-prison-letter-pardon-petition" },
  { id: 4, label: "Proceedings on Privacy Enhancing Technologies 2026 — CoinJoin ecosystem insights for Wasabi 1.x, Wasabi 2.x and Whirlpool coordinator-based mixers (Kruw ~99% of Wasabi 2.x mixed inputs)", url: "https://petsymposium.org/popets/2026/popets-2026-0061.php" },
  { id: 5, label: "GitHub — JoinMarket-Org/joinmarket-clientserver: archived November 4, 2026; README 'DO NOT USE THIS CODE' and BIP 78 PayJoin-sending warning; v0.9.12 final release", url: "https://github.com/JoinMarket-Org/joinmarket-clientserver" },
  { id: 6, label: "Bitcoin Optech — Silent payments (BIP 352) topic page", url: "https://bitcoinops.org/en/topics/silent-payments/" },
  { id: 7, label: "D-Central — Silent Payments (BIP 352) wallet support: Sparrow receive in v2.5.0 (May 2026)", url: "https://d-central.tech/silent-payments-wallet-support/" },
  { id: 8, label: "Spark — Silent Payments in 2026: which wallets support BIP 352 (Bitcoin Core wallet support not shipped)", url: "https://www.spark.money/research/bitcoin-silent-payment-adoption-wallet-support-2026" },
  { id: 9, label: "KuCoin News — RetoSwap users lose $2.7M following Haveno protocol exploits (May 20 and June 17, 2026)", url: "https://www.kucoin.com/news/flash/retoswap-users-lose-2-7m-after-haveno-hack" },
  { id: 10, label: "MoneroHub — DawnSwap vs. RetoSwap review 2026: RetoSwap resumed trading after protocol fixes", url: "https://www.monerohub.io/blog/dawnswap-haveno-review-2026-new-haveno-network-compared-to-retoswap/" },
  { id: 11, label: "Bisq2 v2.1.15 release notes — Tor sandbox; v2.1.14+ required to trade from November 25, 2026", url: "https://newreleases.io/project/github/bisq-network/bisq2/release/v2.1.15" },
  { id: 12, label: "Texas Department of Banking — Recent Policy and Guidance Actions (Supervisory Memorandum 1037, rev. January 28, 2025)", url: "https://www.dob.texas.gov/laws-regulations/recent-policy-and-guidance-actions" },
  { id: 13, label: "Zodl support — Swapping into ZEC (NEAR Intents)", url: "https://support.zodl.com/article/26-swapping-into-zec" },
  { id: 14, label: "Zcash Community Forum — Ironwood is here: updated wallets and libraries (Zallet Ironwood-ready from beta.1; Ywallet will not add Ironwood, Zkool succeeds it)", url: "https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557" },
  { id: 15, label: "ZecHub — Zcash Arborist Call, November 12, 2026 (Zallet Beta 4 with NU7 support)", url: "https://zechub.substack.com/p/zcash-arborist-call-november-12-2026" },
  { id: 16, label: "Ledger — Native shielded Zcash support in Ledger Wallet (Ironwood pool)", url: "https://www.ledger.com/blog-native-shielded-zcash-support" },
];

const faqs = [
  {
    q: "Is running my own Bitcoin node enough for privacy?",
    a: "No. A node stops your wallet from leaking addresses to third-party servers, but it does nothing about the links already on-chain. Form 1099-DA broker reporting began with 2025 transactions, so every KYC withdrawal address is now tied to your identity in an IRS record. Privacy in 2026 means breaking the link between that KYC history and how you spend today.",
  },
  {
    q: "Is CoinJoin still available after the Samourai prosecution?",
    a: "Yes. Whirlpool is gone and Samourai's founders were sentenced to five and four years in November 2025, but Wasabi 2.x clients mix through independent WabiSabi coordinators. A 2026 PETS study found Wasabi mixing above pre-shutdown levels, with the Kruw coordinator handling about 99% of mixed inputs.",
  },
  {
    q: "Should I still use JoinMarket?",
    a: "Not the reference client. The joinmarket-clientserver repository was archived on November 4, 2026, and its README says 'DO NOT USE THIS CODE' because known vulnerabilities will not be patched, including a BIP 78 PayJoin-sending bug in v0.7.0 through v0.9.12 that can lose the whole payment. Move to WabiSabi or audit a maintained successor first.",
  },
  {
    q: "What are Bitcoin Silent Payments?",
    a: "Silent Payments (BIP 352) let you publish one static sp1 address while every payment lands in a fresh, unlinkable taproot output, with no notification transaction. Sparrow sends since v2.3.0 and receives since v2.5.0 (May 2026); Cake Wallet supports both; Bitcoin Core's wallet has not shipped support. They protect only the receiving side.",
  },
  {
    q: "Is peer-to-peer Bitcoin trading money transmission in Texas?",
    a: "Texas Department of Banking Supervisory Memorandum 1037 (revised January 28, 2025) says non-stablecoin virtual currency is not money under the Money Services Modernization Act, so receiving it for transmission alone is not money transmission. Handling a counterparty's dollars or stablecoins differs, and federal FinCEN rules apply to anyone exchanging crypto as a business regardless.",
  },
  {
    q: "Do privacy tools change what I owe in taxes?",
    a: "No. Every disposal, including BTC-to-XMR or BTC-to-ZEC swaps and Lightning payments, is a federal taxable event, and Texas has no state income tax to add. Keep BIP 329 label exports, wallet CSVs, Zcash viewing keys, and Monero transaction keys, and bring organized records to a crypto-literate CPA.",
  },
];

function C({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#r${n}`} aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre className="my-5 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-relaxed text-foreground">
      <code>{children}</code>
    </pre>
  );
}

const bitcoinConf = `proxy=127.0.0.1:9050
onlynet=onion
listen=1
listenonion=1
torcontrol=127.0.0.1:9051
bind=127.0.0.1
dnsseed=0
dns=0`;

const monerod = `monerod --prune-blockchain \\
  --rpc-bind-ip 127.0.0.1 --restricted-rpc \\
  --zmq-pub tcp://127.0.0.1:18083 \\
  --tx-proxy tor,127.0.0.1:9050,16 \\
  --anonymous-inbound <your-onion>.onion:18084,127.0.0.1:18084`;

const tiers = [
  {
    row: "Node setup",
    t1: "Own Bitcoin Core/Knots node; own Electrum server (Fulcrum/electrs)",
    t2: "Tor-only node (onlynet=onion), own onion services; self-hosted Frigate for Silent Payments",
    t3: "Dedicated hardware; Tor-only bitcoind, monerod and zebrad; no clearnet egress",
  },
  {
    row: "Wallet & transport",
    t1: "Sparrow on private server only; BIP 329 labels; coin control on every spend",
    t2: "Separate KYC and non-KYC wallets; hardware signing; dust frozen",
    t3: "Air-gapped signing; separate OS/user per identity; Tails or Whonix for swap clients",
  },
  {
    row: "On-chain / L2 spend",
    t1: "No address reuse; Silent Payments for public payment addresses",
    t2: "WabiSabi on all non-KYC coins; PayJoin (Sparrow, BIP 77) with regular counterparties; channels funded from mixed coins",
    t3: "Multiple WabiSabi rounds across coordinators; audited JoinMarket successor as maker (never the archived client); e-cash for small spends; blinded-path receives",
  },
  {
    row: "Cross-chain / P2P",
    t1: "None",
    t2: "Bisq2 (v2.1.14+) / RoboSats for non-KYC acquisition",
    t3: "BTC→XMR atomic swaps from post-mix UTXOs; shielded ZEC (Ironwood) via intents with delayed, varied re-entry",
  },
  {
    row: "Trade-offs",
    t1: "Low effort; does not break existing KYC links",
    t2: "Real time and fees; discipline about never merging wallets",
    t3: "High complexity; thin liquidity; highest user-error risk; meticulous tax records",
  },
];

function TierTable() {
  return (
    <figure className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
      <figcaption className="border-b border-border px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Three-tier privacy architecture
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Aim for Tier 2. Tier 3 only helps if it is executed flawlessly.
        </p>
      </figcaption>
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-2">
            <th className="px-5 py-3 font-semibold"> </th>
            <th className="px-5 py-3 font-semibold">Tier 1: Basic hygiene</th>
            <th className="px-5 py-3 font-semibold">Tier 2: Serious sovereign</th>
            <th className="px-5 py-3 font-semibold">Tier 3: Maximal adversarial</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((r) => (
            <tr key={r.row} className="border-b border-border last:border-0">
              <th className="px-5 py-3 align-top font-semibold text-foreground">{r.row}</th>
              <td className="px-5 py-3 align-top text-muted">{r.t1}</td>
              <td className="px-5 py-3 align-top text-muted">{r.t2}</td>
              <td className="px-5 py-3 align-top text-muted">{r.t3}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export default function BitcoinPrivacyGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline: "Bitcoin Privacy in Practice: A 2026 Field Manual for Node Runners",
    description:
      "A field manual for experienced Bitcoiners: transport hardening, CoinJoin after Samourai, PayJoin, Silent Payments, non-custodial swaps, Texas Memo 1037, and operational failure modes.",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    about: [
      { "@type": "Thing", name: "Bitcoin privacy" },
      { "@type": "Thing", name: "CoinJoin" },
      { "@type": "Thing", name: "Silent Payments" },
      { "@type": "Thing", name: "Atomic swap" },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
      { "@type": "ListItem", position: 2, name: "Bitcoin Privacy Guide", item: pageUrl },
    ],
  };

  return (
    <>
      {[articleJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}

      <article className="mx-auto max-w-4xl px-5 py-16">
        <nav className="text-xs text-muted-2">
          <Link href="/" className="hover:text-accent-soft">
            Home
          </Link>{" "}
          / Bitcoin privacy guide
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Field manual · The base layer
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Bitcoin privacy in practice: a field manual for node runners
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            You already{" "}
            <Link href="/run-a-bitcoin-node-texas" className="underline decoration-accent/40 underline-offset-2">
              run a node
            </Link>{" "}
            and hold your keys. That is the floor, not the finish. How privacy
            actually leaks in 2026, the tools that still work after Samourai,
            and the operational mistakes that undo all of it.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published {LAST_VERIFIED} · Updated {LAST_VERIFIED}
          </p>
        </header>

        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Bitcoin privacy in 2026 means breaking the link between a KYC&apos;d
            exchange history and present-day spending, then never rebuilding it.
            A self-hosted node over Tor and a private Electrum server stop new
            leaks. WabiSabi CoinJoin, PayJoin and Silent Payments (BIP 352) break
            on-chain links. Non-custodial swaps to Monero or shielded Zcash add a
            second chain. Most failures are operational, not cryptographic.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Samourai Wallet co-founders Keonne Rodriguez and William Lonergan
              Hill were sentenced in November 2025 to five and four years; as of
              November 30, 2026, no pardon has been granted.<C n={1} /><C n={3} />
            </li>
            <li>
              The Kruw coordinator handled about 99% of Wasabi 2.x mixed inputs,
              per a 2026 Proceedings on Privacy Enhancing Technologies study.<C n={4} />
            </li>
            <li>
              The joinmarket-clientserver repository was archived on November 4,
              2026, with a README warning &ldquo;DO NOT USE THIS CODE.&rdquo;<C n={5} />
            </li>
            <li>
              Sparrow Wallet added Silent Payments receiving in v2.5.0 in May
              2026; Bitcoin Core&apos;s wallet has not shipped support.<C n={7} /><C n={8} />
            </li>
            <li>
              The Haveno protocol used by RetoSwap was exploited on May 20 and
              June 17, 2026, for about 7,000 XMR.<C n={9} />
            </li>
            <li>
              Texas Supervisory Memorandum 1037 (rev. January 28, 2025) treats
              non-stablecoin virtual currency as outside state money
              transmission.<C n={12} />
            </li>
          </ul>
        </div>

        <BitcoinPrivacySchematic date={LAST_VERIFIED} />

        <GlossaryProse className="prose-tx mt-12">
          <h2>Why isn&apos;t running your own node enough anymore?</h2>
          <p>
            Because the links that matter already exist. Form 1099-DA broker
            reporting began with 2025 transactions — gross proceeds first, then
            cost basis for assets acquired from 2026 — so every KYC on-ramp and
            off-ramp now sends the IRS a record tying your identity to withdrawal
            addresses, amounts and timestamps. Those addresses are where your
            on-chain history begins. A withdrawal from 2017 can be re-clustered
            today with better heuristics than existed then: common-input
            ownership, change detection, round amounts, script-type and wallet
            fingerprints. Meanwhile ETFs, corporate treasuries and state holdings
            such as the{" "}
            <Link href="/texas-strategic-bitcoin-reserve">Texas Strategic Bitcoin Reserve</Link>{" "}
            concentrate coins into labeled custodial clusters, shrinking the pool
            of unlabeled self-custodied UTXOs yours can hide among. The goal is to
            break the link between your KYC&apos;d history and how you spend
            today, then never rebuild it.
          </p>

          <h2>How should the node and wallet be configured?</h2>
          <p>
            Tor-only, talking only to your own server. Core versus Knots is a
            mempool-policy choice — Core 30 raised the default{" "}
            <code>datacarriersize</code> and full-RBF has been default since v28,
            while Knots keeps stricter relay — and barely touches privacy. What
            matters is that your wallet queries only your node and your node never
            broadcasts from your IP:
          </p>
          <Code>{bitcoinConf}</Code>
          <p>
            In <code>torrc</code>, enable <code>ControlPort 9051</code> with{" "}
            <code>CookieAuthentication 1</code> and add the bitcoind user to the
            Tor group. <code>onlynet=onion</code> closes clearnet leaks at the cost
            of fewer peers; adding <code>onlynet=ipv4</code> for eclipse
            resistance exposes your IP when you broadcast your own transactions.
          </p>
          <p>
            Run <strong>Fulcrum</strong> or <strong>electrs</strong> and point
            Sparrow at it over localhost or your onion (Preferences → Server →
            Private Electrum). Never use public-server mode with real wallets: a
            public Electrum server learns every address you hold. One exception to
            note: Sparrow&apos;s Silent Payments receive flow uses a{" "}
            <strong>Frigate</strong> scanning server, which learns your scan key —
            self-host it or accept that it can see incoming payments.
          </p>
          <ul>
            <li>Label every UTXO on receipt; export BIP 329 JSONL and back it up with your descriptors.</li>
            <li>Keep KYC-sourced and non-KYC coins in separate wallets, not just separate labels.</li>
            <li>Freeze dust and anything you won&apos;t spend; unsolicited dust is a linking attack.</li>
            <li>Never let automatic coin selection choose inputs.</li>
          </ul>

          <h2>Does CoinJoin still work after Samourai?</h2>
          <p>
            CoinJoin remains available through WabiSabi. Samourai co-founders Keonne Rodriguez and William Lonergan Hill
            pleaded guilty to conspiring to operate an unlicensed money
            transmitting business and were sentenced in November 2025 to five and
            four years.<C n={1} /> President Trump said in December 2025 he would
            &ldquo;look at&rdquo; a pardon; none has been granted, and Rodriguez
            remains in custody.<C n={2} /><C n={3} /> Whirlpool is gone. (The{" "}
            <Link href="/texas-bitcoin-case-tracker">Texas case tracker</Link>{" "}
            follows the same unlicensed-transmission statute in Texas
            prosecutions.)
          </p>
          <p>
            Since zkSNACKs shut its coordinator in June 2024, Wasabi 2.x clients
            use independent coordinators, and mixing volume now exceeds
            pre-shutdown levels — with <strong>Kruw</strong> handling about 99% of
            mixed inputs.<C n={4} /> That means large anonymity sets and one point
            of coercion, logging or shutdown. WabiSabi stops the coordinator
            linking inputs to outputs; it does not hide your IP, so connect over
            Tor (Wasabi&apos;s default).
          </p>
          <p>
            <strong>JoinMarket&apos;s reference client is dead.</strong> The
            joinmarket-clientserver repository was archived on November 4, 2026,
            after its &ldquo;final release,&rdquo; v0.9.12. Its README opens:
            &ldquo;DO NOT USE THIS CODE; there are both major and minor
            vulnerabilities that have not and will not be patched,&rdquo; and
            warns that v0.7.0 through v0.9.12 carry a BIP 78 PayJoin{" "}
            <strong>sending</strong> bug that can lose the entire payment.<C n={5} />{" "}
            The release notes point to joinmarket-ng as an alternative while
            stating it is not a recommendation. If you run JoinMarket through
            JoininBox or Jam, you are running unpatched code: migrate to WabiSabi,
            or audit a maintained successor first.
          </p>

          <h2>What do PayJoin and Silent Payments add?</h2>
          <p>
            PayJoin breaks the common-input-ownership heuristic: the receiver adds
            an input, hiding the true amount inside what looks like an ordinary
            spend, with no coordinator and no fee. BIP 78 needed the receiver to
            run an endpoint; BIP 77 (PayJoin v2) works asynchronously through a
            directory and OHTTP relays. Send PayJoins from Sparrow — never from
            the archived JoinMarket client.
          </p>
          <p>
            Silent Payments (BIP 352) let you publish a static{" "}
            <code>sp1…</code> address while each sender derives a fresh taproot
            output from their input keys and your scan key — nothing on-chain
            links it to your address, and there is no notification
            transaction.<C n={6} /> The cost moves to the receiver, who scans every
            eligible taproot transaction. Sparrow sends since v2.3.0 and receives
            since v2.5.0 (May 2026); Cake Wallet does both; BitBox02 was the first
            hardware wallet to send; Bitcoin Core has the libsecp256k1 module but
            no shipped wallet support.<C n={7} /><C n={8} /> Silent Payments protect
            only the receiving side.
          </p>
          <p>
            On{" "}
            <Link href="/bitcoin-frontier-stack-texas">Lightning</Link>,
            unannounced channels stay out of gossip but your peer and route hints
            still identify you; blinded paths (BOLT 12) and trampoline routing hide
            the receiver at the cost of trusting the introduction point. Fund
            channels with mixed coins. Cashu and Fedimint give near-perfect payer
            privacy through blind signatures but are custodial — keep only
            spending money there.
          </p>

          <h2>How do you swap to Monero or shielded Zcash without a custodian?</h2>
          <p>
            <strong>BTC→XMR:</strong> eigenwallet (formerly UnstoppableSwap, on
            the COMIT protocol) splits the Monero spend key between parties and
            uses adaptor signatures in a timelocked Bitcoin script, so claiming the
            BTC necessarily reveals the key share the buyer needs; refund and
            punish paths cover a walk-away. Run your own monerod and bitcoind (or
            at least route over Tor), fund from a post-mix UTXO, check the
            maker&apos;s limits, and keep the client open until the XMR is swept.
            Liquidity is thin, the lock script is recognizable, and the maker sees
            your BTC address.
          </p>
          <p>
            <strong>BTC→shielded ZEC:</strong> NEAR Intents, built into the Zodl
            wallet, is the main route; Maya and THORChain-style routers also list
            ZEC.<C n={13} /> The BTC deposit is public and solvers see both ends.
            Make sure ZEC lands in a shielded <strong>Ironwood</strong> address,
            let it sit, and do not unshield the same amount soon after. For how
            Zcash shielded pools and Monero ring signatures work, and how they
            relate to the Texas Stock Exchange ETF filing, see{" "}
            <Link href="/zcash-privacy-coins-texas">Zcash, Monero and Texas</Link>.
          </p>

          <h2>Which P2P venues are safe to use, and what does Texas law say?</h2>
          <ul>
            <li>
              <strong>Bisq2</strong> — Tor, reputation-backed small trades.
              v2.1.15 sandboxes the Tor process, and nodes had to be on v2.1.14+
              by November 25, 2026 to keep trading.<C n={11} />
            </li>
            <li>
              <strong>RoboSats</strong> — Lightning hold-invoice escrow, a fresh
              identity per order, Tor-only, federated coordinators. Check whose
              bond and fees you accept.
            </li>
            <li>
              <strong>Haveno / RetoSwap</strong> — exploited May 20 and June 17,
              2026 for about 7,000 XMR; trading resumed in late June and v1.12.0
              shipped October 29, 2026.<C n={9} /><C n={10} /> Run only the latest
              signed release, size trades small against the deposit, and never
              park XMR in the Haveno wallet.
            </li>
          </ul>
          <p>
            Texas&apos;s{" "}
            <Link href="/texas-department-of-banking-bitcoin">Department of Banking</Link>{" "}
            Supervisory Memorandum 1037 (rev. January 28, 2025) says non-stablecoin
            virtual currency is not &ldquo;money or monetary value&rdquo; under the
            Money Services Modernization Act; receiving it for transmission, alone,
            is not money transmission.<C n={12} /> An individual occasionally
            selling their own bitcoin is outside that net. Holding a
            counterparty&apos;s dollars, running a standing exchange business, or
            moving stablecoins the memo treats as money is not. Federal FinCEN
            rules apply regardless — the exposure Samourai&apos;s founders pleaded
            to. More in{" "}
            <Link href="/what-texas-law-says-about-bitcoin">what Texas law says about Bitcoin</Link>.
          </p>

          <h2>How do you run Monero and Zcash infrastructure yourself?</h2>
          <p>
            Run <code>monerod</code> beside Bitcoin Core: the full chain is over
            200 GB, pruning cuts it to about a third while fully validating, and
            4 GB+ RAM on NVMe is comfortable.
          </p>
          <Code>{monerod}</Code>
          <p>
            <code>--tx-proxy</code> broadcasts your own transactions over Tor on
            top of Dandelion++. Point Feather or Cake Wallet at your onion RPC;
            remote nodes see your IP.
          </p>
          <p>
            For Zcash, <code>zcashd</code> is deprecating in favor of the Zcash
            Foundation&apos;s <strong>Zebra</strong>, with <strong>Zallet</strong>{" "}
            and <strong>Zaino</strong> replacing the wallet and lightwalletd.
            Zallet has been Ironwood-ready since v0.1.0-beta.1 (July 12, 2026), and
            the November 12, 2026 Arborist call reported <strong>Beta 4</strong>{" "}
            with NU7 support and legacy <code>wallet.dat</code> recovery
            fixes.<C n={14} /><C n={15} /> It is still beta: test small and keep the
            old <code>wallet.dat</code> backed up offline.{" "}
            <strong>Ywallet will not get Ironwood support</strong>; its developer
            moved to <strong>Zkool</strong>, so move shielded funds out.<C n={14} />{" "}
            Ledger supports native shielded ZEC on Ironwood (Nano S Plus, Stax,
            Flex); Trezor is transparent-only.<C n={16} />
          </p>

          <h2>Where does Bitcoin privacy break in practice?</h2>
          <ul>
            <li><strong>Merging post-mix coins with KYC change</strong> — one transaction links them forever.</li>
            <li><strong>Same amount, close in time</strong> — 0.5 BTC to XMR and back twenty minutes later is matched without cryptanalysis. Vary amounts, split, wait days.</li>
            <li><strong>Swap-service logs</strong> — instant exchanges and some front ends store IP, deposit and destination together. Use Tor and protocols that never learn your destination.</li>
            <li><strong>Immediate unshielding</strong> — shield-then-unshield the same amount in minutes nullifies the pool.</li>
            <li><strong>Wallet fingerprints</strong> — odd fee rates, mixed script types, version quirks. Use wallets with common patterns.</li>
          </ul>

          <h2>What records should you keep for taxes?</h2>
          <p>
            Privacy changes who can see; it does not change what you owe. Every
            disposal — swaps to XMR or ZEC, Lightning payments — is a federal
            taxable event, and Texas has no state income tax to add. Under 1099-DA
            a broker reports only what it knows; basis for coins that moved
            privately is your job. Archive BIP 329 label exports and Sparrow
            transaction CSVs per wallet each year with descriptors; the Zcash{" "}
            <strong>viewing key</strong> for each shielded account; the Monero{" "}
            <strong>view key</strong> plus each outgoing payment&apos;s{" "}
            <strong>tx private key</strong> (<code>get_tx_key</code>); and every
            swap&apos;s timestamp, amounts on both sides and USD value at
            execution. Bring them, organized, to a Texas CPA who reads wallet CSVs.
            See also{" "}
            <Link href="/bitcoin-estate-planning-texas">Bitcoin estate planning in Texas</Link>.
          </p>

          <h2>The honest counterweight</h2>
          <p>
            Most of this is overkill for most holders, and done badly it is worse
            than nothing. Tier 3 only helps if executed flawlessly — one merged
            UTXO or one same-day round trip undoes it. The tools are fragile: the
            leading JoinMarket client was abandoned with known bugs, Wasabi mixing
            rides on effectively one coordinator, and the main Monero P2P protocol
            lost about $2.7 million to two exploits in a month. Privacy coins carry
            their own risk, as Zcash&apos;s 2026 Orchard flaw showed. And none of
            it changes tax liability. The defensible core is Tier 2: own node,
            Tor, private server, separated wallets, WabiSabi, PayJoin.
          </p>
        </GlossaryProse>

        <TierTable />

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-8">
          <h2 className="font-display text-xl font-semibold">Sources</h2>
          <p className="mt-2 text-sm text-muted">
            Court records, project repositories and protocol documentation first,
            then trade reporting for fast-moving tool status. Software status is
            as of {LAST_VERIFIED}; check each project&apos;s current release notes
            before relying on it. This is a research and reference article, not
            legal, tax or financial advice.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-muted">
            {sources.map((s) => (
              <li key={s.id} id={`r${s.id}`} className="flex scroll-mt-24 gap-2">
                <span className="shrink-0 text-muted-2">[{s.id}]</span>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words underline decoration-accent/40 underline-offset-2 hover:text-accent-soft"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </>
  );
}
