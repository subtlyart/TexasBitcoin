/** Two branches from a common starting point. Keep labels short at phone widths. */
export function MechanicsDiagram({ id, title, description, root, branches }: {
  id: string;
  title: string;
  description: string;
  root: string;
  branches: [[string, string], [string, string]];
}) {
  return (
    <svg width="320" height="146" viewBox="0 0 320 146" role="img"
      aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}
      className="my-4 block h-auto w-full max-w-[26rem] text-current">
      <title id={id + "-title"}>{title}</title>
      <desc id={id + "-desc"}>{description}</desc>
      <text x="2" y="20" fill="currentColor" fontSize="18" fontWeight="600">{root}</text>
      <path d="M9 30 V108 H25 M9 54 H25" stroke="currentColor" strokeWidth="2" fill="none" />
      {branches.map(([label, detail], i) => (
        <g key={label} transform={`translate(33 ${60 + i * 54})`} fill="currentColor">
          <text fontSize="17" fontWeight="600">{label}</text>
          <text y="21" fontSize="15">{detail}</text>
        </g>
      ))}
    </svg>
  );
}
