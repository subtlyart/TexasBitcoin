import Link from "next/link";

export const metadata = {
  title: "Underwriting and referrals",
  description: "Available acknowledgments, referral terms, editorial limits and how to contact TexasBitcoin.",
  alternates: { canonical: "/partners" },
};

export default function Partners() {
  return (
    <article className="prose-tx mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl">Underwriting and referrals</h1>
      <p>A flat fee buys a labeled Underwriter acknowledgment. A separate referral agreement may pay us when a reader uses a disclosed link or code. Neither arrangement buys a ranking, a quote or a say in publication.</p>
      <h2>What we consider</h2>
      <ul>
        <li>One exchange row in the first-purchase guide and exchange listings in the fee comparison.</li>
        <li>One recordkeeping reference in the tax guide and a payment tool in the merchant guide.</li>
        <li>Operator listings in the Texas gambling guide, subject to a Texas-specific review.</li>
      </ul>
      <p>These are proposed locations. We check the Texas record and fee terms before listing a partner. We can pause a listing when terms change.</p>
      <p>Read the <Link href="/disclaimer">editorial limits</Link> and <Link href="/disclosure">reader disclosure</Link>. Send the Texas record, proposed terms and contact details to <a href="mailto:texasbitcoin@protonmail.com">texasbitcoin@protonmail.com</a>.</p>
    </article>
  );
}
