import Link from "next/link";
import { BigTexEmblem } from "@/components/big-tex-emblem";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { GlossaryProse } from "@/components/glossary-prose";

export const metadata: Metadata = {
  title: "About & Editorial Standards",
  description:
    "Who is behind TexasBitcoin, how we source claims, and the standards that make this a reference worth trusting.",
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <a href="/images/big_tex_subtlyart_texasbitcoin.png" className="editorial-seal block w-fit rounded-xl" aria-label="View the Big Tex portrait that inspired the editorial seal">
        <BigTexEmblem variant="hero" size={148} decorative />
      </a>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        About &amp; Editorial Standards
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        {site.name} is an independent research and reference publication about
        Bitcoin in Texas — the energy and mining base layer, the money law, and
        the programmable-money frontier built on top.
      </p>

      <GlossaryProse className="prose-tx mt-10">
        <h2>What we cover</h2>
        <ul>
          <li><a href="/start-here">Base layer and payments</a> — how readers hold bitcoin and how payments settle.</li>
          <li><a href="/bitcoin-mining-map-texas">ERCOT grid and mining</a> — where mining loads operate and how they respond to grid conditions.</li>
          <li><a href="/texas-bitcoin-law-timeline">Money law</a> and the <a href="/texas-strategic-bitcoin-reserve">strategic reserve</a> — what the Legislature authorized and what the public record shows.</li>
          <li><Link href="/events">Texas community</Link> — recurring meetups and conferences, linked directly to organizers.</li>
        </ul>
        <p>The <a href="/texas-crypto-archive">Archive</a> documents the wider Texas digital-asset record.</p>

        <h2>What we are not</h2>
        <p>
          We are not an exchange, a broker, a wallet, a mining company, or a
          money-services business. We do not custody, transmit, or facilitate
          transactions in any digital asset. We are not affiliated with any
          government agency. Nothing here is financial, investment, legal, or tax
          advice. See our{" "}
          <a href="/disclaimer">full disclosures</a>.
        </p>

        <h2>How we source claims</h2>
        <ul>
          <li>
            Every datable, legal, or legislative claim is tied to a primary or
            reputable secondary source, linked inline or in a Sources section.
          </li>
          <li>
            We prefer primary sources — bill text, agency memoranda, official
            filings — and use journalism to corroborate, not to substitute.
          </li>
          <li>
            When the record is uncertain or a claim could not be verified, we say
            so rather than imply false precision.
          </li>
          <li>
            Corrections are made openly. If you find an error, tell us and we
            will fix it and note the change.
          </li>
        </ul>

        <h2>Independence &amp; disclosure</h2>
        <p>
          Editors choose the questions, sources and conclusions. Listings are free.
          We take no referral fees. Read the <a href="/disclaimer">underwriting and disclosure policy</a>
          {" "}or browse the <a href="/sources">primary record and docket index</a> to inspect the evidence.
        </p>

        <h2>Contact &amp; corrections</h2>
        <p>
          Story tips, data, and corrections are welcome — write to{" "}
          <a href="mailto:texasbitcoin@protonmail.com">
            texasbitcoin@protonmail.com
          </a>
          . If you find an error, we will fix it and note the change.
        </p>
      </GlossaryProse>
    </article>
  );
}
