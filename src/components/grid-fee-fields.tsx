// Number inputs and formatters shared by the two grid-fee simulators.

export interface FieldSpec<K extends string> {
  key: K;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  help: string;
}

export const usd = (v: number, digits = 0) => v.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
export const compact = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 });
export const num = (v: number, digits = 1) => v.toLocaleString("en-US", { maximumFractionDigits: digits });

/** An empty box counts as its minimum; out-of-range entries are clamped to the range shown. */
export function readFields<K extends string>(fields: FieldSpec<K>[], text: Record<K, string>): Record<K, number> {
  return Object.fromEntries(fields.map((f) => {
    const v = text[f.key].trim() === "" ? f.min : Number(text[f.key]);
    return [f.key, Math.min(f.max, Math.max(f.min, Number.isFinite(v) ? v : f.min))];
  })) as Record<K, number>;
}

export function GridFeeFields<K extends string>({ prefix, fields, text, onChange }: {
  prefix: string;
  fields: FieldSpec<K>[];
  text: Record<K, string>;
  onChange: (key: K, value: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map((f) => (
        <div key={f.key}>
          <label htmlFor={`${prefix}-${f.key}`} className="text-sm font-medium">{f.label}</label>
          <div className="mt-1 flex items-center rounded-lg border border-border bg-background focus-within:border-accent">
            <input id={`${prefix}-${f.key}`} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step}
              value={text[f.key]} onChange={(e) => onChange(f.key, e.target.value)}
              aria-describedby={`${prefix}-${f.key}-help`} className="w-full min-w-0 bg-transparent px-3 py-2 text-sm outline-none" />
            <span className="shrink-0 pr-3 text-xs text-muted-2">{f.unit}</span>
          </div>
          <p id={`${prefix}-${f.key}-help`} className="mt-1 text-xs leading-snug text-muted-2">{f.help}</p>
        </div>
      ))}
    </div>
  );
}
