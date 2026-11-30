import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import { terms, GLOSSARY_MATCH, termSlug } from "@/lib/glossary";
import { GlossaryDismiss } from "@/components/glossary-dismiss";

// Build-time glossary popovers for long-form article prose.
//
// This is a *server* component. It walks the React element tree the page
// hands it, as the page renders (at build time for the site's static
// routes), and wraps the first occurrence of each glossary term found in
// paragraph text. No DOM scanning in the browser. The popover is CSS-only
// (hover + keyboard focus, see `.gloss` in globals.css); the only client JS
// is a tiny Escape-to-dismiss listener.
//
// Scope rules:
//  - Only text inside <p> is eligible. List items, captions, tables and
//    figures are left alone.
//  - Never descends into <a>, headings, <code>, <pre>, <blockquote>, <sup>,
//    <button>, <svg>, or any component (Link, citation markers, figures).
//    Components are opaque to a tree walk, which is the conservative default.
//  - Each term is wrapped at most once per article.
//  - Also gives each <h2>/<h3> a slug id (see withHeadingId).

interface Matcher {
  term: string;
  re: RegExp;
}

const definitions = new Map(terms.map((t) => [t.term, t.definition]));

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const MATCHERS: Matcher[] = Object.entries(GLOSSARY_MATCH)
  .filter(([term]) => definitions.has(term))
  .flatMap(([term, phrases]) =>
    phrases.map((p) => ({
      term,
      phrase: p,
      // Acronyms and statute numbers match exactly; ordinary words match in
      // any case. Lookarounds stand in for \b, which fails next to "§".
      re: new RegExp(
        `(?<![\\w-])${escape(p)}(?![\\w-])`,
        /[A-Z]{2,}|\d/.test(p) ? "" : "i"
      ),
    }))
  )
  // Longest phrase first, so "Taproot Assets" beats "Taproot".
  .sort((a, b) => b.phrase.length - a.phrase.length);

const SKIP_TAGS = new Set([
  "a", "h1", "h2", "h3", "h4", "h5", "h6", "code", "pre", "kbd", "blockquote",
  "sup", "sub", "button", "svg", "figure", "figcaption", "table", "abbr", "script", "style",
]);
const INLINE_TAGS = new Set(["strong", "em", "b", "i", "span", "mark", "small"]);

function GlossaryTerm({ term, text }: { term: string; text: string }) {
  const slug = termSlug(term);
  const id = useId();
  // The term itself is a focusable span (tabindex=0), so a tap or Tab opens
  // the definition instead of navigating away. The popover stays open while
  // focus moves into it, so its link to the full entry is reachable by keyboard.
  return (
    <span className="gloss">
      <span tabIndex={0} className="gloss-term" aria-describedby={id}>
        {text}
      </span>
      <span id={id} className="gloss-pop">
        <span className="gloss-pop-term">{term}</span>
        {definitions.get(term)}{" "}
        <a href={`/texas-bitcoin-glossary#${slug}`} className="gloss-pop-more">
          Full glossary entry →
        </a>
      </span>
    </span>
  );
}

function wrapText(text: string, used: Set<string>): ReactNode {
  const out: ReactNode[] = [];
  let rest = text;
  for (;;) {
    let best: { index: number; length: number; term: string } | null = null;
    for (const m of MATCHERS) {
      if (used.has(m.term)) continue;
      const hit = m.re.exec(rest);
      if (hit && (!best || hit.index < best.index)) {
        best = { index: hit.index, length: hit[0].length, term: m.term };
      }
    }
    if (!best) break;
    out.push(rest.slice(0, best.index));
    const matched = rest.slice(best.index, best.index + best.length);
    out.push(<GlossaryTerm key={best.term} term={best.term} text={matched} />);
    used.add(best.term);
    rest = rest.slice(best.index + best.length);
  }
  if (out.length === 0) return text;
  out.push(rest);
  return <Fragment>{out}</Fragment>;
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/§/g, "section")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

// Article headings get stable anchor ids, so the reading rail and mobile
// "On this page" list (which collect `main h2[id]`) work on every article,
// and any section can be linked. An explicit id in the page always wins.
function withHeadingId(el: ReactElement<{ children?: ReactNode; id?: string }>, ids: Set<string>) {
  if (el.props.id) {
    ids.add(el.props.id);
    return el;
  }
  const base = slugify(textOf(el.props.children)) || "section";
  let id = base;
  for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
  ids.add(id);
  return cloneElement(el, { id });
}

interface WalkState {
  used: Set<string>;
  ids: Set<string>;
}

function walk(node: ReactNode, st: WalkState, inPara: boolean): ReactNode {
  const used = st.used;
  if (typeof node === "string") return inPara ? wrapText(node, used) : node;
  if (Array.isArray(node)) return node.map((n) => walk(n, st, inPara));
  if (!isValidElement(node)) return node;

  const el = node as ReactElement<{ children?: ReactNode }>;
  const kids = el.props.children;
  if (kids === undefined) return el;

  if (el.type === Fragment) {
    return cloneElement(el, undefined, ...Children.toArray(kids).map((k) => walk(k, st, inPara)));
  }
  if (typeof el.type !== "string") return el; // components are opaque
  if (el.type === "h2" || el.type === "h3") {
    return withHeadingId(el as ReactElement<{ children?: ReactNode; id?: string }>, st.ids);
  }
  if (SKIP_TAGS.has(el.type)) return el;

  const nextInPara =
    el.type === "p" ? true : INLINE_TAGS.has(el.type) ? inPara : false;
  // Spread as varargs so React treats them as static children (no key warnings).
  const mapped = Array.isArray(kids)
    ? kids.map((k) => walk(k, st, nextInPara))
    : [walk(kids, st, nextInPara)];
  return cloneElement(el, undefined, ...mapped);
}

export function GlossaryProse({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const st: WalkState = { used: new Set(), ids: new Set() };
  const body = walk(children, st, false);
  return (
    <div className={className}>
      {body}
      {st.used.size > 0 && <GlossaryDismiss />}
    </div>
  );
}
