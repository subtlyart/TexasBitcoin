import Link from "next/link";
import data from "@/data/gambling-bills.json";
import { formatIsoDate } from "@/lib/money-law";

export const metadata = {
  title: "Texas gambling bills in 2027 | Filing tracker",
  description: "Follow the 90th Legislature’s gambling bills by author, sponsor, committee and last action, with a link to each official bill history.",
  alternates: { canonical: "/texas-gambling-bills-2027" },
};

export default function GamblingBills() {
  return (
    <article className="prose-tx mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl">Texas gambling bills in 2027</h1>
      <p>Checked {formatIsoDate(data.last_verified)} against the <a href="https://capitol.texas.gov/Reports/Report.aspx?LegSess=90R&ID=subject&Code=S1232">Legislature’s gambling index</a>. The {data.bills.length} measures below range from sports wagering to penalties for keeping a gambling place.</p>
      <h2>What would change?</h2>
      <p>Start with <a href="#HJR52">HJR 52</a> and <a href="#SJR11">SJR 11</a>. Both ask voters to give the Legislature authority to regulate casino gaming and sports wagering. Neither filing opens a sportsbook. Compare the <Link href="/texas-online-casino">current Texas record</Link>.</p>
      <h2>Would either measure allow an online casino?</h2>
      <p>Both introduced texts restrict casino games to the physical premises of a licensed operator. They leave the location of sports wagering to a later decision. Neither names bitcoin or sets a rule for digital deposits or withdrawals.</p>
      <p>Compare <a href="https://capitol.texas.gov/tlodocs/90R/billtext/html/HJ00052I.htm">HJR 52, Section 1(f)(3–4)</a> with <a href="https://capitol.texas.gov/tlodocs/90R/billtext/html/SJ00011I.htm">SJR 11, Section 1(f)(4–5)</a>. The House proposal puts the location decision in statute. The Senate proposal assigns it to a commission.</p>
      <h2>How to read the record</h2>
      <p>The author files the measure. The sponsor carries it in the other chamber. “None listed” means the linked history showed no assignment when checked.</p>
      <h2>Bill histories</h2>
      {data.bills.map(b => (
        <section key={b.bill} id={b.bill} className="scroll-mt-24 border-t border-border pb-5">
          <h3><a href={b.source_url}>{b.bill.replace(/(\d+)/, " $1")}</a> · {b.author}</h3>
          <p>{b.caption}</p>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <dt>Filed</dt><dd>{formatIsoDate(b.filed)}</dd>
            <dt>Last action</dt><dd>{b.status}</dd>
            <dt>Sponsor</dt><dd>{b.sponsor ?? "None listed"}</dd>
            <dt>Committee</dt><dd>{b.committee ?? "None listed"}</dd>
          </dl>
        </section>
      ))}
    </article>
  );
}
