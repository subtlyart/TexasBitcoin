import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { ogImages } from "@/lib/og";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/zcash-privacy-coins-texas`;

export const metadata: Metadata = {
  title: "Zcash, Monero and Texas: Privacy Coins Come to a Dallas Exchange",
  description:
    "Bitwise filed to list a spot Zcash ETF on the Texas Stock Exchange in Dallas on November 17, 2026 — seven years after a Texas bill that critics said would have banned privacy coins. What Zcash and Monero are, how their privacy works and fails, the 2026 Orchard flaw, and why Texas Bitcoiners should understand them.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages("Privacy Comes to Wall Street, and Maybe to Dallas", {
      kicker: "The money law",
    }),
    type: "article",
    title: "Privacy Comes to Wall Street, and Maybe to Dallas: Zcash, Monero and Texas",
    description:
      "A Zcash ETF filed for the Texas Stock Exchange, a 2019 Texas bill that proposed identity checks for digital currency payments, and what Texas Bitcoiners should know about ZEC and XMR.",
    url: pageUrl,
  },
};

const LAST_VERIFIED = "November 30, 2026";

const sources = [
  { id: 1, label: "SEC EDGAR — Bitwise Zcash ETF, Form S-1 (filed November 17, 2026): TXSE listing under ticker 'ZEC', Coinbase Custody, 'does not engage in shielded transactions', fee '0.__%', Orchard/Ironwood risk factor", url: "https://www.sec.gov/Archives/edgar/data/0002152975/000119312526465692/ck0002152975-20261117.htm" },
  { id: 2, label: "Cointelegraph — Bitwise Zcash ETF targets Texas Stock Exchange listing (October 16 draft named NYSE Arca)", url: "https://cointelegraph.com/news/bitwise-zcash-etf-texas-stock-exchange-listing" },
  { id: 3, label: "Texas Legislature Online — HB 4371, 86th Legislature (2019), introduced text", url: "https://capitol.texas.gov/tlodocs/86R/billtext/html/HB04371I.htm" },
  { id: 4, label: "Legislative Reference Library of Texas — HB 4371 (86R), bill history and committee record", url: "https://www.lrl.texas.gov/legis/billsearch/billdetails.cfm?billFileID=298822" },
  { id: 5, label: "Coin Center — Texas cryptocurrency bill threatens financial privacy (2019)", url: "https://coincenter.org/texas-cryptocurrency-bill-threatens-financial-privacy/" },
  { id: 6, label: "Texas Legislature Online — SB 21, 89th Legislature, enrolled: reserve assets must average at least $500 billion market capitalization over 24 months", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00021F.htm" },
  { id: 7, label: "The Block — Grayscale debuts Zcash ETF (ZCSH) on NYSE Arca, August 25, 2026", url: "https://theblock.co/news/regulation/2026-08-25-grayscale-debuts-zcash-etf-412654" },
  { id: 8, label: "SEC EDGAR — Winklevoss Zcash ETF, Form S-1 (October 6, 2026): Nasdaq, ticker WINK, 0.25% fee, Gemini custody", url: "https://www.sec.gov/Archives/edgar/data/0002158471/000110465926113940/tm2626975-1_s1.htm" },
  { id: 9, label: "The Block — Zcash Foundation says the SEC has closed its years-long probe (January 2026)", url: "https://www.theblock.co/news/regulation/2026-01-14-zcash-foundation-says-sec-has-closed-book-on-years-long-probe-385629" },
  { id: 10, label: "crypto.news — Zcash wallet Zashi rebrands as Zodl after ECC team split (2026)", url: "https://crypto.news/zcash-wallet-zashi-rebrands-zodl-team-split-2026" },
  { id: 11, label: "Blockworks — Zcash token transparency filing: NU6 split and coinholder-controlled lockbox under ZIP 1016", url: "https://blockworks.com/token-transparency/filing/zcash" },
  { id: 12, label: "The Block — Zcash activates Ironwood upgrade after Orchard vulnerability (July 28, 2026)", url: "https://www.theblock.co/news/ecosystems/2026-07-28-zcash-ironwood-upgrade-launching-new-shielded-pool-after-orchard-vulnerability-409934" },
  { id: 13, label: "ZecStats — Zcash shielded pools, live balances (snapshot November 30, 2026)", url: "https://zecstats.org/shielded" },
  { id: 14, label: "CoinGecko — Zcash (ZEC) price (snapshot November 30, 2026, 19:10 UTC)", url: "https://www.coingecko.com/en/coins/zcash" },
  { id: 15, label: "Cointelegraph — What Dubai's ban on Monero and Zcash signals for regulated crypto (January 2026)", url: "https://cointelegraph.com/features/what-dubai-s-ban-on-monero-and-zcash-signals-for-regulated-crypto" },
  { id: 16, label: "EUR-Lex — Regulation (EU) 2024/1624 (Anti-Money Laundering Regulation), Article 79: anonymity-enhancing coins, applicable from July 10, 2027", url: "https://eur-lex.europa.eu/eli/reg/2024/1624/oj" },
  { id: 17, label: "Texas Department of Banking — Recent Policy and Guidance Actions (Supervisory Memorandum 1037, rev. January 28, 2025)", url: "https://www.dob.texas.gov/laws-regulations/recent-policy-and-guidance-actions" },
];

const faqs = [
  {
    q: "Is there a Zcash ETF on the Texas Stock Exchange?",
    a: "Not yet. Bitwise filed a Form S-1 on November 17, 2026 for a spot Zcash ETF it expects to list on the Texas Stock Exchange in Dallas under the ticker ZEC. The registration is not effective and the fee is blank. Grayscale's Zcash ETF, ZCSH, has traded on NYSE Arca since August 25, 2026.",
  },
  {
    q: "Did Texas ever try to ban privacy coins?",
    a: "A 2019 bill came close in effect. HB 4371, filed by Rep. Phil Stephenson in the 86th Legislature, would have required payment recipients to verify the sender's identity unless the payment used a qualifying verified-identity digital currency. It named no coins, but critics said it would effectively ban Monero, Zcash and Grin. It died in committee after April 25, 2019.",
  },
  {
    q: "Can the Texas Strategic Bitcoin Reserve hold Zcash or Monero?",
    a: "No. Senate Bill 21 limits the reserve to assets with an average market capitalization of at least $500 billion over the most recent 24 months. Only Bitcoin clears that bar. ZEC's market capitalization was roughly $13 billion on November 30, 2026.",
  },
  {
    q: "What is the difference between Zcash and Monero?",
    a: "Zcash makes privacy optional: coins can sit in public transparent addresses or encrypted shielded pools, and viewing keys allow selective disclosure. Monero makes privacy mandatory for every transaction through ring signatures, stealth addresses and RingCT. Optional, auditable privacy is why US ETF issuers accept Zcash and avoid Monero.",
  },
  {
    q: "Was Zcash's 2026 Orchard bug exploited?",
    a: "No one can prove it either way. A flaw found May 29, 2026 could have allowed undetectable counterfeit ZEC in the Orchard pool. It was fixed by June 3, and the July 28 Ironwood upgrade sealed Orchard behind a turnstile. Bitwise's S-1 states there is no definitive cryptographic way to determine whether counterfeits were created.",
  },
  {
    q: "Why should a Texas Bitcoiner care about privacy coins?",
    a: "Because Bitcoin's ledger is public and broker reporting now ties exchange withdrawals to identities. Understanding how Zcash and Monero hide sender, receiver and amount — and where that fails — helps Bitcoin holders judge non-custodial swaps, protect their stack's privacy, and read the regulatory direction Texas and federal law are taking.",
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

const pools = [
  { pool: "Ironwood", status: "Open (current)", zec: "4.28M" },
  { pool: "Orchard", status: "Sealed, migrating out", zec: "319K" },
  { pool: "Sapling", status: "Open", zec: "265K" },
  { pool: "Sprout", status: "Legacy", zec: "12,224" },
  { pool: "Total shielded", status: "28.5% of supply", zec: "4.87M" },
  { pool: "Transparent", status: "Open, public", zec: "12.12M" },
  { pool: "Dev-fund lockbox", status: "Coinholder-controlled", zec: "79,759" },
];

const compare = [
  { row: "Privacy model", z: "Optional: transparent and shielded pools", m: "Mandatory for every transaction" },
  { row: "Core cryptography", z: "zk-SNARKs (Halo 2, no trusted setup since 2022)", m: "Ring signatures, stealth addresses, RingCT" },
  { row: "Auditability", z: "Viewing keys give selective, read-only disclosure", m: "View keys show incoming funds; outgoing proofs limited" },
  { row: "Wall Street access", z: "Grayscale ZCSH live; Bitwise (TXSE) and Winklevoss (Nasdaq) filed", m: "No US ETF; repeated exchange delistings" },
  { row: "Supply schedule", z: "21M cap, four-year halvings", m: "Permanent tail emission of 0.6 XMR per block" },
  { row: "Regulatory trajectory", z: "Barred in Dubai's DIFC (Jan 2026), covered by EU AMLR (Jul 10, 2027); accepted by US ETF issuers in transparent form", m: "Same Dubai and EU bans, no compliant mode to fall back on" },
];

function Table({
  kicker,
  caption,
  head,
  rows,
  minW,
}: {
  kicker: string;
  caption: string;
  head: string[];
  rows: string[][];
  minW: string;
}) {
  return (
    <figure className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
      <figcaption className="border-b border-border px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{kicker}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{caption}</p>
      </figcaption>
      <table className={`w-full ${minW} text-left text-sm`}>
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-2">
            {head.map((h) => (
              <th key={h} className="px-5 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-border last:border-0">
              <th className="px-5 py-3 align-top font-semibold text-foreground">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i} className="px-5 py-3 align-top text-muted">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export default function ZcashPrivacyCoinsTexasPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline: "Privacy Comes to Wall Street, and Maybe to Dallas: Zcash, Monero and Texas",
    description:
      "Bitwise's Zcash ETF filing for the Texas Stock Exchange, Texas's 2019 privacy-coin bill, how Zcash and Monero work, the 2026 Orchard flaw, and why Texas Bitcoiners should understand privacy coins.",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    about: [
      { "@type": "Thing", name: "Zcash" },
      { "@type": "Thing", name: "Monero" },
      { "@type": "Thing", name: "Texas Stock Exchange" },
      { "@type": "Thing", name: "Privacy coin" },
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
      { "@type": "ListItem", position: 2, name: "Zcash, Monero and Texas", item: pageUrl },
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
          / Zcash, Monero and Texas
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Explainer · The money law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Privacy comes to Wall Street, and maybe to Dallas: Zcash, Monero and Texas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            In 2019 a Texas bill would have effectively outlawed privacy coins. In
            2026 a Zcash fund filed to list on the Texas Stock Exchange. What
            Zcash and Monero are, how their privacy works and fails, and why every
            Texan holding Bitcoin should understand them.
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
            Bitwise filed on November 17, 2026 to list a spot Zcash ETF on the
            Texas Stock Exchange in Dallas under the ticker ZEC. Zcash is a
            privacy coin built from Bitcoin&apos;s code whose shielded
            transactions hide sender, receiver and amount; Monero makes that
            privacy mandatory. Regulators accept Zcash&apos;s optional, auditable
            privacy and are shutting Monero out. Texas once moved to ban both.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Bitwise&apos;s November 17, 2026 Form S-1 names the Texas Stock
              Exchange and ticker ZEC, with Coinbase Custody as custodian.<C n={1} />
            </li>
            <li>
              Texas HB 4371 (2019), which critics said would ban privacy coins,
              died in committee after April 25, 2019.<C n={4} />
            </li>
            <li>
              Grayscale&apos;s Zcash ETF (ZCSH) began trading on NYSE Arca on
              August 25, 2026.<C n={7} />
            </li>
            <li>
              A Zcash Orchard flaw found May 29, 2026 could have allowed
              undetectable counterfeiting; the Ironwood upgrade sealed Orchard on
              July 28, 2026.<C n={1} /><C n={12} />
            </li>
            <li>
              4.87 million ZEC — 28.5% of supply — sat in shielded pools on
              November 30, 2026.<C n={13} />
            </li>
            <li>
              Texas SB 21 bars the state reserve from any asset averaging under
              $500 billion in market capitalization over 24 months.<C n={6} />
            </li>
          </ul>
        </div>

        <GlossaryProse className="prose-tx mt-12">
          <h2>What did Bitwise file, and why Dallas?</h2>
          <p>
            Bitwise Asset Management filed a Form S-1 on November 17, 2026 for the
            Bitwise Zcash ETF, whose shares are &ldquo;anticipated to be listed on
            Texas Stock Exchange LLC (&lsquo;TXSE&rsquo;)… under the ticker symbol
            &lsquo;ZEC.&rsquo;&rdquo;<C n={1} /> An October 16 confidential draft had
            named NYSE Arca; the public filing does not explain the
            switch.<C n={2} /> Coinbase Custody Trust Company would hold the coins.
            The filing states that &ldquo;the Trust does not engage in shielded
            transactions in connection with its activities,&rdquo; notes that many
            custodians &ldquo;do not permit deposits or withdrawals to or from
            shielded addresses,&rdquo; and leaves the fee blank at &ldquo;0.__% per
            annum.&rdquo;<C n={1} /> The registration is not yet effective.
          </p>
          <p>
            Bitwise is third in line. Grayscale&apos;s ZCSH has traded on NYSE Arca
            since August 25, 2026 at a 2.5% fee, converted from a trust holding
            more than $260 million.<C n={7} /> Winklevoss Asset Services filed
            October 6 for a Nasdaq fund, ticker WINK, at 0.25% with Gemini as
            custodian.<C n={8} /> For TXSE, which is courting issuers away from New
            York, a crypto ETF would be an early showcase listing.
          </p>

          <h2>Did Texas once try to ban privacy coins?</h2>
          <p>
            In March 2019, Rep. Phil Stephenson filed HB 4371,
            which would have required payment recipients to verify the sender’s
            identity unless the payment used a qualifying verified-identity
            digital currency.<C n={3} /> It named no coins,
            but Coin Center called it a threat to financial privacy and
            potentially unconstitutional, and coverage at the time said it would
            effectively outlaw Monero, Zcash and Grin.<C n={5} /> It was left
            pending in committee on April 25, 2019, and died.<C n={4} /> See the{" "}
            <Link href="/texas-bitcoin-law-timeline#privacy-coins-in-texas-law">
              Texas law timeline
            </Link>{" "}for the legislative record.
            Seven years later, the same state is a candidate venue for a Zcash
            fund.
          </p>

          <h2>Where did Zcash come from?</h2>
          <p>
            From Johns Hopkins and Bitcoin&apos;s own codebase. Cryptographers
            Matthew Green and Ian Miers proposed Zerocoin, an anonymity add-on for
            Bitcoin, in 2013. A 2014 team including Eli Ben-Sasson, Alessandro
            Chiesa, Christina Garman, Eran Tromer and Madars Virza extended it into
            Zerocash, which used zero-knowledge proofs (zk-SNARKs — math that
            proves a statement true without revealing why) to hide sender,
            receiver and amount. Bitcoin never adopted it, so Zooko
            Wilcox-O&apos;Hearn&apos;s company, later the Electric Coin Company,
            launched Zcash as its own chain on October 28, 2016 — keeping
            Bitcoin&apos;s 21 million cap, four-year halvings and transparent
            address format.
          </p>
          <p>
            The milestones that matter: a 2016 &ldquo;trusted setup&rdquo; whose
            secret &ldquo;toxic waste&rdquo; could have enabled counterfeiting had
            all six participants colluded; Sapling (2018), which made shielded
            payments phone-friendly; the Halo 2-based Orchard pool (2022), which
            removed trusted setup entirely; and recurring funding fights, now
            settled into an 8% grants share and a 12% lockbox that ZEC holders
            have controlled under ZIP 1016 since November 24, 2025.<C n={11} /> In
            January 2026 the entire ECC team left to form ZODL and renamed its
            Zashi wallet Zodl,<C n={10} /> and the Zcash Foundation said the SEC had
            closed its inquiry without recommending enforcement.<C n={9} />
          </p>

          <h2>What happened with the Orchard flaw in 2026?</h2>
          <p>
            Bitwise&apos;s own S-1 tells it. On May 29, 2026, a researcher engaged
            by Shielded Labs found a flaw in Orchard&apos;s circuit that &ldquo;could
            have been exploited to create an unlimited amount of counterfeit Zcash
            within the Orchard pool without detection&rdquo; — present since May
            2022.<C n={1} /> Developers disabled Orchard on June 2, deployed a fix
            via emergency upgrade NU6.2 on June 3, and disclosed on June 4; the
            filing says ZEC fell roughly 50% over two days (about 60% in another
            passage) before recovering. On July 28, NU6.3 sealed Orchard and opened
            the Ironwood pool, with a &ldquo;turnstile&rdquo; letting ZEC leave
            Orchard only up to what was verifiably deposited.<C n={12} /> The catch,
            in the S-1&apos;s words: &ldquo;there is no definitive way to determine,
            using cryptographic methods alone, whether any counterfeit Zcash was
            created,&rdquo; and if it was, &ldquo;legitimate holders of Zcash in the
            Orchard pool could be unable to withdraw.&rdquo;<C n={1} /> Privacy that
            hides users also hides counterfeits — the trade-off Bitcoin&apos;s
            public ledger avoids.
          </p>

          <h2>How does Zcash privacy actually work?</h2>
          <p>
            Two address types. Transparent addresses are public, like
            Bitcoin&apos;s. Shielded addresses encrypt sender, receiver, amount and
            memo, and a zero-knowledge proof convinces the network the payment is
            valid without revealing any of it. Modern wallets bundle both into a
            unified address. <strong>Viewing keys</strong> let a holder give an
            auditor, accountant or regulator read-only access to their history —
            privacy by default, disclosure by choice. A shielded user hides among
            other shielded coins, so the size of that crowd is the real privacy
            measure.
          </p>
        </GlossaryProse>

        <Table
          kicker="Zcash pools · November 30, 2026"
          caption="Source: ZecStats. The ETFs sit on the transparent side; Wall Street demand does not grow the shielded crowd."
          head={["Pool", "Status", "ZEC"]}
          rows={pools.map((p) => [p.pool, p.status, p.zec])}
          minW="min-w-[480px]"
        />

        <GlossaryProse className="prose-tx mt-12">
          <h2>How is Monero different?</h2>
          <p>
            Monero, launched in 2014 from the CryptoNote codebase, makes privacy
            mandatory. Ring signatures obscure which output is spent by placing
            it among decoys, stealth addresses give each payment a one-time
            destination, and RingCT hides the amount. Regulators are drawing
            that line: in
            January 2026 Dubai&apos;s financial regulator barred
            anonymity-enhancing tokens from its financial centre,<C n={15} /> and
            the EU&apos;s Regulation (EU) 2024/1624 bars regulated firms from
            anonymity-enhancing coins from July 10, 2027.<C n={16} /> Both rules
            catch Zcash too; its transparent mode and viewing keys give US
            custodians a path Monero lacks.
          </p>
        </GlossaryProse>

        <Table
          kicker="Zcash vs. Monero"
          caption="Optional, auditable privacy versus mandatory privacy."
          head={["", "Zcash (ZEC)", "Monero (XMR)"]}
          rows={compare.map((c) => [c.row, c.z, c.m])}
          minW="min-w-[640px]"
        />

        <GlossaryProse className="prose-tx mt-12">
          <h2>Why should Texans holding Bitcoin understand privacy coins?</h2>
          <p>
            Because Bitcoin&apos;s ledger is public forever, and the paper trail
            around it keeps growing. Every exchange withdrawal now feeds federal
            broker reporting, and analytics firms re-cluster old transactions with
            better tools every year. Privacy coins are the clearest working
            examples of what Bitcoin does not hide — sender, receiver, amount — and
            of what it costs to hide them. A Texan who understands shielded pools
            and ring signatures can judge a non-custodial swap from BTC into XMR
            or shielded ZEC, spot where those swaps leak, and decide which
            Bitcoin-native tools — CoinJoin, PayJoin, Silent Payments — fit their
            threat model. The hands-on version is our{" "}
            <Link href="/bitcoin-privacy-guide-texas">Bitcoin privacy field manual</Link>.
          </p>
          <p>
            It also maps the policy ground. Texas&apos;s{" "}
            <Link href="/texas-strategic-bitcoin-reserve">Strategic Bitcoin Reserve</Link>{" "}
            under SB 21 may buy only assets averaging $500 billion in market
            capitalization over 24 months<C n={6} /> — ZEC was about $13 billion on
            November 30, 2026, at $772.69.<C n={14} /> The Department of
            Banking&apos;s Supervisory Memorandum 1037 treats moving non-stablecoin
            virtual currency, by itself, as outside state money
            transmission.<C n={17} /> (See{" "}
            <Link href="/what-texas-law-says-about-bitcoin">what Texas law says about Bitcoin</Link>.)
            A Zcash fund on a Dallas exchange tests whether that welcome extends to
            privacy. So far the answer is: yes, if privacy stays optional and
            auditable.
          </p>

          <h2>The honest counterweight</h2>
          <p>
            Privacy coins carry risks Bitcoin does not. Zcash&apos;s 2026 flaw
            showed that the same cryptography that hides users can hide
            counterfeits, and no one can prove the Orchard pool is clean. ZEC has
            swung violently — the S-1 cites a maximum annual drawdown of 93.1% —
            and the ETFs hold only transparent coins, adding nothing to anyone&apos;s
            privacy. Monero&apos;s stronger guarantees come with shrinking legal
            access in Dubai, the EU and on regulated exchanges. And no privacy tool
            changes what a Texan owes the IRS. Understanding privacy coins is
            protective knowledge; holding them is a separate, higher-risk decision.
          </p>
        </GlossaryProse>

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
            SEC filings, Texas Legislature Online and EUR-Lex first, then trade
            reporting. Price and pool figures are a {LAST_VERIFIED} snapshot. This
            is a research and reference article, not investment, legal or tax
            advice.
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
