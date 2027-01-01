"use client";

import { useState, useSyncExternalStore } from "react";
import { computeMining, MINER_PRESETS, NETWORK_AS_OF } from "@/lib/mining-calculator";
import { baseline } from "@/lib/megawatt-experiment";
import { doubleOutput, labLinks, labRoute } from "@/lib/mining-lab";
import { compare, readTrial, startingTrial } from "@/lib/penny";
import { readScenario, type Scenario } from "@/lib/mining-scenario";
import { useMiningQuery, replaceMiningQuery } from "./use-mining-query";

const fmt = (value: number, digits = 2) => value.toLocaleString("en-US", { maximumFractionDigits: digits });
const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD" });
const button = "rounded-lg border border-border px-3 py-2 text-sm min-h-11 hover:border-star aria-pressed:border-star aria-pressed:text-star";
const link = "text-accent-soft underline underline-offset-4";
const storageKey = "texasbitcoin:lab:v1";
function subscribe(sync: () => void) {
  window.addEventListener("storage", sync);
  window.addEventListener("lab-save", sync);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("lab-save", sync);
  };
}
function snapshot() {
  try { return localStorage.getItem(storageKey) || ""; } catch { return ""; }
}
function SaveScenario({ path }: { path: string }) {
  const saved = useSyncExternalStore(subscribe, snapshot, () => "");
  const [error, setError] = useState(false);
  function save(value: string) {
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
      setError(false);
      window.dispatchEvent(new Event("lab-save"));
    } catch { setError(true); }
  }
  return <div className="mt-5 border-t border-border pt-4">
    <div className="flex flex-wrap items-center gap-3">
      <button className={button} disabled={saved === path} onClick={() => save(path)}>
        {saved === path ? "Saved on this device" : saved ? "Replace saved scenario" : "Save scenario on this device"}
      </button>
      {saved && saved !== path && <button className={link} onClick={() => replaceMiningQuery(labRoute + "?" + saved.split("?")[1])}>Restore saved scenario</button>}
      {saved && <button className={link} onClick={() => save("")}>Forget saved scenario</button>}
    </div>
    <p className="mt-2 text-xs text-muted" role="status">{error ? "Storage unavailable. Bookmark the scenario link instead." : "One optional save per browser. Scenario links include hardware costs, electricity rates and network inputs."}</p>
  </div>;
}

export function CalculatorFloorLink() {
  const scenario = readScenario(useMiningQuery());
  const href = labLinks(scenario, startingTrial(scenario)).floor;
  return <a className={link} href={href}>Compare fleets on one megawatt →</a>;
}

export function StoryLinks({ next = false }: { next?: boolean }) {
  const query = useMiningQuery();
  const { base, trial } = readTrial(query);
  const paths = labLinks(base, trial);
  return next
    ? <a className={link} href={query ? paths.floor : "/one-megawatt-experiment"}>Can fewer machines produce more hashrate? Try the One Megawatt Experiment →</a>
    : <a className={link} href={query ? paths.path : labRoute}>← Texas Bitcoin Mining Lab</a>;
}

