import { MetroBadge } from "@/components/event-symbols";
import { BigTexEmblem } from "@/components/big-tex-emblem";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { site } from "@/lib/site";
import { cities, cityBySlug, cityPath, meetupsForCity } from "@/lib/cities";
import { formatVerified } from "@/lib/events";
import { PrintButton } from "@/components/print-button";

// Printable organizer flyer. The QR code is rendered to inline SVG at build
// time (static params, no client JS), so it prints crisp at any size and the
// page works offline once loaded. Layout and print rules: `.flyer` in
// globals.css. Single US Letter page, black on white, one accent.

type Params = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const city = cityBySlug((await params).city);
  if (!city) return {};
  return {
    title: `Printable Bitcoin Meetup Flyer — ${city.name}`,
    description: `A single-page printable flyer for Bitcoin meetups in ${city.name}, with a QR code to the city hub.`,
    alternates: { canonical: `${site.url}${cityPath(city)}/flyer` },
  };
}

async function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, {
    type: "svg",
    width: 192,
    errorCorrectionLevel: "M",
    margin: 4,
    color: { dark: "#111111", light: "#ffffff" },
  });
}

export default async function FlyerPage({ params }: Params) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();
  const groups = meetupsForCity(city);
  const hubUrl = `${site.url}${cityPath(city)}`;
  const esUrl = `${site.url}/es/empieza-aqui`;
  const [hubQr, esQr] = await Promise.all([qrSvg(hubUrl), qrSvg(esUrl)]);

  return (
    <div className="flyer-page mx-auto max-w-4xl px-5 py-10">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href={cityPath(city)} className="text-muted-2 hover:text-accent-soft">
          ← Back to {city.name}
        </Link>
        <PrintButton />
      </div>

      <article className="flyer" aria-label={`Printable flyer for ${city.name}`}>
        <div className="flyer-head">
          <BigTexEmblem variant="print" decorative />
          <p className="flyer-kicker">texasbitcoin.com · free · no login · nothing for sale</p>
          <h1 className="flyer-title"><MetroBadge city={city} /> Bitcoin in {city.name}</h1>
          <p className="flyer-sub">
            Curious about Bitcoin? Come ask questions. Bring nothing but
            curiosity; you never need to buy anything at a meetup.
          </p>
        </div>

        <section className="flyer-body">
          <div>
            <h2 className="flyer-h2">Local meetups</h2>
            {groups.length > 0 ? (
              <ul className="flyer-list">
                {groups.map((g) => (
                  <li key={g.name}>
                    <strong>{g.name}</strong> · {g.cadence}
                    <br />
                    <a href={g.url} className="flyer-url">{g.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
                    <small className="block tabular-nums">Verified <time dateTime={g.last_verified}>{formatVerified(g.last_verified)}</time></small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flyer-p">
                Meeting details: ______________________________
                <br />
                <br />
                When: _____________ Where: _________________
              </p>
            )}

            <h2 className="flyer-h2">Three things to know</h2>
            <ol className="flyer-list">
              <li>Never share your 12 or 24 backup words with anyone, ever.</li>
              <li>No real organizer will ask you to send Bitcoin, or to pay in cash at a kiosk.</li>
              <li>Start small, learn self-custody, and verify everything.</li>
            </ol>
          </div>

          <div className="flyer-qrs">
            <figure className="flyer-qr">
              <div role="img" aria-label="QR code for the local meetup hub" dangerouslySetInnerHTML={{ __html: hubQr }} />
              <figcaption>
                <strong>{city.name} hub</strong>
                <br />
                <a className="flyer-url" href={hubUrl}>{hubUrl.replace("https://", "")}</a>
              </figcaption>
            </figure>
            <figure className="flyer-qr flyer-qr-sm" lang="es">
              <div role="img" aria-label="Código QR para la guía en español" dangerouslySetInnerHTML={{ __html: esQr }} />
              <figcaption>
                <strong>¿Nuevo? Empieza aquí</strong>
                <br />
                <a className="flyer-url" href={esUrl}>{esUrl.replace("https://", "")}</a>
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="flyer-foot">
          An independent research and reference publication. Not financial,
          legal, or tax advice. We do not custody, transmit, or sell any
          digital asset.
        </div>
      </article>
    </div>
  );
}
