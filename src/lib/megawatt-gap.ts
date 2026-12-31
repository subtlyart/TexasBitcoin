export type Project = {
  id: string;
  name: string;
  scope: string;
  gross: number | null;
  contracted: number;
  basis: string;
  delivered: number | null;
  ready: number | null;
  refs: number[];
  event: string;
};

export const projects: Project[] = [
  { id: "helios", name: "Galaxy Helios", scope: "CoreWeave · Phases I–III", gross: 800,
    contracted: 526, basis: "Three contracted phases", delivered: 133, ready: null,
    refs: [1, 2], event: "txm-006" },
  { id: "corsicana", name: "Riot Corsicana", scope: "Powered land · Three phases", gross: null,
    contracted: 910, basis: "IT capacity in the powered land lease", delivered: null, ready: null,
    refs: [3, 4], event: "txm-013" },
  { id: "barber-lake", name: "Cipher Barber Lake", scope: "Fluidstack · Original and expanded lease", gross: 300,
    contracted: 168 + 39, basis: "2025 agreements · 168 + 39 MW", delivered: null, ready: 51,
    refs: [5, 6, 7, 8], event: "txm-026" },
];

// Only confirmed handovers on the same IT basis can close a commitment.
export function delivery(project: Project) {
  const { contracted, delivered } = project;
  if (delivered === null) return null;
  if (contracted <= 0 || delivered < 0 || delivered > contracted) throw new Error("Check phase scope for " + project.id);
  return { remaining: contracted - delivered, percent: Math.round(100 * delivered / contracted) };
}
