import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/ai-quantum-bitcoin-security-texas`;

const headline = "What an AI-assisted Zcash audit tells us about Bitcoin security";
const description = "Read the Orchard disclosure, Bitcoin Core’s security advisories and Google’s quantum research to see what each establishes about digital money.";

export const metadata: Metadata = {
  title: headline,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { type: "article", title: headline, description, url: pageUrl,
    images: cardImages("ai-quantum-bitcoin-security-texas") },
};

const LAST_VERIFIED = "December 5, 2026";

const sources = [
  { id: 1, label: "Shielded Labs — The Orchard Counterfeiting Vulnerability", url: "https://shieldedlabs.net/the-orchard-counterfeiting-vulnerability/" },
  { id: 2, label: "Shielded Labs — Ironwood", url: "https://shieldedlabs.net/ironwood/" },
  { id: 3, label: "Anthropic Frontier Red Team — AI agents and smart contract exploitation", url: "https://red.anthropic.com/2025/smart-contracts/" },
  { id: 4, label: "Bitcoin Core — October 28 disclosure on non-Linux systems", url: "https://bitcoincore.org/en/2026/10/28/disclose-tcp-oom/" },
  { id: 5, label: "Bitcoin Core — October 28 disclosure on paused peers", url: "https://bitcoincore.org/en/2026/10/28/disclose-fpausesend-oom/" },
  { id: 6, label: "Bitcoin Core — October 28 undo-file disclosure and platform exceptions", url: "https://bitcoincore.org/en/2026/10/28/disclose-undo-overflow/" },
  { id: 7, label: "Bitcoin Core — November 20 node-stall disclosure", url: "https://bitcoincore.org/en/2026/11/20/disclose-orphan-inv-stall/" },
  { id: 8, label: "Bitcoin Core — Releases", url: "https://bitcoincore.org/en/releases/" },
  { id: 9, label: "Google Quantum AI — Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly", url: "https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/" },
  { id: 10, label: "BIP-360 — Pay-to-Merkle-Root", url: "https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki" },
  { id: 11, label: "BIP-361 — Post Quantum Migration and Legacy Signature Sunset", url: "https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki" },
  { id: 12, label: "Ironwood specification — Quantum recoverability", url: "https://zcash.github.io/ironwood/concepts/quantum-recoverability.html" },
];

const faqs = [
  {
    q: "Was counterfeit ZEC found on mainnet?",
    a: "Shielded Labs demonstrated counterfeiting on a private test network. It judged earlier exploitation unlikely. Orchard hides transaction amounts, so its historical record cannot rule out prior counterfeiting.",
  },
  {
    q: "Where can node operators check which Bitcoin Core versions are affected?",
    a: "Each Bitcoin Core advisory identifies the affected versions and platforms for that issue. The project’s release notes document subsequent fixes.",
  },
  {
    q: "Does the quantum research give Bitcoin a migration deadline?",
    a: "Google estimated the resources a hypothetical fault-tolerant computer would need under specified hardware assumptions. Its calculation gives no date for the availability of such a machine.",
  },
  {
    q: "Would BIP-360 change existing Taproot outputs?",
    a: "Existing Taproot outputs would keep their current spending rules. BIP-360 proposes a new output type that omits the key-path spend. Post-quantum signatures would require a separate proposal.",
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

const timeline = [
  ["May 2022", "Orchard shielded pool activates with the flaw already in its circuit."],
  ["May 28, 2026", "Anthropic releases Claude Opus 4.8."],
  ["May 29, 2026", "Taylor Hornby, auditing for Shielded Labs with Opus 4.8, finds the flaw, builds a local counterfeit exploit, and reports it to Zcash engineers the same day."],
  ["June 1–2, 2026", "Shielded Labs dates deployment of the emergency fix to June 1 and completion of the coordinated response to June 2."],
  ["June 4, 2026", "Shielded Labs publishes its account of the vulnerability."],
  ["July 28, 2026", "Ironwood (NU6.3) seals Orchard behind a supply turnstile and opens a new, quantum-recoverable pool."],
];

export default function AiQuantumSecurityPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline,
    author: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: pageUrl,
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    about: [
      { "@type": "Thing", name: "Zcash" },
      { "@type": "Thing", name: "AI vulnerability discovery" },
      { "@type": "Thing", name: "Post-quantum cryptography" },
      { "@type": "Thing", name: "BIP-360" },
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
      { "@type": "ListItem", position: 2, name: "AI, quantum and Bitcoin security", item: pageUrl },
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
          / AI, quantum and Bitcoin security
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Explainer · The base layer
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {headline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>
          <p className="mt-4 text-sm text-muted-2">
            By {site.name} · Published {LAST_VERIFIED} · Updated {LAST_VERIFIED}
          </p>
        </header>

        <div className="mt-8 rounded-xl border border-accent/30 bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The short answer
          </p>
          <p className="mt-3 leading-relaxed">
            A researcher used AI to uncover a Zcash flaw and demonstrated counterfeiting
            on a private test network. Bitcoin Core has also patched bugs found with AI
            assistance. Quantum computing raises a separate question about the signatures
            that authorize spending. BIP-360 proposes a new output type and remains a draft.
          </p>
        </div>

        <GlossaryProse className="prose-tx mt-12">
          <h2>What did the Orchard audit establish?</h2>
          <p>
            On May 29, 2026, Taylor Hornby was auditing the rules that verify private
            payments in Zcash’s Orchard pool. With assistance from Claude Opus 4.8, he
            demonstrated on a private test network that Orchard could accept counterfeit
            ZEC. He reported the flaw that day. Zcash Open Development Lab coordinated
            the emergency response.<C n={1} />
          </p>
        </GlossaryProse>

        <figure className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
          <figcaption className="border-b border-border px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Orchard disclosure and response
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The Orchard flaw from activation to the Ironwood upgrade.<C n={1} /><C n={2} />
            </p>
          </figcaption>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-2">
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">What happened</th>
              </tr>
            </thead>
            <tbody>
              {timeline.map(([d, e]) => (
                <tr key={d} className="border-b border-border last:border-0">
                  <th className="whitespace-nowrap px-5 py-3 align-top font-semibold text-foreground">{d}</th>
                  <td className="px-5 py-3 align-top text-muted">{e}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>

        <GlossaryProse className="prose-tx mt-12">
          <h2>Was counterfeit ZEC ever found on mainnet?</h2>
          <p>
            Shielded Labs judged prior exploitation unlikely. Orchard hides amounts, so
            the historical ledger cannot establish whether someone had already used the
            flaw.<C n={1} /> After Ironwood activated, total withdrawals from Orchard
            remained limited to the value legitimately deposited. That limit applies to
            the whole pool. It cannot identify a particular note as counterfeit.<C n={2} />
            {" "}The <Link href="/zcash-privacy-coins-texas">Zcash and Texas explainer</Link> describes
            how shielded pools work.
          </p>

          <h2>What did the AI benchmark measure?</h2>
          <p>
            Anthropic’s researchers selected 405 smart contracts that had already been
            exploited. Across the models tested, agents reproduced exploits in simulation
            for 207 of those contracts. The $4.6 million figure came from a separate
            analysis of contracts exploited after the models’ knowledge cutoffs. It
            measures simulated proceeds. The selection method cannot tell us how common
            vulnerabilities are in contracts generally.<C n={3} />
          </p>

          <h2>What changed for Bitcoin Core node operators?</h2>
          <p>
            Bitcoin Core’s October disclosures document reports from Project Loupe that
            contributors checked. One issue affected node availability on non-Linux
            systems. Another involved paused peers.<C n={4} /><C n={5} /> The October
            releases included 29.5, 30.4, 31.2 and 32.1. For the undo-file issue, the fix
            covered 64-bit systems, with an exception for nodes storing blocks on FAT32.
            The advisory also lists 32-bit systems as affected.<C n={6} />
          </p>
          <p>
            The November node-stall advisory lists later fixes for the 30.x and 31.x
            branches.<C n={7} /> If you <Link href="/run-a-bitcoin-node-texas">run a node</Link>,
            check the advisory for your platform and the Bitcoin Core release notes for
            your branch.<C n={8} />
          </p>

          <h2>What does Google’s quantum estimate measure?</h2>
          <p>
            Bitcoin signatures depend on the difficulty of recovering a private key
            from its public key. Google estimated that a fault-tolerant superconducting
            quantum computer could perform the calculation for Bitcoin’s curve using
            fewer than 500,000 physical qubits under its assumptions about hardware
            performance and error correction. The study leaves open when such a machine
            could be built.<C n={9} />
          </p>
          <p>
            Exposure depends on the output. A Taproot output publishes an output key
            when it is created. A payment to a public-key hash can conceal the key until
            spending reveals it, provided the same key has not already been
            exposed elsewhere.<C n={10} />
          </p>

          <h2>What would BIP-360 change?</h2>
          <p>
            The draft proposes Pay-to-Merkle-Root, a new output type that retains
            Taproot’s script-tree design and omits the key-path spend. Existing
            Taproot outputs would keep their spending rules. The proposal introduces
            no post-quantum signature scheme.<C n={10} /> BIP-361 separately discusses
            how legacy signatures might be phased out if a post-quantum signature
            proposal is adopted.<C n={11} /> In Zcash, Ironwood’s quantum recoverability
            describes a way to recover notes after a future upgrade.<C n={12} />
          </p>

          <h2>Who controls the keys in Texas?</h2>
          <p>
            The <Link href="/texas-strategic-bitcoin-reserve#reserve-ledger">Texas reserve ledger</Link>{" "}
            distinguishes ETF shares from direct bitcoin holdings. A shareholder owns
            shares in the trust. The shareholder cannot choose addresses or move the
            underlying bitcoin. For direct state holdings, the custody agreement and
            holdings report are the records to check for who can authorize transfers.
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
            Project disclosures, research and protocol specifications. This article was researched and drafted with the help of
            Anthropic&apos;s Claude, the same family of AI models discussed above,
            and edited by {site.name}. It is a research and reference article, not
            investment or security advice.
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
