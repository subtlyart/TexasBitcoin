import Image from "next/image";
import Link from "next/link";
import grid from "@/components/news-desk/art/grid.webp";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { cardImages } from "@/lib/reference-cards";
import { site } from "@/lib/site";

const title = "Bitcoin Country";
const url = site.url + "/bitcoin-country";
const description = "Three Texas Bitcoin stories from Fort Worth, Rockdale and Dickens County. Follow a municipal mining experiment, a power contract and a West Texas AI lease.";
const answer = "Fort Worth counted the dollars left after paying for electricity. In Rockdale, a mining company found a way to earn money when its machines went quiet. In Dickens County, a former bitcoin mine became a place to rent computing capacity. Three Texas stories turn on who pays for the power.";

export const metadata = {
  title: "Bitcoin Country | Three Texas mining stories",
  description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", images: cardImages("bitcoin-country") },
};

const sources = [
  { label: "City of Fort Worth · November 2022 pilot review", url: "https://www.fortworthtexas.gov/news/2022/11/bitcoin-review" },
  { label: "Riot Platforms · August 2023 operating results", url: "https://www.sec.gov/Archives/edgar/data/1167419/000155837023015517/riot-20230906xex99d1.htm" },
  { label: "Riot Platforms · Third quarter 2026 filing", url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
  { label: "Galaxy Digital · Third quarter 2026 filing", url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939226000112/glxy-20260930.htm" },
  { label: "Galaxy · Phase I lease and subsequent option", url: "https://www.galaxy.com/newsroom/galaxy-announces-commitment-with-coreweave" },
];

const timeline = [
  ["Nov 2022", "Fort Worth publishes its pilot results", "fort-worth"],
  ["Dec 2022", "Galaxy buys Helios from Argo Blockchain", "helios"],
  ["Aug 2023", "Riot sets a monthly record for power and demand response credits", "rockdale"],
  ["Mar 2025", "Galaxy signs a 15-year lease with CoreWeave", "helios"],
  ["Aug 2026", "Riot signs a lease for 191 MW in Rockdale", "rockdale"],
];

const org = { "@type": "Organization", name: site.name, url: site.url };
const schema = {
  "@context": "https://schema.org", "@type": "Article", headline: title,
  description: answer, mainEntityOfPage: url, author: org, publisher: org,
  datePublished: "2026-12-12", dateModified: "2026-12-31", citation: citations(sources),
};

export default function BitcoinCountry() {
  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="text-sm text-muted"><Link href="/">Home</Link> / <Link href="/history-of-bitcoin-in-texas">History of Bitcoin in Texas</Link></nav>
      <header className="my-7 grid items-center gap-6 border-y border-star/60 py-7 md:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Texas industry · Three places</p>
          <h1 className="my-3 font-display text-5xl font-semibold tracking-tight lg:text-7xl">{title}</h1>
          <p id="short-answer" className="text-lg leading-relaxed">{answer}</p>
          <p className="mt-4 text-sm text-muted">By TexasBitcoin · <time dateTime="2026-12-12">December 12, 2026</time> · Updated <time dateTime="2026-12-31">December 31, 2026</time></p>
        </div>
        <Image src={grid} alt="" className="w-full object-cover max-md:aspect-[3/1]" unoptimized />
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[17rem_1fr]">
        <nav aria-label="Story timeline" className="lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold">Five turning points</h2>
          <ol className="ml-1 mt-4 border-l border-star/60">
            {timeline.map(([date, label, id]) => (
              <li key={date} className="relative pl-5 pb-4 last:pb-0">
                <span className="absolute top-1.5 -left-1 size-2 rounded-full bg-accent" />
                <a href={"#" + id} className="block text-sm hover:underline">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-accent-soft">{date}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose-tx min-w-0">
          <h2 id="fort-worth" className="scroll-mt-24">Fort Worth kept two scorecards</h2>
          <p>The city put a remarkably precise figure on its bitcoin mining pilot. After paying for electricity, Fort Worth had $1,019.31 left. Carlo Capua, the city’s chief of strategy and innovation, brought a second number to the discussion. The project had generated nearly 753 million media impressions, by the city’s count. <a href="#source-1">[1]</a></p>
          <p>Capua told the council that companies in four other states had taken an interest in Fort Worth after hearing about the pilot. For an economic development office, an inquiry from a prospective employer might be worth more than a year of mining. The city’s review leaves a question for anyone trying to price that publicity. How many inquiries turned into jobs? <a href="#source-1">[1]</a></p>
          <p>There is another limit to the arithmetic. The city deducted electricity. A town considering its own purchase would also want to know what it would cost to buy and replace the equipment. The <Link href="/fort-worth-bitcoin">Fort Worth public records story</Link> follows the machines beyond the pilot.</p>

          <h2 id="rockdale" className="scroll-mt-24">Rockdale and the value of a quiet machine</h2>
          <p>In August 2023, Riot Platforms produced 333 bitcoin. CEO Jason Les led his account of the month with a different record. Riot estimated it had earned $31.7 million in power and demand response credits across its operations. The number belongs to the company as a whole. <a href="#source-2">[2]</a></p>
          <p>The distinction between those credits matters. A long-term contract gave Riot the option to sell power back at market prices. When electricity became valuable enough, using it to mine meant giving up the proceeds of that sale. The other credits came from participating in ERCOT demand response programs. Calling the entire $31.7 million a payment from the grid operator would erase the first transaction. <a href="#source-2">[2]</a></p>
          <p>Three years later, the <Link href="/rockdale-texas-bitcoin">Rockdale site</Link> appeared in a different kind of contract. Riot agreed to provide 191 megawatts of computing capacity to Anthropic. Its third-quarter filing projected the first 96 MW for December 2027 and the balance for June 2028. A signed lease can show up in a filing years before a tenant switches on a server. <a href="#source-3">[3]</a></p>
          <p><Link href="/riot-platforms-bitcoin">Read the Riot Platforms profile</Link> · <Link href="/bitcoin-mining-ercot#curtailment-explorer">Explore curtailment</Link></p>

          <h2 id="helios" className="scroll-mt-24">Dickens County and the missing 67 megawatts</h2>
          <p>Galaxy Digital bought the Helios bitcoin mine from Argo Blockchain in December 2022. Galaxy announced the first 15-year CoreWeave lease in March 2025. In April, CoreWeave exercised an option for additional capacity. <a href="#source-5">[5]</a> By the third quarter of 2026, Galaxy could describe the first phase in two ways. The campus used about 200 MW of gross power capacity to supply 133 MW of critical IT load. <a href="#source-4">[4]</a></p>
          <p>Where did the other 67 MW go? Subtracting the figures tells us how much capacity sits outside the computing load. It tells us little about how much electricity any particular piece of equipment used on a given afternoon. For that, we would need metered consumption over time.</p>
          <p>Now widen the frame. Galaxy assigned another 600 MW of gross capacity to the next two phases. That puts the first three phases at 800 MW together. The same filing lists another 830 MW approved and available for contracts. A reader looking at the whole campus can therefore find more than twice the capacity shown for the first three phases. <a href="#source-4">[4]</a></p>
          <p>That is why the <Link href="/bitcoin-mining-map-texas?compare=galaxy-helios#conversion-timeline">Texas mining map</Link> puts a description beside each capacity figure. Ask what the number covers, who has agreed to use it and when delivery begins.</p>
          <p><Link href="/galaxy-digital-bitcoin">Read the Galaxy Digital profile</Link> · <Link href="/history-of-bitcoin-in-texas">Follow the statewide timeline</Link></p>
          <p>Compare the lease figures in the <Link href="/texas-bitcoin-by-the-numbers-2026#capacity">2026 annual report</Link>.</p>
          <h2>City records and company filings</h2>
          <ol>{sources.map((source, i) => (
            <li key={source.url} id={"source-" + (i + 1)} className="scroll-mt-24"><a href={source.url}>{source.label}</a></li>
          ))}</ol>
        </div>
      </div>
    </article>
  );
}
