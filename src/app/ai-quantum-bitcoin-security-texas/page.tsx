import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { cardImages } from "@/lib/reference-cards";
import { GlossaryProse } from "@/components/glossary-prose";

const pageUrl = `${site.url}/ai-quantum-bitcoin-security-texas`;

export const metadata: Metadata = {
  title: "The AI That Found Zcash's Money Printer — and What AI and Quantum Mean for Your Bitcoin",
  description:
    "On May 29, 2026 a researcher working with Anthropic's Claude Opus 4.8 found a four-year-old Zcash flaw that could have minted unlimited counterfeit ZEC. It was fixed in five days. How AI is changing crypto security on both sides, the AI-found Bitcoin Core bugs, Google's 2026 quantum estimate, BIP-360, and what Texas holders should do.",
  alternates: { canonical: pageUrl },
  openGraph: {
    images: cardImages("ai-quantum-bitcoin-security-texas"),
    type: "article",
    title: "The AI That Found Zcash's Money Printer — and What It Means for Your Bitcoin",
    description:
      "An AI-assisted audit found a Zcash counterfeiting flaw in 2026. AI is now hunting bugs in Bitcoin Core too, while quantum computing estimates keep falling. What it means for Texas holders.",
    url: pageUrl,
  },
};

const LAST_VERIFIED = "December 5, 2026";

const sources = [
  { id: 1, label: "The Block — Security researcher finds Zcash vulnerability allowing 'unlimited' counterfeit minting; ZEC drops 31% (June 4, 2026), quoting Shielded Labs on Opus 4.8", url: "https://www.theblock.co/news/ecosystems/2026-06-04-zcash-vulnerability-zec-drops-403698" },
  { id: 2, label: "Zcash Community Forum — The Orchard Counterfeiting Vulnerability, and Next Steps", url: "https://forum.zcashcommunity.com/t/the-orchard-counterfeiting-vulnerability-and-next-steps/56015" },
  { id: 3, label: "GitHub Security Advisory GHSA-ww9q-8r59-xv46 (halo2_gadgets / Orchard circuit), via OSV", url: "https://osv.dev/vulnerability/GHSA-ww9q-8r59-xv46" },
  { id: 4, label: "CoinDesk — Zcash plummets as Shielded Labs reveals a major bug that went undetected for four years (June 5, 2026)", url: "https://www.coindesk.com/markets/2026/06/05/zcash-plummets-30-as-developer-reveals-a-major-bug-that-went-undetected-for-four-years" },
  { id: 5, label: "The Defiant — Shielded Labs proposes new Zcash upgrade to prove ZEC supply after Orchard bug", url: "https://thedefiant.io/news/blockchains/shielded-labs-proposes-new-zcash-upgrade-to-prove-zec-supply-after-orchard-bug" },
  { id: 6, label: "Blockstream — What the Zcash Orchard bug reveals about verifiable supply", url: "https://blog.blockstream.com/what-the-zcash-orchard-bug-reveals-about-verifiable-supply" },
  { id: 7, label: "The Block — Zcash activates Ironwood upgrade after Orchard vulnerability (July 28, 2026)", url: "https://www.theblock.co/news/ecosystems/2026-07-28-zcash-ironwood-upgrade-launching-new-shielded-pool-after-orchard-vulnerability-409934" },
  { id: 8, label: "Anthropic Frontier Red Team — AI agents and smart contract exploitation (SCONE-bench, December 2025)", url: "https://red.anthropic.com/2025/smart-contracts/" },
  { id: 9, label: "Cointelegraph Magazine — Exploits uncovered by AI could kill DeFi unless projects act now (2026)", url: "https://cointelegraph.com/magazine/exploits-uncovered-by-ai-could-kill-defi-unless-projects-act-now" },
  { id: 10, label: "CoinDesk — AI found a way to crash Bitcoin nodes on Windows and Macs; it's now public (October 29, 2026)", url: "https://www.coindesk.com/tech/2026/10/29/ai-found-a-way-to-crash-bitcoin-nodes-on-windows-and-macs-it-s-now-public" },
  { id: 11, label: "CryptoSlate — Bitcoin developers rush to fix 3 security flaws after AI uncovers them", url: "https://cryptoslate.com/bitcoin-developers-rush-to-fix-3-security-flaws-after-ai-uncovers-them/" },
  { id: 12, label: "Ledger — AI is making finding bugs cheap (September 11, 2026)", url: "https://www.ledger.com/blog-ai-finding-bugs-cheap" },
  { id: 13, label: "Forbes — Google finds quantum computers could break Bitcoin sooner than expected (March 31, 2026)", url: "https://www.forbes.com/sites/digital-assets/2026/03/31/google-finds-quantum-computers-could-break-bitcoin-sooner-than-expected/" },
  { id: 14, label: "Cointelegraph — Bitcoin's quantum upgrade path: what BIP-360 changes and what it does not", url: "https://cointelegraph.com/features/bitcoin-s-quantum-upgrade-path-what-bip-360-changes-and-what-it-does-not" },
  { id: 15, label: "The Block — Bitcoin researchers propose phased sunset of legacy signatures to address quantum risks (April 15, 2026)", url: "https://www.theblock.co/news/ecosystems/2026-04-15-bitcoin-researchers-propose-phased-sunset-of-legacy-signatures-to-address-quantum-risks-397556" },
  { id: 16, label: "Zcash Ironwood specification — Quantum recoverability", url: "https://zcash.github.io/ironwood/concepts/quantum-recoverability.html" },
  { id: 17, label: "CoinDesk — Zcash to roll out quantum-recoverable wallets, go quantum-proof by 2027 (May 8, 2026)", url: "https://www.coindesk.com/tech/2026/05/08/zcash-to-roll-out-quantum-recoverable-wallets-within-a-month-go-quantum-proof-by-2027" },
];

