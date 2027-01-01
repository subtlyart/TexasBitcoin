"use client";

import { labPath } from "@/lib/mining-lab";
import { useState } from "react";
import { csvDownload } from "@/lib/csv";
import { MINER_PRESETS, NETWORK_AS_OF, type CalcResult } from "@/lib/mining-calculator";
import { limits, reportRows, scenarioPath, statement, type Scenario } from "@/lib/mining-scenario";
import { pennyPath } from "@/lib/penny";
import { site } from "@/lib/site";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const cents = (n: number) => (n * 100).toLocaleString("en-US", { maximumFractionDigits: 5 }) + "¢/kWh";

export function MiningStatement({ scenario, result: r }: { scenario: Scenario; result: CalcResult }) {
  const [period, setPeriod] = useState(0);
  const [feedback, setFeedback] = useState({ url: "", manual: false });
  const url = site.url + scenarioPath(scenario);
  const x = scenario.inputs;
  const machine = MINER_PRESETS.find(m => m.id === scenario.machine);
  const difference = x.electricityRate - r.breakEvenRate;
  const periods = statement(r);
  const metrics = [
    ["Gross revenue", ...periods.map(p => usd(p.revenue))],
    ["Pool fees", ...periods.map(p => usd(p.pool))],
    ["Electricity", ...periods.map(p => usd(p.power))],
    ["Operating result", ...periods.map(p => usd(p.operating))],
    ["Margin", ...periods.map(p => p.marginPct == null ? "—" : p.marginPct.toFixed(2) + "%")],
    ["Energy (kWh)", ...periods.map(p => p.kWh.toLocaleString("en-US", { maximumFractionDigits: 2 }))],
    ["Bitcoin (BTC)", ...periods.map(p => p.btc.toFixed(8))],
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback({ url, manual: false });
    } catch {
      setFeedback({ url, manual: true });
    }
  }
  async function download() {
    const filename = "texasbitcoin-" + scenario.machine + "-statement.csv";
    const blob = await csvDownload(filename, reportRows(scenario, r, url)).blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }

  return <section aria-label="Operating statement" className="mt-6 space-y-5 border-t border-border pt-5">
    <h2 className="hidden font-display text-2xl print:block">TexasBitcoin · From Megawatts to Money</h2>
    <p className="font-semibold">{x.quantity.toLocaleString("en-US")} × {machine?.name ?? "Custom machine"} · {r.totalKw.toLocaleString("en-US", { maximumFractionDigits: 3 })} kW at full load · {Number(r.hours.toFixed(4))} h/day</p>
    <div className="rounded-xl border border-star/50 p-4" role="status">
      <h3 className="font-display text-xl">The shutdown price</h3>
      {r.kwhDay > 0 ? <>
        <p className="my-2 font-display text-3xl text-star">{cents(r.breakEvenRate)}</p>
        <p className="text-sm">At {cents(x.electricityRate)}, your rate is {Math.abs(difference) < 1e-10
          ? "at the modeled break-even point"
          : cents(Math.abs(difference)) + (difference < 0 ? " below" : " above") + " the modeled break-even rate"}.</p>
      </> : <p className="mt-2">Idle fleet · No shutdown price applies when daily consumption is zero.</p>}
      <p className="mt-2 text-sm text-muted">Divide daily subsidy revenue after pool fees by site kWh. Above that price, electricity alone exceeds the remaining revenue. Contract terms, demand charges and curtailment credits can change the decision.</p>
    </div>
    <div>
      <h3 className="mb-2 font-display text-2xl">Operating statement</h3>
      <label className="no-print mb-2 block text-sm md:hidden">Statement period
        <select className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-background px-3" value={period} onChange={e => setPeriod(Number(e.target.value))}>
          {periods.map((p,i) => <option key={p.period} value={i}>{p.period}</option>)}
        </select>
      </label>
      <div className="overflow-x-auto" role="region" aria-label="Operating results by period" tabIndex={0}>
        <table className="w-full whitespace-nowrap text-right text-sm tabular-nums">
          <thead><tr><th scope="col" className="text-left">USD unless noted</th>{periods.map((p,i) => <th className={i === period ? "p-2" : "hidden p-2 md:table-cell print:table-cell"} scope="col" key={p.period}>{p.period}</th>)}</tr></thead>
          <tbody>{metrics.map(([name, ...values]) => <tr key={name} className={"border-t border-border " + (name === "Operating result" ? "font-semibold text-star" : "")}>
            <th scope="row" className="py-2 pr-3 text-left font-medium">{name}</th>
            {values.map((value,i) => <td key={i} className={i === period ? "p-2" : "hidden p-2 md:table-cell print:table-cell"}>{value}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">{limits} Margin is undefined when gross revenue is zero. These estimates hold price and network conditions constant.</p>
    </div>
    <div className="space-y-2 text-sm">
      <h3 className="font-semibold">Scenario assumptions</h3>
      <p>{x.hashrateTh} TH/s and {x.watts} W per machine · {usd(x.hardwareCostUsd)} per unit · {x.poolFeePct}% pool fee · {x.electricityRate} USD/kWh</p>
      <p>{x.overheadPct}% of site power for cooling and support · {x.curtailedHours} hours curtailed per day · {x.uptimePct}% uptime during remaining hours</p>
      <p>{usd(x.network.btcPrice)} per BTC · {x.network.networkHashrateEh} EH/s network · {x.network.blockSubsidyBtc} BTC per block · {x.network.blocksPerDay} blocks/day</p>
      <p className="text-xs text-muted">Editable network inputs start from {NETWORK_AS_OF}. {machine && <a className="underline" href={machine.source}>Machine specification</a>}</p>
      <a href={url} className="hidden break-all text-xs print:block">{url}</a>
    </div>
    <div className="no-print">
      <a className="mb-3 block text-accent-soft underline" href={labPath(scenario)}>Use these inputs in the Mining Lab →</a>
      <a className="mb-4 inline-block text-accent-soft underline" href={pennyPath(scenario)}>The Price of One Penny · Test this fleet at different rates →</a>
      <div className="flex flex-wrap gap-2 text-sm [&_button]:min-h-11 [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:px-3">
        <button onClick={copy}>Copy scenario link</button>
        <button onClick={download}>Download statement CSV</button>
        <button onClick={() => window.print()}>Print report</button>
      </div>
      <p className="mt-2 text-xs text-muted" role="status">{feedback.url === url ? feedback.manual ? "Select the link to copy it manually." : "Scenario link copied." : "The link includes all entered values, including electricity and hardware costs."}</p>
      {feedback.manual && feedback.url === url && <textarea className="w-full bg-background p-2 text-xs" aria-label="Scenario URL" value={url} readOnly onFocus={e => e.target.select()} />}
    </div>
  </section>;
}
