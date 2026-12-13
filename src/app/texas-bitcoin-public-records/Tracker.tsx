import { cases } from "./tracker";

export default function Tracker() {
  return (
    <aside aria-labelledby="tracker" className="mb-8">
      <h2 id="tracker" className="my-4 scroll-mt-24 font-display text-3xl font-semibold">Texas Bitcoin Taxpayer Accountability Tracker</h2>
      <p>How much tax relief did counties approve, and what did residents get in return? These rates apply to different projects. The dollar impact depends on eligible value, tax rates and any payments back to the county.</p>
      <div className="my-5 grid gap-4 sm:grid-cols-2">
        {cases.map(c => (
          <div key={c.county} className="rounded-lg border border-border bg-surface p-5">
            <h3 className="font-display text-2xl font-semibold">{c.county} County</h3>
            <p className="text-sm text-muted">{c.project}</p>
            <p className="mt-5 font-semibold"><span className="text-3xl text-accent-soft">{c.percent}%</span> for {c.years} years from {c.start}</p>
            <p className="mt-1 text-sm text-muted">{c.terms}</p>
            <dl className="my-4 text-sm">
              {[
                ["Job target (full-time equivalents)", c.jobs ?? "Terms unknown"],
                ["Verified site jobs (FTE)", c.actualFte ?? "Unverified"],
                ["Verified tax relief (USD)", c.reliefUsd ?? "Unverified"],
                ["Compliance", c.compliance],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-border py-2">
                  <dt className="text-muted">{label}</dt><dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <a className="text-sm text-accent-soft underline underline-offset-4" href={c.source}>{c.basis} ↗</a>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-semibold">What would verify this?</summary>
              <p className="mt-2 leading-relaxed">{c.next}</p>
            </details>
          </div>
        ))}
      </div>
      <a download href="/texas-bitcoin-public-records/tracker.csv" className="text-accent-soft underline underline-offset-4">Download county comparison (CSV)</a>
      <p className="mt-2 text-sm text-muted">Reviewed December 13, 2026. Blank fields indicate missing evidence. An unverified result tells us neither how many people were hired nor whether a company met its obligations.</p>
    </aside>
  );
}