const faqs = [
  {
    q: "Did AI turn Zcash into an infinite money printer?",
    a: "No. An AI-assisted audit found a flaw that could have. On May 29, 2026, researcher Taylor Hornby, working with Anthropic's Claude Opus 4.8, wrote an exploit that minted unlimited counterfeit ZEC on a local test network. The flaw was reported the same day and fixed on mainnet by June 3, 2026. No exploitation has been found, though none can be ruled out.",
  },
  {
    q: "Can anyone prove no counterfeit Zcash was created?",
    a: "Not cryptographically. Orchard's privacy hides amounts, so a counterfeit made between May 2022 and June 2026 would look like any other shielded coin. Shielded Labs judged exploitation unlikely. The July 28, 2026 Ironwood upgrade sealed Orchard behind a turnstile that lets out no more ZEC than was verifiably deposited.",
  },
  {
    q: "Has AI found bugs in Bitcoin?",
    a: "Yes. In October 2026 Bitcoin Core disclosed three vulnerabilities found by an AI scan and confirmed by human developers, including one that could remotely crash nodes on Windows, macOS or BSD. Fixes shipped in Bitcoin Core 29.5, 30.4, 31.2 and 32.1. Run a current release.",
  },
  {
    q: "How close are quantum computers to breaking Bitcoin?",
    a: "Closer on paper, not in hardware. A Google Quantum AI paper published March 31, 2026 estimated fewer than 500,000 physical qubits could break Bitcoin's elliptic-curve signatures, about 20 times fewer than a 2019 estimate. Today's machines run on the order of 150 qubits. The coins at risk first are those with public keys already exposed on-chain.",
  },
  {
    q: "What is BIP-360?",
    a: "BIP-360 proposes Pay-to-Merkle-Root (P2MR), a new SegWit version 2 output type with bc1z addresses that removes Taproot's quantum-exposed key-path spend. It was merged into the BIPs repository as a draft in February 2026. It does not add post-quantum signatures; that needs further proposals, and one co-author estimates a full migration could take about seven years.",
  },
  {
    q: "What should a Texas Bitcoin holder do now?",
    a: "Stop reusing addresses, so public keys stay hidden until you spend. Keep node and wallet software current, since AI is now finding bugs in it. Avoid leaving large balances on old pay-to-public-key outputs. Follow BIP-360 and BIP-361, and plan to move coins when a post-quantum output type activates.",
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
  ["June 1–2, 2026", "Orchard transactions are disabled by software update."],
  ["June 3, 2026", "Emergency upgrade NU6.2 activates at block 3,364,600 with a corrected circuit."],
  ["June 4, 2026", "Public disclosure; ZEC falls roughly 30–50% over the next days."],
  ["July 28, 2026", "Ironwood (NU6.3) seals Orchard behind a supply turnstile and opens a new, quantum-recoverable pool."],
];

export default function AiQuantumSecurityPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    citation: citations(sources),
    headline: "The AI that found Zcash's money printer, and what AI and quantum mean for your Bitcoin",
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
            The AI that found Zcash&apos;s money printer, and what AI and quantum mean for your Bitcoin
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            A four-year-old flaw that could have printed unlimited Zcash was found
            in a day with an AI model and fixed in five. The same tools are now
            hunting bugs in Bitcoin Core, while quantum estimates keep falling.
            What changed in 2026, and what Texas holders should do about it.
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
            On May 29, 2026, security researcher Taylor Hornby, working with
            Anthropic&apos;s Claude Opus 4.8, found a flaw in Zcash&apos;s Orchard
            pool that could have minted unlimited, undetectable counterfeit ZEC.
            It was fixed on mainnet by June 3. AI now speeds bug-finding for
            attackers and defenders alike. Quantum computing is the slower threat:
            Bitcoin&apos;s first fix, BIP-360, is still a draft.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Key facts
          </p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            <li>
              Shielded Labs said Taylor Hornby, &ldquo;with the help of Opus
              4.8, wrote a complete exploit&rdquo; that generated unlimited
              counterfeit ZEC in a local test environment on May 29, 2026.<C n={1} />
            </li>
            <li>
              The Orchard flaw existed from May 2022 until the NU6.2 emergency
              upgrade on June 3, 2026.<C n={2} /><C n={4} />
            </li>
            <li>
              Bitcoin Core disclosed three AI-found vulnerabilities in October
              2026, fixed in versions 29.5, 30.4, 31.2 and 32.1.<C n={10} /><C n={11} />
            </li>
            <li>
              Anthropic&apos;s red team reported in December 2025 that AI agents
              produced working exploits for about half of 405 benchmark smart
              contracts, in simulation only.<C n={8} />
            </li>
            <li>
              Google Quantum AI estimated on March 31, 2026 that fewer than
              500,000 physical qubits could break Bitcoin&apos;s elliptic-curve
              signatures.<C n={13} />
            </li>
            <li>
              BIP-360, merged as a draft in February 2026, removes Taproot&apos;s
              quantum-exposed key path but adds no post-quantum signatures.<C n={14} />
            </li>
          </ul>
        </div>

        <GlossaryProse className="prose-tx mt-12">
          <h2>What did the AI actually find in Zcash?</h2>
          <p>
            An under-constrained check in the zero-knowledge circuit behind
            Zcash&apos;s Orchard pool — a missing rule that let false inputs pass
            an elliptic-curve test that should have rejected them.<C n={2} /><C n={3} />{" "}
            Taylor Hornby, an independent researcher auditing Orchard for Shielded
            Labs, found it on May 29, 2026, one day after Anthropic released Claude
            Opus 4.8. Shielded Labs&apos; own account: &ldquo;Taylor, with the help
            of Opus 4.8, wrote a complete exploit which, when he tested it in a
            local regtest environment, generated unlimited, undetectable
            counterfeit ZEC.&rdquo;<C n={1} /> In other words, the money printer
            ran on a private test network. Hornby reported it to Zcash engineers
            the same day.
          </p>
          <p>
            The AI did not &ldquo;crack&rdquo; Zcash on its own, and it did not
            print real money. A human expert pointed a model at a specific circuit
            with custom tooling, and the model helped him see and prove a flaw
            that four years of reviews had missed. That distinction matters: it
            is the defender&apos;s version of the story.
          </p>
        </GlossaryProse>

        <figure className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
          <figcaption className="border-b border-border px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Four years open, five days to close
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The Orchard flaw from activation to the Ironwood seal.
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
          <h2>Was anyone actually robbed?</h2>
          <p>
            No one knows, and that is the unsettling part. Shielded Labs judged
            prior exploitation unlikely, but because Orchard hides amounts, there
            is no cryptographic way to prove no counterfeit ZEC was minted between
            May 2022 and June 2026.<C n={1} /><C n={5} /> ZEC fell roughly 30% to
            50% after the June 4 disclosure, depending on the measure.<C n={4} />{" "}
            Zcash&apos;s answer was the Ironwood upgrade on July 28, 2026, which
            sealed Orchard behind a &ldquo;turnstile&rdquo; that lets out no more
            ZEC than was verifiably deposited, so any counterfeits stay
            trapped.<C n={7} /> Blockstream used the episode to make Bitcoin&apos;s
            case: a fully public ledger lets anyone audit the 21 million cap
            directly, with no trust in circuit design.<C n={6} /> Our{" "}
            <Link href="/zcash-privacy-coins-texas">Zcash, Monero and Texas</Link>{" "}
            explainer covers the pool mechanics and the Texas Stock Exchange ETF
            filing.
          </p>

          <h2>How is AI changing crypto security?</h2>
          <p>
            It is making bug-finding cheap, for everyone. Anthropic&apos;s Frontier
            Red Team tested AI agents against 405 real smart contracts in December
            2025; working together, the models produced exploits for about half of
            them, worth $4.6 million in simulation, at an average scanning cost
            of about $1.22 per contract.<C n={8} /><C n={9} /> The team said
            exploit revenue on recent problems was doubling roughly every 1.3
            months. All of that was simulated, and as of April 2026 no real-world
            attack had been conclusively tied to an AI-found exploit.<C n={9} />{" "}
            Ledger&apos;s security team summed up the shift in September 2026: AI
            is making finding bugs cheap.<C n={12} />
          </p>
          <p>
            Bitcoin is not exempt. In October 2026, Bitcoin Core disclosed three
            vulnerabilities found by an AI scan and validated by human
            contributors, including one that let a remote attacker crash nodes on
            Windows, macOS or BSD.<C n={10} /> Fixes shipped in versions 29.5,
            30.4, 31.2 and 32.1, and the project moved to disclosing
            easily-discoverable bugs quickly instead of holding them for up to a
            year — because if one AI can find them, another can too.<C n={10} /><C n={11} />{" "}
            If you{" "}
            <Link href="/run-a-bitcoin-node-texas">run a node</Link>, running a
            current release is now a security requirement, not a nicety.
          </p>

          <h2>Is quantum computing a real threat to Bitcoin?</h2>
          <p>
            It is a real future threat with a shrinking estimate. A Google Quantum
            AI paper published March 31, 2026 estimated that breaking the 256-bit
            elliptic curve behind Bitcoin&apos;s signatures would take fewer than
            500,000 physical qubits — about a 20-fold drop from a roughly
            20-million-qubit estimate in 2019.<C n={13} /> Today&apos;s largest
            machines run on the order of 150 qubits, so the gap is still wide. The
            risk is specific: a quantum attacker derives a private key from a
            <em> public</em> key. Coins whose public keys already sit on-chain —
            early pay-to-public-key outputs, reused addresses, and Taproot outputs —
            are exposed first; coins behind an unspent hashed address are not,
            until they move.
          </p>

          <h2>What is being done to make Bitcoin quantum-safe?</h2>
          <p>
            The first steps are drafts, and the full migration is measured in
            years. <strong>BIP-360</strong>, merged into the BIPs repository as a
            draft in February 2026, proposes Pay-to-Merkle-Root (P2MR): a SegWit
            v2 output with bc1z addresses that keeps Taproot&apos;s script tree but
            removes the quantum-exposed key-path spend.<C n={14} /> It does not add
            post-quantum signatures — that needs further proposals.{" "}
            <strong>BIP-361</strong>, proposed in April 2026, would phase out legacy
            signature types and push users toward post-quantum
            wallets.<C n={15} /> A BIP-360 co-author has estimated the full upgrade
            could take about seven years.<C n={14} /> Zcash took a different path:
            Ironwood notes are &ldquo;quantum-recoverable,&rdquo; so funds can be
            rescued after a future post-quantum switch, though the spec says this
            does not make the protocol post-quantum today; Zcash has targeted full
            post-quantum status around 2027.<C n={16} /><C n={17} />
          </p>

          <h2>What should Texas Bitcoin holders do now?</h2>
          <ul>
            <li>
              <strong>Never reuse addresses.</strong> A hashed address hides your
              public key until you spend; reuse leaves it exposed for a future
              quantum attacker.
            </li>
            <li>
              <strong>Keep node and wallet software current.</strong> AI-found
              bugs are now being disclosed faster, which also means attackers learn
              of them faster.
            </li>
            <li>
              <strong>Audit old coins.</strong> Large balances on early
              pay-to-public-key outputs or long-reused addresses are first in line;
              consider consolidating them to fresh addresses.
            </li>
            <li>
              <strong>Watch BIP-360 and BIP-361</strong> and plan to move coins
              once a post-quantum output type activates.
            </li>
            <li>
              <strong>Value verifiable supply.</strong> The Zcash episode is the
              case for an auditable ledger; privacy tools covered in our{" "}
              <Link href="/bitcoin-privacy-guide-texas">Bitcoin privacy field manual</Link>{" "}
              work without hiding the supply.
            </li>
          </ul>
          <p>
            For a state holding Bitcoin in the{" "}
            <Link href="/texas-strategic-bitcoin-reserve">Texas Strategic Bitcoin Reserve</Link>,
            the same questions apply at scale: which custodian keeps software
            current, and how the reserve&apos;s coins will migrate when Bitcoin
            adopts post-quantum outputs.
          </p>

          <h2>The honest counterweight</h2>
          <p>
            Both threats are easy to overstate. The Zcash flaw is a defense
            success: a responsible researcher found it with AI, reported it the
            same day, and it was fixed in five days with no confirmed theft. No
            real-world crypto theft has yet been conclusively traced to an
            AI-found bug, and the most dramatic AI exploit numbers come from
            simulations. On quantum, a 500,000-qubit estimate is a paper result
            that assumes error rates no machine has shown at that scale, and
            today&apos;s hardware is more than three orders of magnitude short.
            The accurate claim is narrower: AI has made bug-finding cheaper, so
            unaudited and un-updated code is riskier than before; and quantum
            gives Bitcoin years, not decades, to finish a migration it has only
            started.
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
            Project disclosures and advisories first, then research and trade
            reporting. This article was researched and drafted with the help of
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
