import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import { LoneStar } from "@/components/lone-star";
import { cities, cityPath } from "@/lib/cities";

// Spanish-language starter page. Deliberately short: it orients a newcomer and
// routes to the English reference pages, where the sourced detail lives. The
// root layout sets lang="en"; this page marks its own content lang="es".

const pageUrl = `${site.url}/es/empieza-aqui`;

export const metadata: Metadata = {
  title: "Empieza aquí: Bitcoin en Texas, en español",
  description:
    "Una introducción sencilla a Bitcoin en Texas: qué es, cómo guardarlo con seguridad, qué dice la ley de Texas y dónde encontrar reuniones locales. Gratis, sin registro.",
  alternates: { canonical: pageUrl, languages: { en: `${site.url}/start-here`, es: pageUrl } },
  openGraph: {
    images: ogImages("Empieza aquí: Bitcoin en Texas"),
    type: "website",
    locale: "es_US",
    title: "Empieza aquí: Bitcoin en Texas, en español",
    description: "Qué es Bitcoin, cómo guardarlo con seguridad y qué dice la ley de Texas.",
    url: pageUrl,
  },
};

const linkCls = "underline decoration-accent/30 underline-offset-2 hover:text-accent-soft";

export default function EmpiezaAquiPage() {
  return (
    <div lang="es">
      <section className="relative overflow-hidden border-b border-border">
        <LoneStar className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-accent/[0.05]" />
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-16 sm:pt-20">
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">Inicio</Link> / Empieza aquí
          </nav>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Empieza aquí: Bitcoin en Texas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            TexasBitcoin es una publicación independiente de investigación y
            referencia. No vendemos nada, no pedimos registro y no guardamos ni
            transferimos dinero de nadie.
          </p>
          <p className="mt-3 text-sm text-muted-2">
            <Link href="/start-here" lang="en" className={linkCls}>Read this in English</Link>
          </p>
        </div>
      </section>

      <div className="prose-tx mx-auto max-w-3xl px-5 py-10">
        <h2>¿Qué es Bitcoin?</h2>
        <p>
          Bitcoin es dinero digital que nadie controla en solitario: una red de
          computadoras en todo el mundo lleva un registro público de quién
          tiene qué. La unidad más pequeña se llama <strong>satoshi</strong>; no
          necesitas comprar un bitcoin entero.
        </p>

        <h2>Cómo guardarlo con seguridad</h2>
        <ul>
          <li>
            <strong>Autocustodia</strong> significa que tú guardas las llaves. Tu
            billetera te dará 12 o 24 palabras de respaldo: escríbelas en papel
            y nunca se las compartas a nadie.
          </li>
          <li>
            Nadie legítimo te pedirá enviar Bitcoin ni pagar en efectivo en un
            cajero de criptomonedas. Si alguien lo hace, es una estafa.{" "}
            <Link href="/texas-crypto-kiosk-scams" lang="en" className={linkCls}>Más sobre estafas en cajeros (en inglés)</Link>.
          </li>
          <li>Empieza con poco, aprende y verifica todo.</li>
        </ul>

        <h2>¿Qué dice la ley de Texas?</h2>
        <p>
          En 2014, el Departamento de Banca de Texas (Memorándum de Supervisión
          1037) determinó que Bitcoin no es &ldquo;dinero&rdquo; bajo la ley
          estatal de servicios monetarios. En 2025, la ley SB 21 creó la Reserva
          Estratégica de Bitcoin de Texas, administrada por el Contralor. La ley
          federal (18 U.S.C. § 1960) sigue prohibiendo operar sin licencia un
          negocio de transmisión de dinero.{" "}
          <Link href="/texas-bitcoin-law-timeline" lang="en" className={linkCls}>
            Ver la cronología con fuentes primarias (en inglés)
          </Link>
          .
        </p>

        <h2>Reuniones locales</h2>
        <p>Las reuniones son gratuitas y no necesitas comprar nada para asistir.</p>
        <ul>
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={cityPath(c)} lang="en" className={linkCls}>{c.name}</Link>
            </li>
          ))}
        </ul>

        <h2>Aviso</h2>
        <p>
          Esto no es asesoría financiera, legal ni fiscal. Consulta nuestro{" "}
          <Link href="/disclaimer" lang="en" className={linkCls}>aviso legal</Link> y el{" "}
          <Link href="/texas-bitcoin-glossary" lang="en" className={linkCls}>glosario</Link>.
        </p>
      </div>
    </div>
  );
}