function Challenges({ active }: { active: Scenario }) {
  const [index, setIndex] = useState(0);
  const [machine, setMachine] = useState(baseline);
  const [quantity, setQuantity] = useState(150);
  const [guess, setGuess] = useState("");
  const [answer, setAnswer] = useState("");
  const [rate, setRate] = useState(5);
  const test = doubleOutput(machine, quantity);
  const result = computeMining(active.inputs);
  const target = result.breakEvenRate * 100;
  const trial = { ...startingTrial(active), rate: rate / 100, credit: 0 };
  const change = compare(active, trial);
  const best = Math.abs(change.difference) < 0.005 ? "Tie" : change.difference > 0 ? "Pause" : "Keep mining";
  return <section aria-labelledby="challenges" className="my-12">
    <h2 className="font-display text-3xl" id="challenges">Three guided experiments</h2>
    <p className="my-3 text-sm text-muted">Try a decision and see the math. These practice controls leave your scenario unchanged.</p>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a challenge">
      {["01 · Double output", "02 · Break even", "03 · Switch off"].map((name,i) =>
        <button className={button} key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>)}
    </div>
    <div className="mt-4 space-y-4 rounded-xl border border-border bg-surface p-5 sm:p-7">
      {index === 0 ? <>
        <h3 className="font-display text-2xl">Twice the work on less than twice the power</h3>
        <p>Start with 150 S19 XPs at full uptime. They produce 21.15 PH/s on 454.725 kW. Reach at least {test.target} PH/s while staying below {test.limit} kW. Assume equal running hours and no extra cooling load.</p>
        <label className="block text-sm">Practice machine
          <select className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-background px-2" value={machine.id}
            onChange={e => setMachine(MINER_PRESETS.find(m => m.id === e.target.value)!)}>
            {MINER_PRESETS.map(m => <option value={m.id} key={m.id}>{m.name}</option>)}
          </select>
        </label>
        <label className="block">Machines · {quantity}
          <input className="block h-11 w-full accent-star" type="range" aria-label="Practice machine count" min="1" max="320" value={quantity} onChange={e => setQuantity(e.target.valueAsNumber)} />
        </label>
        <div role="status" className="space-y-3">
          {([["Hashrate", test.hash, test.target, "PH/s"], ["Power", test.power, test.limit, "kW"]] as const).map(([label,v,cap,unit]) =>
            <div key={label}><p className="text-sm tabular-nums">{label} · {fmt(v,3)} {unit}</p>
              <div className="relative mt-1 h-2 rounded-full bg-background">
                <div className="absolute left-3/4 -top-1 h-4 w-0.5 bg-foreground" />
                <div className={"h-full rounded-full " + (label === "Power" ? "bg-star" : "bg-teal-500")} style={{width: Math.min(100,75*v/cap) + "%"}} />
              </div></div>)}
          <p className="pt-2 font-semibold">{test.solved ? "Solved. You doubled output within the power limit." : test.power >= test.limit ? "Over the limit. Try a machine with fewer joules per terahash." : "Raise the hashrate to the marker while keeping power below its marker."}</p>
        </div>
      </> : !result.kwhDay ? <p>Your fleet is idle. Set positive uptime and less than 24 hours of curtailment in the calculator to try this challenge.</p> : index === 1 ? <>
        <h3 className="font-display text-2xl">At what rate does your fleet break even?</h3>
        <p>Your daily subsidy revenue after pool fees is {usd(result.grossRevenueDay - result.poolFeeDay)}. Divide by {fmt(result.kwhDay,4)} kWh and multiply by 100 to get cents per kWh.</p>
        <label className="block text-sm">Your estimate in cents per kWh
          <input className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-background px-3" type="number" min="0" step="any" value={guess} onChange={e => setGuess(e.target.value)} />
        </label>
        <p role="status" className="font-semibold">{guess === "" || Number(guess) < 0 ? "Enter a nonnegative rate to the nearest hundredth of a cent." :
          Math.abs(Number(guess) - target) <= 0.005 ? "Solved. Break-even is " + fmt(target,5) + "¢/kWh." :
          Number(guess) < target ? "Below break-even. Revenue still exceeds electricity costs." : "Above break-even. Electricity costs exceed revenue."}</p>
      </> : <>
        <h3 className="font-display text-2xl">Would you switch off?</h3>
        <p>Try an extra {fmt(trial.pause,4)} h of curtailment at a flat rate with no credit. Keep the rest of your fleet settings. Which schedule gives the higher daily operating result?</p>
        <label className="block">Practice rate · {rate}¢/kWh
          <input className="block w-full accent-star h-11" type="range" min={0} max={Math.max(12,Math.ceil(target)+1)} step="0.25" aria-label="Practice electricity rate" value={rate} onChange={e => {setRate(e.target.valueAsNumber); setAnswer("");}} />
        </label>
        <div className="flex flex-wrap gap-2">{["Keep mining","Pause","Tie"].map(a => <button className={button} key={a} aria-pressed={a === answer} onClick={() => setAnswer(a)}>{a}</button>)}</div>
        {answer && <p role="status"><strong>{answer === best ? "Solved." : "Try again."}</strong> A pause saves {usd(change.current.powerCostDay - change.paused.powerCostDay)} in power and gives up {usd(change.lost)} after pool fees. {best === "Tie" ? "The difference rounds to zero." : best + " for " + usd(Math.abs(change.difference)) + " more per day."}</p>}
      </>}
    </div>
  </section>;
}

export function MiningLab() {
  const query = useMiningQuery();
  const { base, trial, invalid } = readTrial(query);
  const { active, path, story, floor, calculator, penny } = labLinks(base, trial);
  const x = active.inputs;
  const result = computeMining(x);
  const name = MINER_PRESETS.find(m => m.id === active.machine)?.name ?? "Custom machine";
  const stages = [
    ["The Disappearing Bitcoin Mine", "Follow the machines through three Texas data center projects.", story],
    ["The One Megawatt Experiment", "Size a fleet under a 1 MW cap and compare equipment efficiency.", floor],
    ["From Megawatts to Money", "Edit the inputs, find the shutdown price and export a statement.", calculator],
    ["The Price of One Penny", "Change power and Bitcoin prices. Test a pause with optional credits.", penny],
  ];
  return <>
    <section className="my-8 rounded-xl border border-star/60 bg-surface p-5 sm:p-7" aria-label="Lab scenario">
      {invalid && <p role="alert">Some scenario settings were invalid. Check the restored inputs below.</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-star">{query ? "Your scenario" : "Starting scenario"} · {x.quantity} × {name}</h2>
        <a href={calculator} className={link}>Edit inputs</a>
      </div>
      <dl className="my-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {[["Site power",fmt(result.totalKw)+" kW"],["Average hashrate",fmt(x.hashrateTh*x.quantity*result.hours/24000,3)+" PH/s"],
          ["BTC per day",fmt(result.btcPerDay,8)],["Daily result",usd(result.netProfitDay)]].map(([label,value]) =>
          <div className="min-w-0 [overflow-wrap:anywhere]" key={label}><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 font-display text-xl tabular-nums">{value}</dd></div>)}
      </dl>
      <p className="text-sm leading-relaxed">{fmt(x.electricityRate*100,5)}¢/kWh · {fmt(result.hours,4)} running hours · {fmt(result.kwhDay)} kWh/day · {usd(x.network.btcPrice)} per BTC</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">Full-load site power and 24-hour average hashrate. Daily result subtracts electricity and pool fees from estimated subsidy revenue. No credits or fixed costs included. Network defaults dated {NETWORK_AS_OF}.</p>
      <SaveScenario path={path} />
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <a className={link} href={path}>Bookmarkable scenario link</a>
        {query && <a className={link} href={labRoute}>Use starting example</a>}
      </div>
    </section>
    <nav aria-label="Mining Lab experiences" className="grid gap-3 sm:grid-cols-2">
      {stages.map(([title,body,href],i) => <a key={title} href={href} className="group rounded-xl border border-border p-5 hover:border-star">
        <span className="flex justify-between text-sm text-star">0{i+1}<span aria-hidden="true">→</span></span>
        <span className="mt-3 block font-display text-2xl group-hover:text-accent-soft">{title}</span>
        <span className="mt-2 block text-sm leading-relaxed text-muted">{body}</span>
      </a>)}
    </nav>
    <Challenges key={path} active={active} />
  </>;
}
