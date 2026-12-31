// Keep the service deadline separate from the announcement date.
// The July milestone in the archived dataset records the announcement.
export const helios = {
  service: "by June 30, 2026",
  announcement: "July 6, 2026",
  load: "133 MW",
  filing: {
    label: "Galaxy · Q2 2026 results · Phase I in service by quarter end",
    url: "https://www.sec.gov/Archives/edgar/data/1859392/000185939226000084/glxy-20260630xpressrelease.htm",
  },
};

export const mineSources = [
  { label: "Argo · 2025 Form 20-F · Sale of Helios and retained machines",
    url: "https://www.sec.gov/Archives/edgar/data/1841675/000110465926051793/arbk-20251231x20f.htm" },
  { label: "Argo · January 27, 2025 · Hosting plan and cooling conversion",
    url: "https://www.sec.gov/Archives/edgar/data/1841675/000165495425000762/a7637u.htm" },
  { label: "Argo · 2024 results and April 2025 update · Redeployment and sales",
    url: "https://www.sec.gov/Archives/edgar/data/1841675/000165495425005344/a9889h.htm" },
  helios.filing,
  { label: "Galaxy · July 6, 2026 · Phase I announcement",
    url: "https://investor.galaxy.com/news-releases/news-release-details/galaxy-completes-phase-i-its-helios-data-center-campus" },
  { label: "Cipher · Q2 2025 update · Black Pearl Phase I deployment",
    url: "https://www.sec.gov/Archives/edgar/data/1819989/000181998925000079/ciphermining_businessupd.htm" },
  { label: "Cipher · Q3 2026 Form 10-Q · Mining cessation, rig sale and lease commencement",
    url: "https://www.sec.gov/Archives/edgar/data/1819989/000181998926000050/cifr-20260930.htm" },
  { label: "Riot · Q3 2026 Form 10-Q · Note 3 and facility operating metrics",
    url: "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm" },
];

export const transitions = [
  {
    id: "helios", name: "Helios", outcome: "Relocation",
    before: "Argo kept 23,619 S19J Pro miners when it sold Helios in December 2022. Galaxy hosted them through December 2024.",
    after: `CoreWeave had all ${helios.load} of Phase I critical IT capacity in service ${helios.service}. Galaxy announced completion on ${helios.announcement}.`,
    fleet: "Argo sent refurbished machines to new sites. Its Memphis agreement covered 5,293 former Helios miners. The agreement alone cannot tell us how many switched back on there.",
    refs: [[1], [4, 5], [2, 3]],
  },
  {
    id: "black-pearl", name: "Black Pearl", outcome: "Partial sale",
    before: "In its Q2 2025 update, Cipher reported about 6.9 EH/s deployed at the 150 MW first phase.",
    after: "Mining ended in February 2026. In August, Cipher began phased delivery under a lease for about 300 gross MW across the project.",
    fleet: "Cipher sold some Black Pearl rigs to Canaan. The filing leaves their subsequent operating rate and the fate of the remaining fleet open.",
    refs: [[6], [7], [7]],
  },
  {
    id: "rockdale", name: "Rockdale", outcome: "Mining continued",
    before: "Riot averaged 14.1 EH/s of operating Bitcoin hashrate at Rockdale in Q3 2025.",
    after: "In Q3 2026, Riot reported Rockdale leases for 50 MW of critical IT load with AMD and 191 MW with a second tenant.",
    fleet: "The same site averaged 13.2 EH/s in Q3 2026. Mining continued. The year-over-year change cannot be assigned to an AI lease from these figures.",
    refs: [[8], [8], [8]],
  },
];
