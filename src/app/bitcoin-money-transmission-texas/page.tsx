import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { ogImages } from "@/lib/og";
import { GlossaryProse } from "@/components/glossary-prose";
import {
  mtSources as sources,
  mtRows,
  MT_LAST_VERIFIED as LAST_VERIFIED,
  MT_PUBLISHED_ISO,
} from "@/lib/money-transmission";

const pageUrl = `${site.url}/bitcoin-money-transmission-texas`;
const TITLE = "Do You Need a License for Bitcoin in Texas? Money Transmission, State and Federal";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Compare Texas Bitcoin licensing and federal FinCEN registration for personal wallets, exchanges, merchants and kiosks under Memo 1037 and federal guidance.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages(TITLE),
    type: "article",
    title: TITLE,
    description:
      "Texas and federal law answer the license question differently. The sourced guide, activity by activity.",
    url: pageUrl,
  },
};

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "If Texas doesn't require a license, can I sell Bitcoin for cash as a side business?",
    a: "Not safely. Texas's Memo 1037 says receiving Bitcoin for transmission, alone, is not money transmission, but federal law is separate: FinCEN treats a person who exchanges Bitcoin for cash as a business as a money transmitter that must register, and 18 U.S.C. § 1960 makes failing to register a crime. In 2021 a Richardson man known as 'Doctor Bitcoin' pleaded guilty in federal court to illegally operating a cash-to-cryptocurrency conversion business.",
  },
  {
    q: "Does the 2025 Memo 1037 still list which Bitcoin activities need a license?",
    a: "No. The January 28, 2025 revision replaced the 2019 memo and says the Department of Banking must analyze virtual-currency businesses \"on a case-by-case basis\" and \"does not offer generalized guidance\" beyond stablecoins. It keeps the core rule that non-stablecoin virtual currency is not money under the Act, but a business that handles dollars or stablecoins now gets its answer from the Department, not from a published list.",
  },
  {
    q: "What happens if a platform holds my dollars before I buy Bitcoin?",
    a: "In Texas, that is money transmission. The Department of Banking's May 5, 2025 consent order against River Financial found money transmission in its receipt of customers' dollar deposits that they could later use to buy bitcoin or withdraw, even though River charged no direct fee and earned only through trading fees.",
  },
  {
    q: "Does Texas regulate Bitcoin ATMs?",
    a: "Not under a kiosk-specific law yet. SB 1705, which would have required kiosk registration with the Department of Banking, passed the Senate in May 2025 and died in the House. HB 1276, filed November 23, 2026 for the 2027 session, would add disclosures, receipts, a refund process and a $2,000 daily limit for new customers. Federally, FinCEN treats kiosk operators as money services businesses that must register.",
  },
  {
    q: "Can a developer be prosecuted for writing non-custodial wallet software?",
    a: "The Justice Department said in August 2025 that it will not approve new § 1960(b)(1)(C) charges against third parties when software is truly decentralized, solely automates peer-to-peer transactions, and no third party controls user assets, and that \"merely writing code, without ill-intent, is not a crime.\" That is charging policy, not law, and it came two weeks after a jury convicted Tornado Cash founder Roman Storm of conspiracy to operate an unlicensed money transmitting business.",
  },
  {
    q: "Is FinCEN registration the same as a license?",
    a: "No. FinCEN registration is a federal Bank Secrecy Act requirement for money services businesses, and FinCEN says it is not a license, endorsement or certification. A business that needs a Texas money transmission license must get it from the Department of Banking separately, and a kiosk or platform that presents FinCEN registration as approval is, in FinCEN's words, making a claim that \"may be part of a scam.\"",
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

function ActivityTable() {
  return (
    <figure
      aria-labelledby="activity-table-title"
      className="mt-8 overflow-hidden rounded-xl border border-border bg-surface"
    >
      <figcaption className="border-b border-border px-4 py-4 sm:px-5">
        <p id="activity-table-title" className="font-display text-xl font-semibold text-foreground">
          Do you need a license? Activity by activity
        </p>
        <p className="mt-1 text-sm text-muted">
          Texas licensing and federal registration are separate questions. Each row links its sources.
        </p>
      </figcaption>
      <div className="divide-y divide-border">
        {mtRows.map((r) => (
          <div
            key={r.activity}
            className="grid gap-2 px-4 py-4 sm:px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-4"
          >
            <h3 className="text-sm font-semibold text-foreground">{r.activity}</h3>
            <dl className="grid gap-3 text-sm leading-relaxed text-muted sm:grid-cols-2">
              <div>
                <dt className="font-medium text-accent-soft">Texas license</dt>
                <dd className="mt-1">{r.texas}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Federal (FinCEN)</dt>
                <dd className="mt-1">
                  {r.federal}
                  {r.sourceIds.map((n) => (
                    <C key={n} n={n} />
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </figure>
  );
}

export default function BitcoinMoneyTransmissionTexasPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline: "Do you need a license for Bitcoin in Texas?",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: MT_PUBLISHED_ISO,
    dateModified: "2026-12-12",
    about: [
      { "@type": "Thing", name: "Money transmission" },
      { "@type": "Thing", name: "Texas Department of Banking" },
      { "@type": "Thing", name: "Financial Crimes Enforcement Network" },
    ],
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
      { "@type": "ListItem", position: 2, name: "Bitcoin and Money Transmission in Texas", item: pageUrl },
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
          / Bitcoin and Money Transmission in Texas
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Reference · Texas law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Do you need a license for Bitcoin in Texas?
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The Texas Department of Banking says moving Bitcoin, by itself, is
            not money transmission. FinCEN says a business that exchanges or
            transmits Bitcoin must register with it. The two answers sit side by
            side, and a Texas business has to satisfy both.
          </p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published {LAST_VERIFIED} · Updated December 12, 2026
          </p>
        </header>

        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            Under the Texas Department of Banking&apos;s Supervisory Memorandum
            1037, receiving Bitcoin for transmission, alone, is not money
            transmission, so buying, selling or moving your own Bitcoin needs no
            Texas license. A business that handles customers&apos; dollars or
            stablecoins may need one. Federal law is separate: FinCEN treats
            Bitcoin exchangers, kiosk operators and custodial platforms as money
            transmitters that must register, and 18 U.S.C. § 1960 makes
            operating without registration a crime.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              The Department of Banking&apos;s January 28, 2025 revision of
              Memo 1037 states that non-stablecoin virtual currency &ldquo;is
              not money or monetary value&rdquo; under the Money Services
              Modernization Act.<C n={1} />
            </li>
            <li>
              On May 5, 2025, the Department found River Financial conducted
              money transmission by holding customers&apos; dollar deposits
              before they bought bitcoin.<C n={4} />
            </li>
            <li>
              FinCEN&apos;s May 9, 2019 guidance treats a peer-to-peer
              Bitcoin exchanger as a money transmitter &ldquo;regardless of the
              regularity or formality of such transactions.&rdquo;<C n={7} />
            </li>
            <li>
              18 U.S.C. § 1960 punishes an unlicensed money transmitting
              business with up to five years in prison.<C n={9} />
            </li>
            <li>
              On August 21, 2025, the Justice Department said it will not
              charge § 1960 licensing or registration violations without proof
              the defendant knew the requirement and willfully broke it.
              <C n={10} />
            </li>
          </ul>
        </div>

        <ActivityTable />

        <GlossaryProse className="prose-tx mt-12">
          <h2 id="own-wallet">Where does self-custody cross the FinCEN line?</h2>
          <p>Start with two questions. Whose bitcoin is it, and who decides where it goes? FinCEN’s unhosted wallet example describes a person who owns the value, controls it independently and pays for their own goods or services. That activity alone does not make the user a money transmitter.<C n={7} /></p>
          <p>Now change one fact. A business takes a customer’s money to deliver value to someone else. FinCEN looks at acceptance and transmission, including what the business actually controls. Calling the product a wallet won’t settle the question. The Texas Department of Banking separately examines the assets and activities involved, including any dollar deposits.<C n={7} /><C n={1} /><C n={4} /></p>
          <p>For a shop taking payment on its own invoice, see the <Link href="/accepting-bitcoin-texas">Texas merchant guide</Link>. For a concrete example involving cash, see the <Link href="/texas-bitcoin-case-tracker">case tracker</Link>.</p>
          <h2>What does Texas say about Bitcoin and money transmission?</h2>
          <p>
            Texas says Bitcoin is not money for licensing purposes. Commissioner
            Charles G. Cooper&apos;s January 28, 2025 revision of Supervisory
            Memorandum 1037 applies the Money Services Modernization Act,
            Finance Code Chapter 152, which took effect September 1, 2023.
            <C n={1} /><C n={2} /> Its policy statement is one sentence:
            &ldquo;Because non-stablecoin virtual currency is not money or
            monetary value under the MSMA, receiving it for transmission, alone,
            is not money transmission.&rdquo; Exchanging Bitcoin for dollars is
            not licensed currency exchange either, because the Act defines
            currency as government-issued coin and paper money.<C n={1} /> The
            memo&apos;s limit comes in the next sentence: when a transaction
            includes dollars or a stablecoin, it &ldquo;may be money
            transmission depending on how the sovereign currency or stablecoin
            is handled.&rdquo; Stablecoins pegged to and redeemable for a
            government currency count as money under the Act.<C n={1} /> The
            history of the memo, from its 2014 original to this revision, is on{" "}
            <Link href="/texas-department-of-banking-bitcoin">
              the Department of Banking page
            </Link>
            .
          </p>

          <h2>When does a Bitcoin business need a Texas license?</h2>
          <p>
            When it takes in dollars or stablecoins and promises to deliver them
            later or elsewhere. The Department&apos;s May 5, 2025 consent order
            against River Financial is the clearest example: River was
            conducting money transmission &ldquo;due to its receipt of USD funds
            deposited by customers who then determine whether to use the
            deposited funds at a later time to purchase bitcoin or make a
            withdrawal,&rdquo; even though it charged no direct fee and expected
            to earn only through trading fees.<C n={4} /> A platform that also
            holds customers&apos; Bitcoin may separately be a &ldquo;digital
            asset service provider&rdquo; under Finance Code Chapter 160, the
            2023 proof-of-reserves law, which governs platforms that trade for
            customers and keep custody of their assets.<C n={3} /> What the
            2025 memo no longer does is list activities. It says the Department
            &ldquo;must individually analyze virtual currency businesses on a
            case-by-case basis&rdquo; and offers no generalized guidance beyond
            stablecoins.<C n={1} />
          </p>

          <h2>What does federal law require?</h2>
          <p>
            Registration with FinCEN for anyone who exchanges or transmits
            Bitcoin as a business. FinCEN&apos;s May 9, 2019 guidance separates
            users from transmitters: a person using an unhosted wallet to buy
            goods or services on their own behalf is not a money transmitter,
            but a peer-to-peer exchanger is, &ldquo;regardless of the regularity
            or formality of such transactions,&rdquo; unless the activity is
            infrequent and not for profit or gain.<C n={7} /> Kiosk owners are
            money transmitters for both cash-in and cash-out, and FinCEN&apos;s
            August 4, 2025 notice says kiosk operators &ldquo;are considered
            money services businesses (MSBs) under the BSA.&rdquo;<C n={7} />
            <C n={8} /> A multisig provider that only adds a second key is not a
            money transmitter, and a software developer or seller may be exempt
            unless it uses the software to transmit value as a business.
            <C n={7} /> Registration brings anti-money-laundering program,
            recordkeeping and reporting duties, and it is not a license: Texas
            licensing, where it applies, is a separate requirement.<C n={7} />
            <C n={8} />
          </p>

          <h2>Where does the criminal risk come from?</h2>
          <p>
            From federal law. 18 U.S.C. § 1960 has three ways to be an
            unlicensed money transmitting business: (A) operating without
            a state license where one is required, (B) failing to register with
            FinCEN, or (C) transmitting funds known to come from crime.
            <C n={9} /> Reading the statute against Memo 1037, a Bitcoin-only
            business in Texas is unlikely to violate prong (A), because Texas
            does not license Bitcoin-only transmission; prongs (B) and (C)
            remain. That is this page&apos;s analysis, not a court&apos;s. The
            Texas record fits it: in 2021 a Richardson man known as &ldquo;Doctor
            Bitcoin&rdquo; pleaded guilty in federal court to illegally operating a
            cash-to-cryptocurrency conversion business.<C n={13} /> The full set of Texas
            cases is in{" "}
            <Link href="/texas-bitcoin-case-tracker">the case tracker</Link>.
          </p>

          <h2>What changed for developers in 2025?</h2>
          <p>
            The Justice Department narrowed how it uses § 1960, without changing
            the statute. On August 21, 2025, Acting Assistant Attorney General
            Matthew Galeotti said the department &ldquo;will not charge
            regulatory violations in cases involving digital assets — like
            unlicensed money transmitting under 1960(b)(1)(A) or (B) — in the
            absence of evidence that a defendant knew of the specific legal
            requirement and willfully violated it.&rdquo; Where software
            &ldquo;is truly decentralized and solely automates peer-to-peer
            transactions,&rdquo; and no third party has custody of user assets,
            new (b)(1)(C) charges against that third party &ldquo;will not be
            approved.&rdquo; His summary: &ldquo;merely writing code, without
            ill-intent, is not a crime.&rdquo;<C n={10} /> The cases around
            that speech show its edges. A jury convicted Tornado Cash founder
            Roman Storm on August 6, 2025 of conspiracy to operate an unlicensed
            money transmitting business, and the founders of Samourai Wallet
            were sentenced in November 2025 to five and four years after
            pleading guilty to conspiring to run a money transmitting business
            that moved criminal proceeds.<C n={11} /><C n={12} />
          </p>

          <h2>The honest counterweight</h2>
          <p>
            Texas&apos;s answer is narrower than it sounds. The 2025 memo
            confirms that Bitcoin alone is not money, but it dropped the
            activity guidance the 2019 version gave and now leaves dollar- and
            stablecoin-handling businesses to a case-by-case review, so a
            Texas business can no longer read its answer off a published list.
            <C n={1} /> Kiosks still operate without a kiosk-specific statute:
            SB 1705 died in 2025, and HB 1276 would add consumer protections
            but no registration.<C n={5} /><C n={6} /> The federal side cuts the
            other way. The Justice Department&apos;s 2025 restraint is a charging
            policy that a later administration can change, the statute itself
            is unchanged, and the Storm and Samourai cases show that
            prosecutors still reach software-based services where they see
            knowledge of criminal funds.<C n={9} /><C n={10} /><C n={11} />
            <C n={12} /> For anyone building a business on Bitcoin in Texas, the
            state&apos;s permissive rule is the start of the analysis, not the
            end of it.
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
            The Department of Banking&apos;s memo and orders and Texas
            Legislature Online first, then FinCEN, the U.S. Code and the Justice
            Department. Verified {LAST_VERIFIED}. This is a research and
            reference article, not legal advice; a business deciding whether it
            needs a license should ask the Department of Banking or a licensed
            attorney. See our{" "}
            <Link href="/disclaimer" className="underline hover:text-accent-soft">
              disclaimer
            </Link>
            .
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
