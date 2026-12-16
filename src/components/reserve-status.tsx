import { ReserveCalculator } from "./reserve-calculator";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { changeRange, deployedUsd, ledger, modeledShares, quote, usd, valuation, valueRange } from "@/lib/reserve-ledger";
import { formatIsoDate } from "@/lib/money-law";

const link = "underline decoration-accent/50 underline-offset-[3px] hover:text-accent-soft";
const reserve = "/texas-strategic-bitcoin-reserve";
const procurement = ledger.stages.find(s => s.id === "rfp")!;
const direct = ledger.stages.find(s => s.id === "direct")!;
const report = ledger.reporting;
const compact = (n: number) => "$" + n / 1e6 + "M";

const scale = Math.max(deployedUsd, valuation.high_usd);
const width = (value: number) => `${100 * value / scale}%`;
const signed = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2, signDisplay: "exceptZero",
});
const paperChange = [valuation.low_usd, valuation.high_usd]
  .map(value => signed.format(value - deployedUsd)).join(" to ");

export function ReserveStatus({ hero = false }: { hero?: boolean }) {
  const figures = [
    ["Appropriated", compact(ledger.funds.appropriated_usd), ledger.funds.source_url],
    ["Reported cost", "≈" + compact(deployedUsd), quote.deployment_url],
    ["Est. market value", valueRange, reserve + "#market-value"],
    ["Change vs. cost", changeRange, reserve + "#market-value"],
  ];
  return (
    <aside aria-label="Reserve status" className="my-6 rounded-xl border border-border bg-surface px-4 py-5 tabular-nums sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-semibold">
          <Link href={reserve} className="hover:text-accent-soft">Reserve status</Link>
        </h2>
        <p className="text-xs text-muted">IBIT close · <a className={link} href={quote.source_url}>${quote.close_usd.toFixed(2)}</a> · {formatIsoDate(quote.as_of)}</p>
      </div>
      {hero ? (
        <figure className="my-4">
          <Link href={reserve + "#market-value"} className="inline-block font-display text-6xl font-semibold text-accent-soft hover:underline focus-visible:outline-2 sm:text-[4rem]">
            {changeRange.split(" to ")[0]}
          </Link>
          <figcaption className="mt-1 text-sm text-muted">
            Estimated change vs. cost, {formatIsoDate(quote.as_of)} close · low end
          </figcaption>
        </figure>
      ) : (
        <>
          <dl className="my-4 grid grid-cols-2 gap-y-4 border-y border-border py-4 md:grid-cols-4">
            {figures.map(([label, value, href], i) => (
              <div key={label} className="even:border-l even:pl-3 md:not-first:border-l md:not-first:pl-5">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className={"mt-1 font-display text-lg font-semibold sm:text-2xl lg:text-3xl " + (i === 2 ? "text-accent-soft" : "")}>
                  <a className="hover:underline" href={href}>{value}</a>
                </dd>
              </div>
            ))}
          </dl>
          <figure className="mb-4">
            <figcaption className="text-sm">
              Estimated paper gain or loss <strong className="whitespace-nowrap text-accent-soft">{paperChange}</strong>
            </figcaption>
            <div aria-hidden="true" className="mt-2 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 text-xs text-muted">
              Cost
              <div className="h-2 bg-surface-2"><div className="h-full bg-muted" style={{ width: width(deployedUsd) }} /></div>
              Value
              <div className="flex h-2 bg-surface-2">
                <div className="bg-accent" style={{ width: width(valuation.low_usd) }} />
                <div className="bg-accent-soft" style={{ width: width(valuation.high_usd - valuation.low_usd) }} />
              </div>
            </div>
          </figure>
        </>
      )}
      <p className={hero ? "text-xs leading-relaxed text-muted" : "text-sm leading-relaxed text-muted"}>
        {hero ? `Estimated range: ${changeRange}. ` : "The end segment spans the estimated range. "}
        This assumes Texas kept its <Link className={link} href="/texas-bitcoin-glossary#term-etf-placeholder">ETF placeholder</Link> shares.{" "}
        <Link className={link} href={reserve + "#market-value"}>See the calculation</Link>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        <a href={procurement.source_url} className={link}>Custody RFP</a> · {procurement.summary}{" "}
        <a className={link} href={direct.source_url}>{direct.title}</a> · {direct.state === "upcoming" ? "Target" : direct.state}.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        <Link className={link} href="/texas-bitcoin-reserve-report">Biennial report</Link> · {report.status} as of {formatIsoDate(report.last_verified)}. Deadline{" "}
        <a className={link} href={report.source_url}>{formatIsoDate(report.due)} ({report.statute})</a>.
        {" "}The holdings snapshot dates to {formatIsoDate(report.snapshot_date)}{ledger.funds.tranches.every(t => t.date > report.snapshot_date) ? ", before the reported purchases" : ""}.
        {report.status === "published" && <> <a href={report.filing_url} className={link}>Read the filing</a></>}
      </p>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-sm">
        <Link className="inline-flex items-center gap-1 font-medium text-accent-soft hover:underline" href={reserve + "#reserve-ledger"}>
          Reserve ledger <ArrowUpRight size={16} />
        </Link>
        <details className="text-muted">
          <summary className="cursor-pointer text-xs hover:text-foreground">Sources · Price verified {formatIsoDate(quote.last_verified)}</summary>
          <ul className="mt-3 space-y-2">
            {hero && <li><a className={link} href={ledger.funds.source_url}>Appropriation · {usd(ledger.funds.appropriated_usd)}</a></li>}
            <li><a className={link} href={ledger.structure.source_url}>{ledger.structure.title}</a> · {ledger.structure.summary}</li>
            <li><a className={link} href={quote.deployment_url}>Comptroller RFP §1.2</a> · <a className={link} href={quote.history_url}>Nasdaq trading ranges</a></li>
            {ledger.funds.tranches.map(t => <li key={t.date}>{formatIsoDate(t.date)} · about {usd(t.amount_usd)} · <a className={link} href={t.source_url}>{t.source_label}</a></li>)}
            <li>Report {report.status} as of {formatIsoDate(report.last_verified)}. Holdings snapshot dated {formatIsoDate(report.snapshot_date)}. {report.summary}</li>
            {ledger.stages.filter(s => ["enacted", "committee"].includes(s.id)).map(s =>
              <li key={s.id}>{s.date} · <a className={link} href={s.source_url}>{s.title}</a></li>)}
            <li>{ledger.office.date} · <a className={link} href={ledger.office.source_url}>{ledger.office.summary}</a></li>
          </ul>
        </details>
      </div>
    </aside>
  );
}

