/** Two branches from a common starting point. Keep labels short at phone widths. */
export function MechanicsDiagram({ id, title, description, root, branches }: {
  id: string;
  title: string;
  description: string;
  root: string;
  branches: [[string, string], [string, string]];
}) {
  return (
    <svg width="320" height="154" viewBox="0 0 320 154" role="img"
      aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}
      className="mechanics-diagram my-4 block h-auto w-full max-w-[26rem] text-current">
      <title id={id + "-title"}>{title}</title>
      <desc id={id + "-desc"}>{description}</desc>
      <rect x="1" y="1" width="318" height="32" rx="2" fill="none" stroke="currentColor" opacity=".5" />
      <text x="10" y="23" fill="currentColor" fontSize="18" fontWeight="600">{root}</text>
      <path d="M12 33 V115 H24 M12 59 H24" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
      {branches.map(([label, detail], i) => (
        <g key={label} transform={`translate(33 ${64 + i * 56})`} fill="currentColor">
          <text fontSize="17" fontWeight="600">{label}</text>
          <text y="21" fontSize="16">{detail}</text>
        </g>
      ))}
    </svg>
  );
}
