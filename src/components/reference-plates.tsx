import { MechanicsDiagram } from "./mechanics-diagram";
import type { ReactNode } from "react";

type Row = { label: string; detail: string; bar?: number };

function Plate({ id, title, rows, caption }: {
  id: string; title: string; rows: Row[]; caption: ReactNode;
}) {
  const barMax = Math.max(0, ...rows.map(row => row.bar ?? 0));
  const height = rows.length * 60 + 4;
  return (
    <figure className="reference-plate" id={id}>
      <h3>{title}</h3>
      <svg role="img" width="320" height={height} viewBox={`0 0 320 ${height}`}
        aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}>
        <title id={id + "-title"}>{title}</title>
        <desc id={id + "-desc"}>{rows.map(r => r.label + ". " + r.detail).join(". ")}</desc>
        <line x1="2" x2="2" y1="12" y2={height - 48} stroke="currentColor" />
        {rows.map(({label, detail, bar}, i) => (
          <g key={label} transform={`translate(2 ${i * 60 + 12})`}>
            <path d="M0 0h10" stroke="currentColor" />
            <text x="17" y="5" fontSize="16" fontWeight="650">{label}</text>
            <text x="17" y="25" fontSize="15">{detail}</text>
            {bar !== undefined && <g>
              <rect x="17" y="33" width={barMax} height="6" opacity=".18" />
              <rect x="17" y="33" width={bar} height="6" />
            </g>}
          </g>
        ))}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ClaimPlate() {
  return <Plate id="claim-path" title="Who can move the bitcoin?" rows={[
    {label: "Platform interest account", detail: "Terms may permit repledging assets."},
    {label: "Spot ETF share · IBIT", detail: "The holder owns shares in the trust."},
    {label: "Direct bitcoin", detail: "Signing keys authorize a transfer."},
  ]} caption={<>An individual can hold the keys. The reserve can contract with a qualified custodian. Direct holdings and personal control of keys are separate questions. <a href="https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00021F.htm">SB 21</a> · <a href="https://ssb.texas.gov/sites/default/files/2024-07/ENF_24_CDO_1885.pdf">Texas Securities Board order</a></>} />;
}

export function PurchasePlate() {
  const prices = [100000, 50000, 100000];
  return <Plate id="fixed-purchases" title="Bitcoin received per $100 purchase" rows={prices.map((price, i) => ({
    label: `Purchase ${i + 1} · $${price.toLocaleString("en-US")}/BTC`,
    detail: `${(100 / price).toFixed(3)} BTC received`,
    bar: (100 / price) * 120000,
  }))} caption="Illustrative prices from the worked example. Total paid ÷ bitcoin received = $300 ÷ 0.004 BTC = $75,000/BTC, before fees." />;
}

export function GridPlate() {
  return <figure className="reference-plate" id="grid-dispatch">
    <h3>From generation to demand</h3>
    <p>Generators supply power. ERCOT dispatch balances supply and demand.</p>
    <dl className="mt-4 grid gap-4 sm:grid-cols-2">
      <div className="border-l-2 border-border pl-3"><dt className="font-semibold">Surplus · low local price</dt><dd>Mines and homes both draw power.</dd></div>
      <div className="border-l-2 border-border pl-3"><dt className="font-semibold">Peak stress · high local price</dt><dd>Mines can pause. Homes still draw power.</dd></div>
    </dl>
    <figcaption>Curtailment reduces consumption. Payment for contracted response depends on the service agreement. <a href="https://www.ercot.com/files/docs/2023/03/27/December-2022-Cold-Weather-Operations-Public-Report.pdf">ERCOT cold-weather operations report</a></figcaption>
  </figure>;
}

export function PaymentPlate() {
  return <figure className="reference-plate" id="merchant-settlement">
    <h3>How a merchant invoice settles</h3>
    <MechanicsDiagram id="merchant-rails" title="Two ways to settle an invoice"
      description="BTCPay Server issues the invoice. Customers can pay on-chain or through funded Lightning channels."
      root="BTCPay Server issues the invoice"
      branches={[
        ["On-chain payment", "A transaction confirms in a block."],
        ["Lightning payment", "Uses funded payment channels."],
      ]} />
    <figcaption>BTCPay supplies the invoice software. The customer pays over the base layer or Lightning. <a href="https://docs.btcpayserver.org/">BTCPay Server documentation</a></figcaption>
  </figure>;
}
