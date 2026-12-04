import { ConferenceRecord } from "@/components/conference-record";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Printer } from "lucide-react";
import { site } from "@/lib/site";
import { cardImages } from "@/lib/reference-cards";
import { LoneStar } from "@/components/lone-star";
import { MerchantQuickstart } from "@/components/merchant-quickstart";
import { cities, cityBySlug, cityPath, meetupsForCity } from "@/lib/cities";
import { LAST_VERIFIED, conferences } from "@/lib/events";
import { formatIsoDate } from "@/lib/money-law";
import { districtBySlug } from "@/lib/case-tracker";

type Params = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const city = cityBySlug((await params).city);
  if (!city) return {};
  const title = `Bitcoin Meetups in ${city.name}, Texas`;
  const description = `Recurring Bitcoin meetups in ${city.name}, local context, and a neutral newcomer and merchant quickstart. Free, no login, linked straight to organizers.`;
  const url = `${site.url}${cityPath(city)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: cardImages("events-" + city.slug), type: "website", title, description, url },
  };
}

const linkCls =
  "underline decoration-accent/30 underline-offset-2 transition-colors hover:text-accent-soft";

export default async function CityHubPage({ params }: Params) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();
  const groups = meetupsForCity(city);
  const localConferences = conferences.filter((c) => city.metro && c.metro === city.metro);
  const district = districtBySlug(city.district_slug);
  const url = `${site.url}${cityPath(city)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Bitcoin in ${city.name}`,
      url,
      itemListElement: groups.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "EventSeries", name: g.name, url: g.url },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Events", item: `${site.url}/events` },
        { "@type": "ListItem", position: 3, name: city.name, item: url },
      ],
    },
  ];

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <section className="relative overflow-hidden border-b border-border">
        <LoneStar className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-accent/[0.05]" />
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-20">
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">Home</Link> /{" "}
            <Link href="/events" className="hover:text-accent-soft">Events</Link> / {city.name}
          </nav>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{city.region}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Bitcoin in {city.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {city.summary}
            <sup>
              <a href={city.source_url} target="_blank" rel="noopener noreferrer" title={city.source_label} aria-label={`Source: ${city.source_label}`} className="px-px text-[0.7em] text-accent-soft no-underline hover:text-accent">[1]</a>
            </sup>
          </p>
          <div className="no-print mt-6 flex flex-wrap gap-3 text-sm">
            <Link href={`${cityPath(city)}/flyer`} className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 font-medium transition-colors hover:border-accent/50 hover:text-accent-soft">
              <Printer className="h-4 w-4" /> Print Local Meetup Flyer
            </Link>
            <Link href="/es/empieza-aqui" lang="es" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 font-medium transition-colors hover:border-accent/50 hover:text-accent-soft">
              Empieza aquí (español)
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-center gap-2 text-accent">
          <MapPin className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Recurring meetups</h2>
        </div>
        {groups.length > 0 ? (
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {groups.map((m) => (
              <a key={m.name} href={m.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col bg-surface p-5 transition-colors hover:bg-surface-2">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-medium text-foreground">{m.name}</span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-2 transition-colors group-hover:text-accent" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.focus}</p>
                <p className="mt-3 text-xs text-accent">{m.cadence}</p>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-4 max-w-2xl rounded-xl border border-dashed border-border p-5 text-sm leading-relaxed text-muted">
            No recurring meetup in {city.name} has been verified for this
            directory yet. We list only groups with a working organizer link. If
            you run one,{" "}
            <Link href={`/events/submit#city=${city.slug}`} className={linkCls}>send it in</Link>
            . Listings are free.
          </p>
        )}
        <p className="mt-3 text-xs text-muted-2">
          Directory verified {LAST_VERIFIED}; city context verified {formatIsoDate(city.last_verified)}. Always confirm the next date at the organizer&apos;s link.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <h2 className="font-display text-xl font-semibold tracking-tight">Local context</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {district && (
            <li>
              Federal crypto cases in this area:{" "}
              <Link href={`/texas-bitcoin-case-tracker/district/${district.slug}`} className={linkCls}>
                the {district.name}
              </Link>
            </li>
          )}
          {city.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className={linkCls} {...(r.href.startsWith("/es/") ? { lang: "es" } : {})}>{r.label}</Link>
            </li>
          ))}
          <li>
            Source: <a href={city.source_url} target="_blank" rel="noopener noreferrer" className={linkCls}>{city.source_label}</a>
          </li>
        </ul>
      </section>

      {localConferences.length > 0 && <section className="mx-auto max-w-6xl px-5 pb-12">
        <h2 className="font-display text-xl font-semibold">Conferences in the region</h2>
        <ul className="mt-3 space-y-2">{localConferences.map((c) => <li key={c.url}>
          <a href={c.url} className={linkCls}>{c.name}</a> · <ConferenceRecord event={c} />
        </li>)}</ul>
      </section>}
      <div className="mx-auto max-w-6xl px-5 pb-12">
        <MerchantQuickstart />
      </div>

      <nav aria-label="Other Texas cities" className="mx-auto max-w-6xl px-5 pb-8 text-sm text-muted-2">
        Other hubs:{" "}
        {cities
          .filter((c) => c.slug !== city.slug)
          .map((c, i) => (
            <span key={c.slug}>
              {i > 0 && " · "}
              <Link href={cityPath(c)} className={linkCls}>{c.name}</Link>
            </span>
          ))}
      </nav>
    </>
  );
}
