import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { citations } from "@/lib/citation";
import { jsonLd } from "@/lib/json-ld";
import { formatIsoDate } from "@/lib/money-law";
import { cardImages } from "@/lib/reference-cards";
import { site } from "@/lib/site";
import { GlossaryProse } from "./glossary-prose";

type Reference = {
  slug: string;
  section: string;
  title: string;
  description: string;
  answer: string;
  published: string;
  updated: string;
  sources: { label: string; url: string }[];
  facts: { text: string; source: number }[];
  related: { label: string; href: string }[];
};

export function referenceMetadata({ slug, title, description }: Reference): Metadata {
  const url = site.url + "/" + slug;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: cardImages(slug) },
  };
}

export function ShortReference({ record, children }: { record: Reference; children: ReactNode }) {
  const { slug, title, section, published, updated, answer, facts, sources, related } = record;
  const url = site.url + "/" + slug;
  const org = { "@type": "Organization", name: site.name, url: site.url };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: title, description: answer, mainEntityOfPage: url,
        datePublished: published, dateModified: updated, author: org, publisher: org,
        citation: citations(sources) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ] },
    ],
  };
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="text-sm text-muted"><Link href="/">Home</Link> / {section}</nav>
      <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p id="short-answer" className="mt-5 text-lg leading-relaxed">{answer}</p>
      <p className="mt-4 text-sm text-muted">By TexasBitcoin · Published {formatIsoDate(published)} · Updated {formatIsoDate(updated)}</p>
      <section className="my-8 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-accent-soft">Key facts</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed">
          {facts.map(f => <li key={f.text}>{f.text} <a className="text-accent-soft underline underline-offset-2" href={"#source-" + f.source}>[{f.source}]</a></li>)}
        </ul>
      </section>
      <GlossaryProse className="prose-tx">
        {children}
        <h2>Primary sources</h2>
        <ol>{sources.map((s, i) => <li key={s.url} className="scroll-mt-24" id={"source-" + (i + 1)}><a href={s.url}>{s.label}</a></li>)}</ol>
        <h2>Related reading</h2>
        <ul>{related.map(r => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul>
      </GlossaryProse>
    </article>
  );
}
