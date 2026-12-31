import { DeliveryCalendar } from "@/components/delivery-calendar";
import { evidence, reviewDate } from "@/lib/delivery-calendar";
import { jsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { citations } from "@/lib/citation";
import { formatIsoDate } from "@/lib/money-law";

const title = "Texas AI Infrastructure Delivery Calendar";
const url = site.url + "/texas-ai-delivery-calendar";
const description = "When will Texas AI projects reach their tenants? Follow Galaxy Helios, Cipher Barber Lake and Riot Corsicana through 2028. Each record pairs an earlier forecast with the latest cited schedule or confirmed outcome. The calendar distinguishes a data hall handover from a rent start or delivery of powered land.";
export const metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" },
};
const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  mainEntityOfPage: url, author: org, publisher: org, citation: citations(Object.values(evidence)),
  datePublished: "2026-12-31", dateModified: reviewDate,
};

export default function CalendarPage() {
  return <article className="delivery-page mx-auto max-w-4xl px-5 py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <a className="no-print text-sm text-accent-soft underline" href="/research#tools">← Mining and grid tools</a>
    <header className="mt-7 border-t border-star/60 pt-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-star">Forecasts and outcomes · As of <time dateTime={reviewDate}>{formatIsoDate(reviewDate)}</time></p>
      <h1 className="my-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p id="short-answer" className="text-lg leading-relaxed">{description}</p>
    </header>
    <DeliveryCalendar />
    <div className="no-print">
    <h2 className="font-display text-2xl font-semibold">How to read the dates</h2>
    <p className="my-3 leading-relaxed">Scheduled means the operator has given a window. Revised marks a changed window. Awaiting confirmation flags conflicting dates or a target that needs follow-up. Delivered requires an explicit handover report. A calendar date passing cannot establish delivery or delay.</p>
    <p className="leading-relaxed">This dated review covers three projects. The counts describe events, not megawatts. To compare power figures, see <a className="text-accent-soft underline" href="/the-megawatt-gap">The Megawatt Gap</a>. For dated source records, see <a className="text-accent-soft underline" href="/mining-ai-milestones">Mining and AI milestones</a>.</p>
    </div>
  </article>;
}
