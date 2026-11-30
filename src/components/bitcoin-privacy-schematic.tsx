import type { ReactNode } from "react";
import { EditorialGraphic, graphicCard, graphicLabel } from "@/components/editorial-graphic";

function Boundary({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 border border-dashed border-[color:var(--graphic-warning)]! p-2.5 text-sm leading-snug text-[var(--graphic-warning)]">
      {children}
    </p>
  );
}

const protocol = "break-words font-mono text-[0.85em] font-semibold";

export function BitcoinPrivacySchematic({ date }: { date: string }) {
  return (
    <EditorialGraphic id="bitcoin-privacy-schematic" title="Bitcoin privacy architecture"
      label="Verified date" date={date}
      caption="Read from acquisition to local infrastructure to transaction options. The dashed callouts mark where metadata or timing can still link activity. The options can be used independently.">
      <ol className="grid gap-5 md:grid-cols-[1fr_1.12fr_1.24fr]">
        <li className={graphicCard}>
          <p className={graphicLabel}>Acquisition</p>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold">KYC exchange</dt>
              <dd>Keep exchange-linked funds in a separate wallet.</dd>
            </div>
          </dl>
          <Boundary><strong>Broker record.</strong> Identity records and Form 1099-DA reporting persist.</Boundary>
          <dl className="mt-4 border-t border-[color:var(--graphic-rule)]! pt-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold">Peer-to-peer acquisition</dt>
              <dd>Funds acquired without broker identity checks. A counterparty may still know the trade.</dd>
            </div>
          </dl>
        </li>

        <li className={`relative ${graphicCard}`}>
          <span aria-hidden="true" className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full text-sm text-[var(--graphic-pine)] md:left-0 md:top-7 md:-translate-x-full md:translate-y-0">
            <span className="px-0.5 md:hidden">↓</span><span className="hidden px-0.5 md:inline">→</span>
          </span>
          <p className={graphicLabel}>Sovereign core</p>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold">Local node and indexer</dt>
              <dd><code className={protocol}>bitcoind</code> + <code className={protocol}>electrs</code> / <code className={protocol}>Fulcrum</code></dd>
              <dd>Tor transport · <code className={protocol}>onlynet=onion</code></dd>
            </div>
            <div>
              <dt className="font-semibold">Sparrow wallet</dt>
              <dd>Private Electrum connection, coin control and <code className={protocol}>BIP 329</code> labels.</dd>
            </div>
            <div>
              <dt className="font-semibold">Separated UTXOs</dt>
              <dd>Keep post-CoinJoin outputs apart from exchange-linked funds.</dd>
            </div>
          </dl>
          <Boundary><strong>Wallet boundary.</strong> A remote server can learn wallet queries. Combining inputs can reconnect histories.</Boundary>
        </li>

        <li className={`relative ${graphicCard}`}>
          <span aria-hidden="true" className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full text-sm text-[var(--graphic-pine)] md:left-0 md:top-7 md:-translate-x-full md:translate-y-0">
            <span className="px-0.5 md:hidden">↓</span><span className="hidden px-0.5 md:inline">→</span>
          </span>
          <p className={graphicLabel}>Privacy and swap options</p>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold">On-chain</dt>
              <dd>CoinJoin · PayJoin</dd>
              <dd>Silent Payments (<code className={protocol}>BIP 352</code>) for receiving.</dd>
            </div>
            <div>
              <dt className="font-semibold">Off-chain payments</dt>
              <dd>Lightning · e-cash</dd>
            </div>
            <div>
              <dt className="font-semibold">Non-custodial swaps</dt>
              <dd>Atomic swaps to XMR · shielded ZEC via Ironwood.</dd>
            </div>
          </dl>
          <Boundary><strong>Service boundary.</strong> Coordinators, scanning services, and swap counterparties can see some metadata. Amounts and timing can link transfers.</Boundary>
        </li>
      </ol>
    </EditorialGraphic>
  );
}
