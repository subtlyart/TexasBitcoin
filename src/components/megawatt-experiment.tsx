"use client";

import { floorContext, labPath } from "@/lib/mining-lab";
import { scenarioPath } from "@/lib/mining-scenario";
import { useMiningQuery, replaceMiningQuery } from "./use-mining-query";
import { MINER_PRESETS, type MinerPreset } from "@/lib/mining-calculator";
import { baseline, defaults, fleet, floorPath, readFloor, upgrade, timeline } from "@/lib/megawatt-experiment";

const controls = [
  ["rate", "Electricity rate", 30, 0.5, "¢/kWh"],
  ["overhead", "Cooling & support", 40, 1, "% of site power"],
  ["uptime", "Uptime outside curtailment", 100, 1, "%"],
  ["curtailment", "Full curtailment", 24, 1, " h/day"],
] as const;

const fmt = (x: number, digits = 2) => x.toLocaleString("en-US", { maximumFractionDigits: digits });
const money = (x: number) => x.toLocaleString("en-US", { style: "currency", currency: "USD" });
const short = (m: MinerPreset) => m.name.replace("Bitmain Antminer ", "");

function Floor({ machine, settings, reference }: {
  machine: MinerPreset; settings: typeof defaults; reference?: boolean;
}) {
  const plan = fleet(machine, settings);
  const color = reference ? "text-star" : "text-teal-300";
  return <article data-floor={machine.id} className="min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-6">
    <p className={"text-xs font-semibold uppercase tracking-widest " + color}>{reference ? "01 · Reference" : "02 · Your fleet"}</p>
    <h3 className="my-2 font-display text-2xl">{short(machine)}</h3>
    <p className="text-sm">{machine.hashrateTh} TH/s · {fmt(machine.watts)} W · {machine.efficiency} J/TH</p>
    <svg viewBox="0 0 320 131" role="img" aria-label={plan.count + " installed miners"} className={"my-5 block w-full " + color}>
      <title>{plan.count + " installed " + short(machine) + " machines under a one-megawatt limit"}</title>
      {Array.from({ length: 330 }, (_, i) => {
        const col = i % 30, row = Math.floor(i / 30);
        return <rect key={i} x={col * 10 + Math.floor(col / 10) * 9 + 2} y={row * 12 + 1}
          width="7" height="9" rx="1.3" fill="currentColor" opacity={i < plan.count ? 1 : 0.12} />;
      })}
    </svg>
    <p className="text-sm text-muted">{plan.count} machines · {fmt(plan.siteKW)} kW at full load</p>
    <p className={"mt-1 font-display text-4xl tabular-nums " + color}>{fmt(plan.rated, 3)} <span className="text-xl">PH/s</span></p>
    <p className="text-xs uppercase tracking-widest text-muted">Rated hashrate</p>
    <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm tabular-nums">
      {[["24-hour average", fmt(plan.average, 3) + " PH/s"], ["Daily energy", fmt(plan.kWh, 1) + " kWh"], ["Daily electricity", money(plan.cost)]].map(([label,value]) =>
        <div key={label} className="flex flex-wrap justify-between gap-1"><dt className="text-muted">{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <p className="mt-4 text-xs leading-relaxed text-muted">{machine.basis} <a href={machine.source} className="text-accent-soft underline">Specification</a></p>
  </article>;
}

export function MegawattExperiment() {
  const query = useMiningQuery();
  const { machine, settings, invalid } = readFloor(query);
  const { plan, back, adjusted, suffix } = floorContext(query, machine, settings);
  const setMachine = (m: MinerPreset) => replaceMiningQuery(floorPath(m, settings) + suffix);
  const setSettings = (next: typeof defaults) => replaceMiningQuery(floorPath(machine, next) + suffix);
  const a = fleet(baseline, settings), b = fleet(machine, settings);
  const delta = (b.rated / a.rated - 1) * 100;
  return <section className="my-10" aria-labelledby="floor-heading">
    {invalid && <p role="alert">Incomplete floor link. Showing the starting comparison.</p>}
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="scroll-mt-24 font-display text-3xl" id="floor-heading">Two floors. One power limit.</h2>
      <label className="grid w-full gap-1 text-sm sm:w-80">Comparison machine
        <select className="min-h-11 rounded-lg border border-border bg-surface px-3" value={machine.id}
          onChange={e => setMachine(MINER_PRESETS.find(m => m.id === e.target.value)!)}>
          {MINER_PRESETS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </label>
    </div>
    <p className="my-3 text-sm text-muted">Each bright tile represents one installed machine. The two floors are alternative uses of the same megawatt. Dim tiles are empty.</p>
    <div className="grid gap-4 md:grid-cols-2">
      <Floor machine={baseline} settings={settings} reference />
      <Floor machine={machine} settings={settings} />
    </div>
    <p role="status" className="my-5 border-l-2 border-star pl-4 text-lg">
      {delta === 0 ? "Both fleets have the same rated hashrate." : short(machine) + " delivers " + fmt(Math.abs(delta), 1) + "% " + (delta > 0 ? "more" : "less") + " rated hashrate than the S19 XP fleet."}
      {" "}{b.hours === 0 ? "Both floors are idle. No electricity use is modeled." :
        "Over " + fmt(b.hours) + " operating hours, the difference in electricity cost is " + money(Math.abs(a.cost - b.cost)) + " per day."}
    </p>
    <div className="rounded-xl border border-border p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl">Change the Texas power scenario</h3>
        <button className="min-h-11 text-sm text-accent-soft underline" onClick={() => replaceMiningQuery(suffix ? floorPath(upgrade, defaults) + suffix : "/one-megawatt-experiment")}>Reset experiment</button>
      </div>
      <div className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        {controls.map(([key,label,max,step,unit]) => <label key={key} className="block text-sm">
          <span className="flex flex-wrap justify-between gap-1">{label}<strong className="text-star">{settings[key]}{unit}</strong></span>
          <input type="range" aria-label={label} aria-valuetext={settings[key] + unit} min={0} max={max} step={step} value={settings[key]}
            onChange={e => setSettings({ ...settings, [key]: e.target.valueAsNumber })} className="h-10 w-full accent-star" />
        </label>)}
      </div>
      <p className="text-sm leading-relaxed text-muted">Try four hours of curtailment. The machines stay installed while the daily average falls. Changing the rate alone changes the bill. The starting 4.5¢/kWh is an illustrative contract rate.</p>
    </div>
    <div className="mt-6">
      {adjusted && <p className="mb-3 text-sm text-muted">This floor fits whole machines under 1 MW. Custom machines use the S21 XP preset initially. Settings use the nearest supported slider values. Changing models uses that model’s example purchase price.</p>}
      {back && <a className="mb-3 block text-accent-soft underline" href={back}>Return to original lab scenario</a>}
      <a className="mb-3 block text-accent-soft underline" href={labPath(plan)}>Use this floor in the Mining Lab →</a>
      <a className="inline-block rounded-lg bg-star px-4 py-3 font-semibold text-black" href={scenarioPath(plan)}>From Megawatts to Money →</a>
      <p className="mt-2 text-sm text-muted">Open the calculator with {b.count} × {short(machine)}, the selected rate, cooling, uptime and curtailment. You can share or export the full statement there.</p>
    </div>
    <h2 className="mt-10 font-display text-3xl">The efficiency timeline</h2>
    <p className="my-3 text-sm leading-relaxed">Select a Bitmain specification to load that machine above. Dates show when Bitmain created each sheet. Shorter bars mean fewer joules per terahash. Hydro and air models use different cooling and test temperatures.</p>
    <ol className="divide-y divide-border">
      {timeline.map(({date, machine: m}) => <li key={m.id}>
        <button className="grid w-full grid-cols-[1fr_auto] items-center gap-3 rounded-lg px-2 py-3 text-left text-sm aria-pressed:bg-surface sm:grid-cols-[170px_1fr_100px]"
          aria-pressed={m.id === machine.id} onClick={() => setMachine(m)}>
          <span><span className="block text-xs text-muted">{date}</span>{short(m)}</span>
          <span className="col-span-2 row-start-2 h-2 rounded-full bg-surface sm:col-span-1 sm:col-start-2 sm:row-start-1">
            <span className={"block h-full rounded-full " + (machine.id === m.id ? "bg-teal-300" : "bg-star")} style={{ width: m.efficiency / 22 * 100 + "%" }} />
          </span>
          <span className="text-right tabular-nums">{m.efficiency} J/TH</span>
        </button>
      </li>)}
    </ol>
    <p className="mt-4 text-sm">{short(machine)} · {b.count} machines · {fmt(b.rated, 3)} PH/s rated. <a className="text-accent-soft underline" href="#floor-heading">View the floor ↑</a></p>
  </section>;
}
