import { PaymentPlate } from "@/components/reference-plates";
import Link from "next/link";

// Newcomer & Local Merchant Quickstart: a neutral, side-by-side comparison of
// the three common ways to hold or accept Bitcoin. No brands are recommended;
// the open-source projects named are reference implementations, linked to
// their own documentation. Not advice. See /disclaimer.

const rows: { label: string; onchain: string; lightning: string; btcpay: string }[] = [
  {
    label: "What it is",
    onchain: "A wallet whose keys you hold, paying and receiving on Bitcoin's base layer.",
    lightning: "A payment layer on top of Bitcoin for small, near-instant payments that settle back to the base layer.",
    btcpay: "Open-source payment-processing software a merchant runs (or has hosted) to take on-chain and Lightning payments into their own wallet.",
  },
  {
    label: "Best fit",
    onchain: "Savings and larger, less frequent payments.",
    lightning: "Everyday small amounts: tips, coffee, a meetup tab.",
    btcpay: "A shop or market stall that wants invoices, a point-of-sale screen, and no middleman holding funds.",
  },
  {
    label: "Who holds the keys",
    onchain: "You. Lose the backup words and the coins are gone.",
    lightning: "Depends on the wallet: self-custodial Lightning wallets exist, but many easy ones are custodial.",
    btcpay: "The merchant, if self-hosted. A third-party host runs the server but should not hold the keys.",
  },
  {
    label: "Settlement time",
    onchain: "About 10 minutes per block; larger amounts often wait for several confirmations.",
    lightning: "Seconds.",
    btcpay: "Either, depending on which rail the customer pays with.",
  },
  {
    label: "Costs & trade-offs",
    onchain: "Network fees rise with demand; tiny payments can be uneconomic.",
    lightning: "Very low fees; channel and liquidity management add complexity.",
    btcpay: "No processor fee for the software itself; a server or host and some setup time instead.",
  },
];

export function MerchantQuickstart() {
  return (
    <section aria-labelledby="quickstart" className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Reference</p>
      <h2 id="quickstart" className="mt-2 font-display text-2xl font-semibold tracking-tight">
        Newcomer &amp; local merchant quickstart
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Three common ways to hold or accept Bitcoin, compared plainly. Nothing
        here is a product recommendation or financial advice, and we take no
        referral fees. Under Texas&apos;s{" "}
        <Link href="/what-texas-law-says-about-bitcoin" className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft">
          Memo 1037
        </Link>
        , accepting Bitcoin for your own goods generally does not by itself
        require a Texas money-transmission license, but selling Bitcoin for
        cash to the public as a business is federal{" "}
        <Link href="/texas-bitcoin-case-tracker" className="underline decoration-accent/30 underline-offset-2 hover:text-accent-soft">
          § 1960
        </Link>{" "}
        territory.
      </p>
      <PaymentPlate />
      <div className="mt-5 space-y-4 lg:hidden">
        {rows.map(row => (
          <section key={row.label} className="border-t border-border pt-3">
            <h3 className="font-semibold">{row.label}</h3>
            <dl className="mt-2 space-y-2 text-sm">
              {([["On-chain", row.onchain], ["Lightning", row.lightning], ["BTCPay Server", row.btcpay]] as const).map(([label, value]) => (
                <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="mt-5 hidden lg:block">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-2">
              <th scope="col" className="w-36 py-2 pr-4 font-semibold"><span className="sr-only">Aspect</span></th>
              <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Self-custody (on-chain)</th>
              <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Lightning wallet</th>
              <th scope="col" className="py-2 font-semibold text-foreground">Self-hosted processor (e.g. BTCPay Server)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-border align-top last:border-0">
                <th scope="row" className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-accent">{r.label}</th>
                <td className="py-3 pr-4 leading-relaxed text-muted">{r.onchain}</td>
                <td className="py-3 pr-4 leading-relaxed text-muted">{r.lightning}</td>
                <td className="py-3 leading-relaxed text-muted">{r.btcpay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-2">
        Project documentation:{" "}
        <a href="https://bitcoin.org/en/choose-your-wallet" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent-soft">bitcoin.org wallet guide</a>
        {" · "}
        <a href="https://lightning.network/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent-soft">Lightning Network</a>
        {" · "}
        <a href="https://docs.btcpayserver.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent-soft">BTCPay Server docs</a>
        {" · "}
        Terms defined in the{" "}
        <Link href="/texas-bitcoin-glossary" className="underline hover:text-accent-soft">glossary</Link>.
      </p>
    </section>
  );
}
