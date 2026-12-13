import { ShortReference, referenceMetadata } from "@/components/short-reference";
import { ercotSources } from "@/lib/ercot";

const record = {
  slug: "kristi-hobbs-ercot",
  section: "Voices · The grid",
  title: "Kristi Hobbs on Bitcoin mines and the Texas grid",
  description: "Read ERCOT planner Kristi Hobbs’s account of the shift from Bitcoin mines to AI data centers in the Texas large-load queue.",
  published: "2026-12-12",
  updated: "2026-12-12",
  answer: "Kristi Hobbs explained a problem Texas grid planners face when Bitcoin mines give way to AI data centers. A project’s size tells only part of the story. The speed at which it connects and whether it can cut power use during a shortage also matter.",
  facts: [
    { text: "Hobbs signed the October 2025 filing as ERCOT’s vice president of system planning and weatherization.", source: 1 },
    { text: "She described an early wave of requests led by crypto mining and a later wave led by AI data centers.", source: 1 },
    { text: "By June 18, 2026, ERCOT reported more than 438,000 megawatts of large-load requests. Nearly 89% came from data centers.", source: 2 },
  ],
  sources: [
    { label: "Kristi Hobbs, PUC Project 55999, item 168, October 2025", url: ercotSources.find(s => s.id === 29)!.url },
    { label: "ERCOT, Batch Zero approval, June 18, 2026", url: ercotSources.find(s => s.id === 36)!.url },
  ],
  related: [
    { label: "How the grid treats Bitcoin miners", href: "/bitcoin-mining-ercot#power-handoff" },
    { label: "Trace the AI conversions on the Texas mining map", href: "/bitcoin-mining-map-texas" },
  ],
};

export const metadata = referenceMetadata(record);

export default function Page() {
  return (
    <ShortReference record={record}>
      <h2>How soon can the site turn on?</h2>
      <p>In slides for the October 23, 2025 Public Utility Commission meeting, Hobbs described the first wave of large load requests as “Mostly crypto-mining.” The projects could connect in months where grid planners had been used to years. Her later group included AI data centers and industrial users alongside miners. <a href="#source-1">[1]</a></p>
      <h2>When could the site turn down?</h2>
      <p>Hobbs described how a customer willing to curtail could use available transmission capacity under certain conditions. That makes curtailment a question to ask about each site, even when two tenants use the same wires. <a href="#source-1">[1]</a></p>
      <p>One way to read the later ERCOT numbers is to separate three milestones. A request puts a project in line. A study checks what the grid can handle. Only measured consumption tells us how much electricity the site actually used. The June figure counts the first of those. <a href="#source-2">[2]</a></p>
    </ShortReference>
  );
}
