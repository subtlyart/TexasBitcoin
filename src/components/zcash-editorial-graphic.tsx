import { EditorialGraphic, graphicCard, graphicLabel } from "@/components/editorial-graphic";
import { graphicTheme as theme } from "@/lib/graphic-theme";

export type ZcashSnapshot = {
  date: string;
  priceUsd: number;
  priceTimeUtc: string;
  shieldedTotal: number;
  transparent: number;
  lockbox: number;
  shielded: { name: string; zec: number }[];
};

const amount = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 4 });
const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });

export function ZcashEditorialGraphic({ snapshot, filingUrl, poolsUrl, priceUrl }: {
  snapshot: ZcashSnapshot;
  filingUrl: string;
  poolsUrl: string;
  priceUrl: string;
}) {
  const shielded = snapshot.shieldedTotal;
  const supply = shielded + snapshot.transparent + snapshot.lockbox;
  const composition = [
    { name: "Shielded", zec: shielded, color: theme.pine },
    { name: "Transparent", zec: snapshot.transparent, color: theme.steel },
    { name: "Dev-fund lockbox", zec: snapshot.lockbox, color: theme.rust },
  ];

  return (
    <EditorialGraphic id="zcash-privacy-graphic" title="How Zcash and Monero handle privacy"
      label="Data snapshot" date={snapshot.date}
      caption={
        <>
          Balances are rounded independently. The lockbox is included in total supply.
          The historical ZEC price was recorded at {snapshot.priceTimeUtc} UTC.{" "}
          <a className="underline underline-offset-2" href={poolsUrl}>Pool data</a>
          {" · "}<a className="underline underline-offset-2" href={priceUrl}>Price source</a>
          {" · "}<a className="underline underline-offset-2" href={filingUrl}>Bitwise filing</a>
        </>
      }>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={graphicCard}>
          <p className={graphicLabel}>Zcash · ZEC</p>
          <p className="mt-2 font-display text-2xl font-medium">Two transaction modes</p>
          <dl className="mt-3 grid gap-2 text-sm leading-relaxed">
            <div><dt className="font-semibold">Transparent</dt><dd>Addresses and amounts are visible on-chain.</dd></div>
            <div><dt className="font-semibold">Shielded</dt><dd>Private transfers with selective disclosure through viewing keys.</dd></div>
          </dl>
          <p className="mt-4 border-l-2 border-[color:var(--graphic-steel)]! pl-3 text-sm leading-relaxed">
            <strong>Proposed ETF.</strong> Bitwise’s Dallas filing describes a fund using transparent transactions.
          </p>
        </div>
        <div className={graphicCard}>
          <p className={graphicLabel}>Monero · XMR</p>
          <p className="mt-2 font-display text-2xl font-medium">Mandatory privacy</p>
          <dl className="mt-3 grid gap-2 text-sm leading-relaxed">
            <div><dt className="font-semibold">Inputs</dt><dd>Ring signatures obscure which output is being spent.</dd></div>
            <div><dt className="font-semibold">Recipients and amounts</dt><dd>Stealth addresses and RingCT conceal payment details.</dd></div>
          </dl>
          <p className="mt-4 border-l-2 border-[color:var(--graphic-pine)]! pl-3 text-sm leading-relaxed">
            <strong>Audit access.</strong> A view key can reveal incoming payments without granting spending authority.
          </p>
        </div>
      </div>

      <div className={`mt-3 ${graphicCard}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-display text-2xl font-medium">ZEC supply by pool</p>
          <p className="font-mono text-sm font-semibold tabular-nums">{price.format(snapshot.priceUsd)} / ZEC</p>
        </div>
        <div aria-hidden="true" className="mt-4 flex h-4 overflow-hidden">
          {composition.map((item) => (
            <div key={item.name} style={{ flex: item.zec, backgroundColor: item.color }} />
          ))}
        </div>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {composition.map((item) => (
            <div key={item.name} className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
              <dt className="font-semibold"><span aria-hidden="true" className="mr-1.5 inline-block size-2" style={{ backgroundColor: item.color }} />{item.name}</dt>
              <dd className="font-mono tabular-nums">{amount.format(item.zec)}{item.name === "Shielded" ? ` · ${percent.format(item.zec / supply)}` : ""}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 border-t border-[color:var(--graphic-rule)]! pt-3">
          <p className={graphicLabel}>Inside the shielded balance</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 text-sm sm:grid-cols-4">
            {snapshot.shielded.map((pool) => (
              <div key={pool.name}>
                <dt>{pool.name}</dt>
                <dd className="font-mono font-semibold tabular-nums">{amount.format(pool.zec)} ZEC</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </EditorialGraphic>
  );
}
