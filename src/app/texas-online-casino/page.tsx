import Link from "next/link";
import { PartnerTable } from "@/components/partner";
import { projectTexasPoint, TEXAS_BORDER_PATH } from "@/lib/texas-map-geometry";

const path = "/texas-online-casino";
export const metadata = {
  title: "Are online casinos legal in Texas? | Statutes and bills",
  description: "Texas gambling law, the limits of sweepstakes and prediction markets, three tribal venues and the 2027 casino and sports wagering proposals.",
  alternates: { canonical: path },
};

const venues = [
  { name: "Speaking Rock", city: "El Paso", lat: 31.76, lng: -106.49, url: "https://speakingrock.com/" },
  { name: "Kickapoo Lucky Eagle", city: "Eagle Pass", lat: 28.71, lng: -100.5, url: "https://www.luckyeagletexas.com/" },
  { name: "Naskila", city: "Livingston", lat: 30.71, lng: -94.93, url: "https://www.naskila.com/" },
];

export default function TexasGambling() {
  return (
    <article className="prose-tx mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl">Are online casinos legal in Texas?</h1>
      <p>Texas has no state license for online casinos, online sportsbooks or real-money online poker. A site may accept a Texas ZIP code or a bitcoin deposit. Neither tells you what the state has authorized.</p>
      <h2>What the statute tests</h2>
      <p><a href="https://tcss.legis.texas.gov/resources/PE/htm/PE.47.htm#47.01">Penal Code §§ 47.01 and 47.02</a> address what counts as a bet and when betting or playing for value is an offense. The private-game defense requires a private place, no economic benefit beyond personal winnings and equal risks and chances apart from skill or luck. Sitting at home answers only part of that question.</p>
      <p><a href="https://tcss.legis.texas.gov/resources/CN/htm/CN.3.htm#47">Article III, Section 47</a> sets out narrow lottery exceptions. An exception for charitable bingo does not authorize a commercial poker site.</p>
      <h2>Where the sports wagering proposal stopped</h2>
      <p>The last action on <a href="https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HJR134">HJR 134</a> was referral to House State Affairs on March 19, 2025. It died there. When pre-filing opened on November 9, 2026, <a href="https://capitol.texas.gov/tlodocs/90R/billtext/html/HJ00052I.htm">HJR 52</a> put casino gaming and sports wagering together. Both it and <a href="https://capitol.texas.gov/tlodocs/90R/billtext/html/SJ00011I.htm">SJR 11</a> would keep casino gaming on licensed premises. Follow the <Link href="/texas-gambling-bills-2027">2027 filings and committee assignments</Link>.</p>
      <h2>What two balances mean</h2>
      <p>A sweepstakes site can show play credits in one balance and promotional entries in another. The second balance may qualify for prizes. Check how someone enters without paying, what a purchase adds and which balance can be redeemed. The terms matter more than the word “coin”.</p>
      <p><a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB831">California’s AB 831</a> describes the dual-currency model. Texas has its own rules. A free entry option alone does not settle how Chapter 47 applies to a particular game.</p>
      <h2>Three tribal venues on the ground</h2>
      <figure>
        <svg className="mx-auto w-full max-w-md" viewBox="0 0 360 240" role="img">
          <title>Texas tribal venues by city, numbered in the list below</title>
          <path transform="translate(38 6) scale(.38)" d={TEXAS_BORDER_PATH} fill="var(--surface-2)" stroke="var(--muted)" strokeWidth="3" />
          {venues.map((v,i) => {
            const [x,y] = projectTexasPoint(v.lat,v.lng);
            return <g key={v.name} transform={`translate(${38+x*.38} ${6+y*.38})`}>
              <circle r="11" fill="var(--star)" />
              <text y="5" textAnchor="middle" fontWeight="bold" fill="var(--background)">{i+1}</text>
            </g>;
          })}
        </svg>
        <figcaption>Approximate city locations. These addresses establish no right to take bets online.</figcaption>
      </figure>
      <ol>{venues.map(v => <li key={v.name}><a href={v.url}>{v.name}</a> · {v.city}</li>)}</ol>
      <h2>Prediction markets</h2>
      <p>What event settles the contract? Who lists it? <a href="https://www.ecfr.gov/current/title-17/chapter-I/part-40/section-40.11">Federal rule 40.11</a> addresses certain event contracts involving gaming and unlawful activity. A federal listing alone does not establish a Texas sportsbook license.</p>
      <h2>Operator disclosures</h2>
      <PartnerTable path={path} />
    </article>
  );
}
