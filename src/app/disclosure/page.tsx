import Link from "next/link";

export const metadata = {
  title: "How TexasBitcoin earns money",
  description: "What an Underwriter label means, when a referral earns a fee and who controls TexasBitcoin coverage.",
  alternates: { canonical: "/disclosure" },
};

export default function Disclosure() {
  return (
    <article className="prose-tx mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl">How TexasBitcoin earns money</h1>
      <p>Reading is free. Editors alone choose the questions, evidence, conclusions and corrections. Nobody can buy a ranking.</p>
      <h2>Underwriter</h2>
      <p>A supporter may pay a flat fee for a labeled acknowledgment. That buys no right to review, change or withdraw a story.</p>
      <h2>Referral fees</h2>
      <p>If you use a marked link or code, we may earn a fee. Look beside the link for the terms. We count clicks on our server by partner and page. We load no third-party advertising scripts or ad-network pixels.</p>
      <p>For proposed agreements see <Link href="/partners">underwriting and referrals</Link>.</p>
      <p>Read the <Link href="/disclaimer">full policy and list of pages kept free of placements</Link>.</p>
    </article>
  );
}
