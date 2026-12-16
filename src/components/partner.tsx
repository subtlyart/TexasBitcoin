import { placements } from "@/lib/partners";
import { ReferralCode } from "./referral-code";

type Props = { path: string; slug: string };

function Disclosure({ flat = false }: { flat?: boolean }) {
  return (
    <p className="mb-2 text-sm text-foreground" data-disclosure>
      {flat ? "Flat fee for this acknowledgment." : "We may earn a referral fee."}{" "}
      <a href="/disclosure" className="underline">How we earn money</a>
    </p>
  );
}

export function PartnerCard({ path, slug }: Props) {
  const partner = placements(path).find(p => p.slug === slug && p.fee_model === "referral");
  if (!partner) return null;
  return (
    <aside data-partner className="my-4 break-words border-l-2 border-accent pl-4">
      <Disclosure />
      <p>{partner.disclosure_note}</p>
      <a href={`/r/${slug}?from=${encodeURIComponent(path)}`} rel="sponsored nofollow noopener" className="underline">
        {partner.name}
      </a>
      {partner.code && <ReferralCode code={partner.code} />}
    </aside>
  );
}

export function PartnerRow(props: Props) {
  const partner = placements(props.path).find(p => p.slug === props.slug && p.fee_model === "referral");
  if (!partner) return null;
  return <tr><td><PartnerCard {...props} /></td><td>{partner.texas_record}</td></tr>;
}

export function UnderwritingStrip({ path, slug }: Props) {
  const partner = placements(path).find(p => p.slug === slug && p.fee_model === "flat");
  if (!partner) return null;
  return (
    <aside data-partner className="my-4 border-y border-border py-3">
      <Disclosure flat />
      <strong>Underwriter</strong> · {partner.name}. {partner.disclosure_note}
    </aside>
  );
}

export function PartnerTable({ path }: { path: string }) {
  const partners = placements(path);
  const rows = partners.filter(p => p.fee_model === "referral");
  return <>
    {partners.filter(p => p.fee_model === "flat").map(p =>
      <UnderwritingStrip key={p.slug} slug={p.slug} path={path} />)}
    {rows.length ? (
      <table className="w-full table-fixed text-left text-sm">
        <thead><tr><th scope="col">Referral terms</th><th scope="col">Texas record</th></tr></thead>
        <tbody>{rows.map(p => <PartnerRow key={p.slug} slug={p.slug} path={path} />)}</tbody>
      </table>
    ) : <p>No paid referral listings on this page.</p>}
  </>;
}
