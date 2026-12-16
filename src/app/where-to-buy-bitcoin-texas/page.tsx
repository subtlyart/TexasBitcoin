import Link from "next/link";
import { PartnerTable } from "@/components/partner";
import { jsonLd } from "@/lib/json-ld";

const path = "/where-to-buy-bitcoin-texas";
export const metadata = {
  title: "Where to buy bitcoin in Texas | Compare a $100 quote",
  description: "Compare exchange quotes in satoshis per dollar after fees. Work through a $100 purchase and see what reaches your wallet.",
  alternates: { canonical: path },
};

const examples = [0, 1, 2].map(fee => ({
  name: `$${fee} fee`,
  sats: (100 - fee) * 100_000_000 / 100_000,
}));

export default function CompareBitcoin() {
  const list = {
    "@context": "https://schema.org", "@type": "ItemList",
    name: "Illustrative $100 bitcoin quotes",
    itemListElement: examples.map(({ name, sats }, i) => ({
      "@type": "ListItem", position: i + 1, name: `${name} · ${sats / 100} sats per dollar`,
    })),
  };
  return (
    <article className="prose-tx mx-auto max-w-3xl px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <h1 className="font-display text-4xl">Where to buy bitcoin in Texas</h1>
      <p>Start with an exchange that serves your Texas address and allows withdrawals to your own wallet. Ask for a $100 quote. Compare the bitcoin you can withdraw for that same $100, including the purchase fee, spread and withdrawal charge.</p>
      <p>The <a href="https://dob.texas.gov/sites/default/files/files/consumer-information/sm1037.pdf">Texas Department of Banking’s Memo 1037</a> explains how the state evaluates virtual currency businesses. Check the legal entity in the account agreement before comparing prices.</p>
      <h2>What does $100 buy after fees?</h2>
      <p>Use the <Link href="/buy-and-hold-bitcoin-texas#first-purchase">first-purchase guide</Link> and its illustrative price of $100,000 per bitcoin. Hold the price fixed and deduct the fee from the $100. Assume no spread or withdrawal charge for this calculation.</p>
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="pb-3 text-left">Illustrative $100 bitcoin quotes</caption>
        <thead><tr><th scope="col">Fee</th><th scope="col">Net BTC</th><th scope="col">Sats per dollar</th></tr></thead>
        <tbody>{examples.map(({ name, sats }) => <tr className="border-t border-border" key={name}>
          <th scope="row" className="py-3">{name}</th><td>{(sats / 100_000_000).toFixed(5)}</td><td>{sats / 100}</td>
        </tr>)}</tbody>
      </table>
      <p>A $1 fee leaves $99 to buy 99,000 satoshis. Divide by the full $100 spent to get 990 sats per dollar. If withdrawal costs another 2,000 sats, the wallet gets 97,000, or 970 per dollar.</p>
      <h2>What the fee leaves out</h2>
      <p>An exchange with a zero fee can quote a higher price. Use the final amount on the confirmation screen. Keep the <Link href="/bitcoin-taxes-texas#receipt">receipt and cost basis</Link> alongside the withdrawal record.</p>
      <h2>Exchange listings</h2>
      <PartnerTable path={path} />
    </article>
  );
}
