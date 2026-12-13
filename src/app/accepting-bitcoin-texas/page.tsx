import { ShortReference, referenceMetadata } from "@/components/short-reference";
import { mtSources } from "@/lib/money-transmission";
import { taxSources } from "@/lib/taxes";

const record = {
  slug: "accepting-bitcoin-texas",
  section: "Texas merchant guide",
  title: "Can a Texas business accept Bitcoin?",
  description: "Bitcoin payments in Texas explained for merchants. Compare direct sales, payment processors, dollar records and federal tax treatment.",
  published: "2026-12-12",
  updated: "2026-12-12",
  answer: "Yes. A Texas shop can take bitcoin for its own goods. What matters for licensing is whose money the business controls and where it goes next. The shop also needs a dollar value for the sale. Federal income rules still apply when the customer pays in bitcoin.",
  facts: [
    { text: "The Texas Department of Banking considers virtual currency business models case by case. Receiving bitcoin alone for transmission falls outside its definition of money transmission.", source: 1 },
    { text: "FinCEN treats accepting and forwarding value on behalf of others as a separate activity. Its guidance discusses payment processors in §4.6.", source: 2 },
    { text: "The IRS measures income from goods or services paid for in virtual currency at fair market value in dollars on receipt.", source: 3 },
  ],
  sources: [
    { label: "Texas Department of Banking, Memo 1037 (2025)", url: mtSources[0].url },
    { label: "FinCEN, convertible virtual currency business models (2019)", url: mtSources.find(s => s.id === 7)!.url },
    { label: "IRS Notice 2014-21, questions 3–6", url: taxSources.find(s => s.id === 11)!.url },
  ],
  related: [
    { label: "Where self-custody ends and transmission begins", href: "/bitcoin-money-transmission-texas#own-wallet" },
    { label: "Texas and federal tax records", href: "/bitcoin-taxes-texas#receipt" },
    { label: "Compare settlement methods", href: "/start-here#merchant-settlement" },
    { label: "Find a local meetup in the Texas events directory", href: "/events" },
  ],
};

export const metadata = referenceMetadata(record);

export default function Page() {
  return (
    <ShortReference record={record}>
      <h2>Who receives the payment?</h2>
      <p>Picture an Austin print shop selling a poster. In a direct sale, the shop receives the payment for its own invoice. If a separate company takes the customer’s funds and sends value to the shop, follow both steps. Who controls the funds in between? Can that company redirect them? A service that handles funds for other merchants has its own federal analysis. <a href="#source-2">[2]</a></p>
      <p>Self-custody describes control of the keys. It answers one question about the arrangement. A separate question is whether the business also takes deposits, exchanges money or forwards payments for others. The Department’s memo calls for a review of the actual business model. <a href="#source-1">[1]</a></p>
      <h2>What belongs in the sales record?</h2>
      <p>Suppose the shop receives bitcoin worth $40 for the poster. Under IRS Notice 2014-21, $40 is the sale income and the starting basis of the bitcoin. A later disposal is a separate event. For a record someone else can check, pair the invoice with the time, amount of bitcoin, dollar valuation and price source. Keep any fees and refunds separate. <a href="#source-3">[3]</a></p>
      <h2>How should the shop close out the day?</h2>
      <p>Match each paid invoice to a wallet receipt or processor report. If a processor deducts $1 from a $40 sale, the $39 bank deposit plus the $1 fee should reconcile to the invoice. Keep the original invoice number on any later refund. Ask your bookkeeper to review differences before changing the sales total.</p>
    </ShortReference>
  );
}
