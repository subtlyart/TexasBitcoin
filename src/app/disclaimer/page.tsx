import type { Metadata } from "next";
import { site } from "@/lib/site";
import { GlossaryProse } from "@/components/glossary-prose";

export const metadata: Metadata = {
  title: "Disclosures",
  description:
    "Editorial independence, underwriting, reader privacy and corrections at TexasBitcoin. Not financial, investment, legal, or tax advice.",
  alternates: { canonical: `${site.url}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Disclosures
      </h1>

      <GlossaryProse className="prose-tx mt-10">
        <h2>Editorial independence</h2>
        <p>Editors alone decide what to cover, which records to cite, when to publish and what to correct. Meetup listings are free. Nobody can buy a ranking or a conclusion.</p>
        <h2>Underwriting</h2>
        <p>A flat fee buys a separate acknowledgment labeled “Underwriter”. Supporters have no right to review, approve or withdraw our work.</p>
        <p>We keep underwriting and referral links off the law timeline, the reserve ledger and custody watch, the case tracker and every case and district page, the primary source index and unlisted editorial pages.</p>
        <h2>Referral codes</h2>
        <p>Some outbound links may include a referral identifier. If you use a link or code, we may earn a fee. We disclose the arrangement beside the link or code. A fee never buys a ranking. Read <a href="/disclosure">how we earn money</a>.</p>
        <p>Referral tracking runs on our server through a first-party redirect. We load no third-party advertising scripts or ad-network pixels.</p>

        <h2>Reader privacy</h2>
        <p>
          Reading requires no account. The site uses Vercel Analytics and Speed Insights
          to measure usage and performance. We count map filter changes and clicks on dataset downloads and newsletter links. These events omit email addresses and form values. We use no advertising pixels or ad networks.
        </p>

        <h2>Not financial, investment, legal, or tax advice</h2>
        <p>
          {site.name} publishes research, reference, and journalism for
          educational purposes. Nothing on this site is, or should be construed
          as, financial, investment, legal, accounting, or tax advice, or a
          recommendation to buy, sell, or hold any asset. Bitcoin and other
          digital assets are volatile and carry a risk of total loss. Always do
          your own research and consult a qualified, licensed professional before
          making financial or legal decisions.
        </p>

        <h2>No money services</h2>
        <p>
          We do not custody, transmit, exchange, or facilitate transactions in
          Bitcoin or any other digital asset. We are not a bank, broker-dealer,
          exchange, wallet provider, money transmitter, or money-services
          business. We do not solicit investments and we do not offer
          securities.
        </p>

        <h2>Accuracy &amp; corrections</h2>
        <p>
          We work to source every factual claim and to keep information current,
          but laws, programs, and market facts change. Content is provided
          &ldquo;as is&rdquo; without warranties of any kind. If you believe
          something is inaccurate, contact us and we will review and correct it.
        </p>

        <h2>No professional relationship</h2>
        <p>
          Using this site does not create an advisory, fiduciary, attorney-client,
          or other professional relationship between you and {site.name}.
        </p>
      </GlossaryProse>
    </article>
  );
}
