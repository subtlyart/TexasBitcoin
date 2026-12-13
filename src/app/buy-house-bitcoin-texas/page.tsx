import { ShortReference, referenceMetadata } from "@/components/short-reference";
import { taxSources } from "@/lib/taxes";

const record = {
  slug: "buy-house-bitcoin-texas",
  section: "Texas real estate",
  title: "Can I buy a house with Bitcoin in Texas?",
  description: "Using bitcoin toward a Texas home purchase? Check earnest money rules, lender documentation, closing instructions and federal gain or loss records.",
  published: "2026-12-12",
  updated: "2026-12-12",
  answer: "You can use proceeds from selling bitcoin toward a Texas home purchase. Before making an offer, ask your lender what proof it needs and your title company which payment methods it accepts. Paying a seller directly in bitcoin raises separate contract questions. Ask a Texas real estate attorney to review those terms.",
  facts: [
    { text: "Fannie Mae allows documented dollar proceeds for a down payment, closing costs or reserves under its verification rules.", source: 1 },
    { text: "The same guide excludes virtual currency as earnest money.", source: 1 },
    { text: "The Texas Real Estate Commission publishes a resale contract for one-to-four-family homes. Check which form applies to your transaction.", source: 2 },
  ],
  sources: [
    { label: "Fannie Mae Selling Guide B3-4.1-04, Virtual Currency", url: "https://selling-guide.fanniemae.com/sel/b3-4.1-04/virtual-currency" },
    { label: "Texas Real Estate Commission, One to Four Family Residential Contract (Resale)", url: "https://www.trec.texas.gov/forms/one-four-family-residential-contract-resale" },
    { label: "IRS Notice 2014-21, questions 1 and 6–7", url: taxSources.find(s => s.id === 11)!.url },
  ],
  related: [
    { label: "Calculate gain or loss on a payment", href: "/bitcoin-taxes-texas#receipt" },
    { label: "Bitcoin for Texans", href: "/start-here#bitcoin-for-texans" },
  ],
};

export const metadata = referenceMetadata(record);

export default function Page() {
  return (
    <ShortReference record={record}>
      <h2>What should I ask before making an offer?</h2>
      <p>Ask which loan rules apply. Under Fannie Mae’s guide, the lender needs evidence of the conversion and of the dollars held at a U.S. or state-regulated financial institution. The lender must verify the funds in dollars before closing. Ask separately how and when to deliver earnest money. <a href="#source-1">[1]</a></p>
      <h2>How do I document a $20,000 deposit?</h2>
      <p>Imagine selling bitcoin for $20,000 for a down payment in Houston. Save the account statement showing ownership, the trade confirmation and the matching bank deposit. If the deposit is smaller, keep the fee statement that explains the difference. Ask your lender to review the records early. Fannie Mae requires lenders to verify the origin of large deposits from virtual currency accounts. <a href="#source-1">[1]</a></p>
      <p>For a separate tax calculation, suppose the bitcoin sold had an adjusted basis of $14,000. Ignoring fees, the sale produces a $6,000 gain. Keep the acquisition record even after closing. <a href="#source-3">[3]</a></p>
      <h2>What if the seller wants bitcoin directly?</h2>
      <p>Before signing, have a Texas real estate attorney review the proposed contract with the closing team. Ask who sets the exchange rate, when it locks, how the recipient verifies payment and what happens if the deal falls through. Confirm that everyone involved can carry out the written terms before sending funds. <a href="#source-2">[2]</a></p>
    </ShortReference>
  );
}
