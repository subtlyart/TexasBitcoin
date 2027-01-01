import { baseline, fleet, upgrade } from "@/lib/megawatt-experiment";

export function MiningLabFeature() {
  const b = fleet(upgrade);
  return <section aria-label="Texas Bitcoin Mining Lab" className="mx-auto max-w-6xl px-5 py-10">
    <a href="/mining-lab" className="group grid items-center gap-7 rounded-2xl border border-star/50 bg-card p-6 hover:border-star sm:grid-cols-[1.25fr_1fr] sm:p-9">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-star">Texas Bitcoin Mining Lab</p>
        <h2 className="my-3 font-display text-3xl font-semibold tracking-tight">How does a megawatt become bitcoin?</h2>
        <p className="text-sm text-muted">Build a fleet, find its break-even rate and decide when to switch off.</p>
        <span className="mt-5 block font-semibold text-accent-soft group-hover:underline">Enter the Mining Lab →</span>
      </div>
      <div className="space-y-3 text-sm">
        {[baseline, upgrade].map(m => {
          const f = fleet(m);
          return <div key={m.id}>
            <p className="mb-1 flex flex-wrap justify-between gap-2"><span>{f.count} × {m.name.replace("Bitmain Antminer ", "")}</span><span>{f.rated} PH/s</span></p>
            <div className="h-2 rounded-full bg-border"><div className={"h-2 rounded-full " + (m.id === baseline.id ? "bg-star" : "bg-teal-500")} style={{ width: f.rated / b.rated * 100 + "%" }} /></div>
          </div>;
        })}
        <p className="text-xs text-muted">Rated hashrate under a 1 MW limit, before extra cooling.</p>
      </div>
    </a>
  </section>;
}