export function ReserveValue() {
  return (
    <section id="market-value" className="my-10 scroll-mt-28 space-y-4 leading-relaxed">
      <h2 className="font-display text-3xl font-semibold">How does the IBIT position compare with cost?</h2>
      <p>If Texas kept both reported purchases, the shares were worth roughly {valueRange} at the {formatIsoDate(quote.as_of)} close. That puts the estimated paper change at {paperChange}. A sale record would be needed to establish a realized gain or loss.</p>
      <p>The <a className={link} href={quote.deployment_url}>Comptroller’s solicitation (§1.2)</a> confirms the {usd(deployedUsd)} went into the iShares Bitcoin Trust (IBIT). We lack a verified current share count. The ledger reports a price for the first purchase, but the calculation uses the same method for both dates. We model each purchase using <a className={link} href={quote.history_url}>Nasdaq’s daily highs and lows</a>.</p>
      <ul className="list-disc space-y-2 pl-5">
        {quote.trading_ranges.map(r => {
          const t = ledger.funds.tranches.find(t => t.date === r.date)!;
          return <li key={r.date}><a className={link} href={t.source_url}>{formatIsoDate(t.date)} · about {usd(t.amount_usd)}</a>. IBIT traded between ${r.low.toFixed(2)} and ${r.high.toFixed(2)}.</li>;
        })}
      </ul>
      <p>Divide each purchase by that day’s high for the fewest shares or its low for the most. Add the two share counts and multiply by the <a className={link} href={quote.source_url}>iShares closing price of ${quote.close_usd.toFixed(2)}</a>. Compared with reported cost, that gives {changeRange}. This illustration ignores trading costs and assumes no other transactions.</p>
      <ReserveCalculator shares={modeledShares} close={quote.close_usd} date={formatIsoDate(quote.as_of)} cost={deployedUsd} />
      <p>A price move alone tells us nothing about a breach. Claims about an AI-assisted attack need evidence of the affected system and a link to these holdings. See the <Link className={link} href="/ai-quantum-bitcoin-security-texas">Bitcoin security review</Link>.</p>
      <p>The <a className={link} href={report.source_url}>{report.statute} reporting rule</a> puts the first holdings snapshot on {formatIsoDate(report.snapshot_date)}, before either purchase. Read the <Link className={link} href="/texas-bitcoin-reserve-report">report guide</Link> for what else to look for.</p>
    </section>
  );
}
