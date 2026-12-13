import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { ogImages } from "@/lib/og";
import { GlossaryProse } from "@/components/glossary-prose";
import {
  taxSources as sources,
  taxRows,
  TAXES_LAST_VERIFIED as LAST_VERIFIED,
  TAXES_PUBLISHED_ISO,
} from "@/lib/taxes";

const pageUrl = `${site.url}/bitcoin-taxes-texas`;
const TITLE = "Bitcoin Taxes in Texas: What the State Taxes, and What the IRS Does";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Texas bars a personal income tax and, since January 1, 2026, taxes no intangible property, so holding and selling Bitcoin carries no state tax. Sales and franchise tax still reach Bitcoin businesses, and the IRS taxes every gain. The sourced guide, from the Constitution to Form 1099-DA.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: ogImages(TITLE),
    type: "article",
    title: TITLE,
    description:
      "No state income tax, no property tax on coins from 2026, sales and franchise tax for businesses, and the IRS on every gain. Primary sources only.",
    url: pageUrl,
  },
};

// FAQ — rendered on-page and mirrored 1:1 in FAQPage JSON-LD (never schema-only).
const faqs = [
  {
    q: "If Texas has no income tax, do I owe nothing when I sell Bitcoin?",
    a: "You owe nothing to Texas, but the IRS treats Bitcoin as property. Selling, spending, or swapping it can produce a federal capital gain or loss, and coins you mine count as income at their value on the day you receive them. Texas's constitutional ban covers only a state tax on individuals' net income.",
  },
  {
    q: "Will my exchange report my sales to the IRS?",
    a: "Yes. Under the IRS's final broker-reporting rules, brokers report gross proceeds on Form 1099-DA for sales on or after January 1, 2025, and cost basis for certain sales from January 1, 2026. For coins bought before 2026 the basis box may be blank, so your own purchase records still matter.",
  },
  {
    q: "Is there Texas sales tax when I buy Bitcoin?",
    a: "No Comptroller ruling answers that directly. Sales tax applies to taxable items, which are tangible personal property and listed services, and the Comptroller has ruled Bitcoin intangible property for franchise tax. That points to no sales tax on buying the coin itself, but it is an inference, not a ruling. Paying for a taxable item with Bitcoin is still taxable.",
  },
  {
    q: "Can a Texas business count the Bitcoin it buys as cost of goods sold?",
    a: "Not for franchise tax. In Letter Ruling 202506007L (June 3, 2025), the Comptroller held that the sale of Bitcoin is the sale of intangible property, so the cost of acquiring it is ineligible for the cost-of-goods-sold deduction. A letter ruling binds only the business that asked, but it shows how the Comptroller reads the law.",
  },
  {
    q: "Do Texas Bitcoin miners get a sales-tax break on electricity?",
    a: "We could not confirm one. Advocacy groups have described a blanket sales-tax exemption for miners' electricity, but we found no statute or Comptroller ruling that grants it. The one mining ruling on record says hosting miners' machines for a power-based fee is not a taxable service, while repairing them is.",
  },
  {
    q: "Could Texas start taxing Bitcoin gains?",
    a: "Not without changing the Constitution. Article VIII § 24-a, added by voters in 2019, bars the Legislature from taxing individuals' net income. Repealing it would take a constitutional amendment: a two-thirds vote in each chamber and approval by Texas voters.",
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

function TaxTable() {
  return (
    <figure
      aria-labelledby="tax-table-title"
      className="mt-8 overflow-hidden rounded-xl border border-border bg-surface"
    >
      <figcaption className="border-b border-border px-4 py-4 sm:px-5">
        <p id="tax-table-title" className="font-display text-xl font-semibold text-foreground">
          Who pays what, at a glance
        </p>
        <p className="mt-1 text-sm text-muted">
          Texas taxes first, then federal. Each row links its sources.
        </p>
      </figcaption>
      <div className="divide-y divide-border">
        {taxRows.map((r) => (
          <div
            key={r.tax}
            className="grid gap-2 px-4 py-4 sm:px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-4"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">{r.tax}</h3>
              <p
                className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  r.level === "Texas"
                    ? "border-accent/40 text-accent-soft"
                    : "border-border text-muted"
                }`}
              >
                {r.level}
              </p>
            </div>
            <dl className="grid gap-3 text-sm leading-relaxed text-muted sm:grid-cols-2">
              <div>
                <dt className="font-medium text-foreground">Holders</dt>
                <dd className="mt-1">{r.holders}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Businesses &amp; miners</dt>
                <dd className="mt-1">
                  {r.businesses}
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

export default function BitcoinTaxesTexasPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline: "Bitcoin taxes in Texas: what the state taxes, and what the IRS does",
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: TAXES_PUBLISHED_ISO,
    dateModified: "2026-12-12",
    about: [
      { "@type": "Thing", name: "Taxation of Bitcoin" },
      { "@type": "Thing", name: "Texas Comptroller of Public Accounts" },
      { "@type": "Thing", name: "Form 1099-DA" },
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
      { "@type": "ListItem", position: 2, name: "Bitcoin Taxes in Texas", item: pageUrl },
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
          / Bitcoin Taxes in Texas
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Reference · Texas law
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Bitcoin taxes in Texas: what the state taxes, and what the IRS does
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Texas voters banned a personal income tax in 2019, and on January
            1, 2026 the Legislature removed the last exceptions to its rule
            against taxing intangible property.
            Between them, a Texan can hold and sell Bitcoin without owing the
            state anything. Businesses still meet the sales and franchise
            taxes, and the IRS taxes every gain.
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
            Texas does not tax an individual&apos;s Bitcoin gains: Article VIII §
            24-a of the Texas Constitution bars a tax on individuals&apos; net
            income. Since January 1, 2026, HB 22 also makes all intangible
            personal property, Bitcoin included, exempt from Texas property tax.
            Texas sales tax still applies to taxable purchases paid in Bitcoin,
            and the Comptroller treats Bitcoin as intangible property for the
            franchise tax. Federal tax applies in full: the IRS treats Bitcoin
            as property.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Texas voters approved Proposition 4 on November 5, 2019, 74.35% to
              25.65%, adding the constitutional ban on a personal income tax.
              <C n={1} /><C n={2} />
            </li>
            <li>
              Governor Greg Abbott signed HB 22 on May 24, 2025; from January 1,
              2026, Tax Code § 11.02(a) reads &ldquo;Intangible personal
              property is not taxable.&rdquo;<C n={3} /><C n={4} />
            </li>
            <li>
              The Comptroller ruled on June 3, 2025 that &ldquo;the sale of BTC
              is the sale of intangible property&rdquo; for franchise tax
              (Letter Ruling 202506007L).<C n={6} />
            </li>
            <li>
              The Comptroller ruled on November 15, 2024 that hosting
              cryptocurrency-mining machines for a power-based fee is not a
              taxable service (Letter Ruling 202411011L).<C n={7} />
            </li>
            <li>
              Brokers report Bitcoin sale proceeds to the IRS on Form 1099-DA
              for transactions from January 1, 2025, and cost basis for certain
              transactions from January 1, 2026.<C n={14} />
            </li>
          </ul>
        </div>

        <TaxTable />

        <GlossaryProse className="prose-tx mt-12">
          <h2 id="receipt">What if I spend bitcoin that went up in value?</h2>
          <p>Suppose a Texan spends bitcoin with a $25 adjusted cost basis on a $40 purchase. With no fees and equal values exchanged, the difference is a $15 federal gain. The $15 is the gain, not the tax bill. The IRS treats the payment as an exchange of property. The Texas ban on individual net income taxes leaves the federal calculation in place.<C n={11} /><C n={1} /></p>
          <p>For this example, the records that let a reader reproduce the calculation are the original purchase date and cost, the amount spent and the receipt showing the dollar value at the time. The business has its own record to make. See the <Link href="/accepting-bitcoin-texas">merchant side of the same sale</Link> or find a <Link href="/events">local discussion group</Link>.</p>
          <h2>Does Texas tax Bitcoin gains?</h2>
          <p>
            No. The Texas Constitution forbids it: Article VIII § 24-a says
            &ldquo;the legislature may not impose a tax on the net incomes of
            individuals, including an individual&apos;s share of partnership and
            unincorporated association income.&rdquo;<C n={1} /> Voters added
            that language through Proposition 4 on November 5, 2019, with 74.35%
            in favor.<C n={2} /> Texas had no personal income tax before 2019
            either; the amendment moved the question from ordinary law into the
            Constitution. For a Texan who sells Bitcoin at a profit, that means
            one tax return carries the gain: the federal one. The rest of the
            state&apos;s Bitcoin law, from the 2014 &ldquo;not money&rdquo;
            memo to the reserve, is on{" "}
            <Link href="/what-texas-law-says-about-bitcoin">
              what Texas law says about Bitcoin
            </Link>
            .
          </p>

          <h2>Do Texans pay property tax on Bitcoin?</h2>
          <p>
            No, and since January 1, 2026 the statute leaves no exceptions.
            Governor Greg Abbott signed HB 22 on May 24, 2025; it rewrote Tax
            Code § 11.02(a) to say simply that &ldquo;intangible personal
            property is not taxable&rdquo; and repealed the carve-outs that had
            let the state tax certain insurers&apos; and savings
            associations&apos; intangibles.<C n={3} /><C n={4} /> No statute or
            ruling names Bitcoin for property tax. The conclusion rests on the
            Comptroller&apos;s franchise-tax ruling that Bitcoin is intangible
            property, which is the natural reading but not a property-tax
            ruling.<C n={6} /> What stays taxable is the hardware. Tax Code §
            11.01 taxes &ldquo;all real and tangible personal property&rdquo;
            unless an exemption applies, so a mine&apos;s machines,
            transformers and buildings remain on the appraisal roll even though
            the coins they produce do not.<C n={5} />
          </p>

          <h2>Is there sales tax when you pay with Bitcoin, or buy it?</h2>
          <p>
            Paying with Bitcoin changes nothing about the tax on what you buy.
            The Comptroller&apos;s office put it plainly in 2018: &ldquo;All
            sales of taxable items in Texas are still subject to sales tax, even
            if the transaction is valued in bitcoins or another
            cryptocurrency.&rdquo;<C n={8} /> A merchant who accepts Bitcoin
            for a taxable item owes the same sales tax as on a cash sale, and
            the state itself accepts only dollars. Buying Bitcoin itself is a
            different question that no Comptroller ruling answers directly.
            Sales tax reaches taxable items, which means tangible goods and
            listed services, and the Comptroller has called Bitcoin intangible
            property; that points to no sales tax on the coin, but it is an
            inference from the record, not a holding.<C n={6} /> For the
            practical side of taking Bitcoin at a register, see the{" "}
            <Link href="/events/austin">merchant quickstart on the city hubs</Link>.
          </p>

          <h2>How does Texas tax Bitcoin businesses and miners?</h2>
          <p>
            Through the franchise tax and, for some services, the sales tax.
            The Comptroller&apos;s June 3, 2025 letter ruling held that
            &ldquo;the sale of BTC is the sale of intangible property&rdquo; for
            franchise tax, so a business cannot deduct what it paid for Bitcoin
            as cost of goods sold, and a sale is attributed to wherever the
            buyer is located.<C n={6} /> Businesses below $2,650,000 in
            annualized revenue owe no franchise tax on their 2026 reports but
            must still file an information report.<C n={9} /> For miners, the
            November 15, 2024 ruling drew a line: hosting another
            company&apos;s mining machines for a fee based on power use is not a
            taxable service, but repairing those machines is taxable repair of
            tangible personal property.<C n={7} /> The Legislature has also
            used tax law to steer mining. HB 591, effective September 1, 2023,
            exempts gas that would otherwise be vented or flared from severance
            tax when it is used near the wellhead, which is where off-grid
            Permian miners run.<C n={10} /> The wider rules for those mines are
            on{" "}
            <Link href="/bitcoin-mining-ercot">Bitcoin mining and ERCOT</Link>.
          </p>

          <h2>What does the IRS expect from Texans?</h2>
          <p>
            The full federal treatment, unchanged by anything in Texas law. The
            IRS has treated virtual currency as property since Notice 2014-21,
            so selling, spending or exchanging Bitcoin can produce a capital
            gain or loss, and a miner reports the fair market value of mined
            coins as income on the day they arrive.<C n={11} /> Revenue Ruling
            2023-14 extends the same logic to staking rewards, which count as
            income once the holder can sell or move them; in 2026 the Tax Court
            reached a staking decision on general tax principles without relying
            on that ruling.<C n={12} /><C n={13} /> What changed most recently
            is visibility. Brokers now report gross proceeds on Form 1099-DA for
            sales from January 1, 2025, and cost basis for certain sales from
            January 1, 2026; for coins bought before 2026 the basis box can be
            blank, which leaves the holder to supply it.<C n={14} /><C n={15} />{" "}
            Moving coins into{" "}
            <Link href="/buy-and-hold-bitcoin-texas">self-custody</Link> changes
            who holds them, not what is owed when they are sold.
          </p>

          <h2>What if my broker leaves the basis blank?</h2>
          <p>Match the sale to your acquisition records before calculating a gain. In the $40 example above, entering zero instead of the documented $25 would overstate the gain by $25. For bitcoin moved between accounts, match the outgoing and incoming transfers too. Ask a tax professional to review gaps or mixed purchases.<C n={15} /></p>
          <p>For a larger sale, see the <Link href="/buy-house-bitcoin-texas">home down payment example</Link>.</p>
          <h2>The honest counterweight</h2>
          <p>
            Texas&apos;s guidance is thin, and two of its pillars bind no one
            but the businesses that asked. Letter rulings 202506007L and
            202411011L each answer one taxpayer&apos;s facts, and the clearest
            sales-tax statement is a 2018 magazine article, not a rule.
            <C n={6} /><C n={7} /><C n={8} /> Questions a careful reader would
            expect answered, such as sales tax on buying the coin itself or
            whether miners&apos; electricity qualifies for any exemption, have
            no direct Comptroller answer. Earthjustice has described a blanket
            sales-tax exemption for miners&apos; electricity; this page could
            not find a statute or ruling that grants one, so it does not repeat
            the claim as fact.<C n={16} /> And the state&apos;s light touch is
            only half the bill. For most Texans, the tax on Bitcoin is
            federal, and since 2025 brokers report it to the IRS directly.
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
            The enrolled constitutional amendment, the Tax Code as amended, and
            the Comptroller&apos;s own letter rulings first, then the IRS.
            Verified {LAST_VERIFIED}. This is a research and reference article,
            not tax, legal or financial advice; for your own return, ask a
            licensed tax professional. See our{" "}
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
