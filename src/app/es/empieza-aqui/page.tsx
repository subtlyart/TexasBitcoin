import { ledger } from "@/lib/reserve-ledger";
import { jsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Compass,
  Cpu,
  Zap,
  Scale,
  Layers,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { site } from "@/lib/site";
import { ogImages } from "@/lib/og";
import { LoneStar } from "@/components/lone-star";
import { meetups, METROS } from "@/lib/events";
import { cities, cityPath } from "@/lib/cities";

// Spanish translation of /start-here. Same structure and the same doors; the
// deep pages it links to are in English (marked lang="en" and "(en inglés)").
// Keep it in step with src/app/start-here/page.tsx when that page changes.
// The root layout sets lang="en"; this page marks its own content lang="es".

const pageUrl = `${site.url}/es/empieza-aqui`;

export const metadata: Metadata = {
  title: "Empieza aquí: ¿nuevo en Bitcoin en Texas?",
  description:
    "Una forma amigable y en español sencillo de entrar al mundo de Bitcoin en Texas. Encuentra la reunión más cercana, lee la versión de 60 segundos y escoge la puerta que te quede.",
  alternates: { canonical: pageUrl, languages: { "en-US": `${site.url}/start-here`, "es-US": pageUrl } },
  openGraph: {
    images: ogImages("Empieza aquí: ¿nuevo en Bitcoin en Texas?"),
    type: "website",
    locale: "es_US",
    title: "Empieza aquí: ¿nuevo en Bitcoin en Texas?",
    description:
      "La puerta de entrada a Bitcoin en Texas: encuentra tu reunión, lee la versión sencilla y empieza donde quieras.",
    url: pageUrl,
  },
};

const EN = " (en inglés)";

const doors = [
  {
    icon: Users,
    title: "Solo quiero conocer gente",
    body: "La forma más rápida de entrar es un cuarto lleno de texanos. Busca el grupo más cercano y ve a saludar: la mayoría se reúne cada mes y recibe con gusto a los nuevos.",
    href: "/events",
    cta: "Busca la reunión más cercana",
  },
  {
    icon: Compass,
    title: "Soy un texano curioso",
    body: "Empieza con la historia de cómo Bitcoin y Texas se encontraron: la energía, la llegada a Rockdale y la ley que vino después.",
    href: "/history-of-bitcoin-in-texas",
    cta: "Lee la historia" + EN,
  },
  {
    icon: Zap,
    title: "Me interesa la minería y la red eléctrica",
    body: "Texas convirtió energía desaprovechada en poder de minado y volvió a los mineros una herramienta para estabilizar la red. Mira dónde están las máquinas y cómo funcionan los números.",
    href: "/bitcoin-mining-map-texas",
    cta: "Ve el mapa de minería" + EN,
  },
  {
    icon: Scale,
    title: "Sigo la política",
    body: "Del memorándum de 2014 que dijo que Bitcoin no es “dinero” a una reserva estatal con fondos, Texas sigue trazando las líneas. La cronología registra cada paso.",
    href: "/texas-bitcoin-law-timeline",
    cta: "Abre la cronología de la ley" + EN,
  },
  {
    icon: KeyRound,
    title: "Quiero guardar la moneda",
    body: "Los productos alrededor de Bitcoin están hechos para quedarse con la moneda. La práctica es una compra fija y luego quedarte con lo que compraste. No es asesoría: es una forma de leer las ofertas.",
    href: "/buy-and-hold-bitcoin-texas",
    cta: "Lee sobre comprar y guardar" + EN,
  },
];

const layers = [
  {
    icon: Cpu,
    kicker: "La capa base",
    plain:
      "Bitcoin es dinero que puedes guardar tú mismo, protegido por electricidad y matemáticas en lugar de un banco, y en Texas esa electricidad es toda la historia.",
    href: "/history-of-bitcoin-in-texas",
    anchor: "cómo empezó en Texas",
  },
  {
    icon: Zap,
    kicker: "La red eléctrica",
    plain:
      "La energía barata y desregulada de Texas atrajo a las minas de Bitcoin más grandes del mundo después de que China las prohibió, y hoy esas minas ayudan a mantener estable la red.",
    href: "/bitcoin-mining-ercot",
    anchor: "la minería y ERCOT",
  },
  {
    icon: Scale,
    kicker: "La ley del dinero",
    plain:
      "Texas escribió reglas de verdad, una reserva estatal de Bitcoin y una moneda digital respaldada por oro, así que lo que el estado hace con Bitcoin ahora es cuestión de ley, no de opinión.",
    href: "/texas-strategic-bitcoin-reserve",
    anchor: "la reserva estatal",
  },
  {
    icon: Layers,
    kicker: "La frontera",
    plain:
      "Herramientas más nuevas como la Red Lightning permiten que Bitcoin liquide pagos al instante y casi sin costo: la parte de la historia que todavía se está construyendo.",
    href: "/texas-bitcoin-resources",
    anchor: "las herramientas que vale la pena conocer",
  },
];

const faqs = [
  {
    q: "¿Bitcoin es legal en Texas?",
    a: "Sí. Tener, comprar, vender y minar Bitcoin es legal en Texas. El estado fue más allá que la mayoría: financió una Reserva Estratégica de Bitcoin y reconoció una moneda digital respaldada por oro. Lo que dice la ley, y dónde están los límites, está en nuestras páginas de leyes (en inglés).",
  },
  {
    q: "¿De verdad Texas tiene Bitcoin?",
    a: "Las compras comunicadas en 2025 fueron de acciones del fideicomiso IBIT. La Ley del Senado 21 (SB 21), aprobada en 2025, creó una Reserva Estratégica de Bitcoin que administra el Contralor, fuera del tesoro general. La financia la Legislatura, no donaciones privadas, y no hay ninguna participación ni ficha para los ciudadanos. Quién la guarda y cómo está explicado a detalle en nuestras páginas sobre la reserva (en inglés).",
  },
  {
    q: "¿Dónde puedo gastar o encontrar Bitcoin en Texas?",
    a: "Hay comercios que lo aceptan y grupos locales que lo usan. Los mapas de comercios y herramientas gratuitas de nuestra sección de recursos te dicen dónde, y el directorio de eventos enumera las reuniones. Enlazamos directo a cada fuente y mantenemos ambos gratis y abiertos.",
  },
  {
    q: "¿Necesito comprar algo para empezar?",
    a: "No. Nada en TexasBitcoin te pide comprar, depositar ni registrarte. Puedes empezar leyendo la historia, buscando una reunión local y haciendo preguntas en persona. No vendemos Bitcoin, no lo guardamos por nadie y no cobramos comisiones por referidos: somos una publicación de referencia, no una tienda.",
  },
  {
    q: "¿Algo de esto es asesoría financiera?",
    a: "No. TexasBitcoin es una publicación de investigación y referencia, no un asesor con licencia. Explicamos lo que es cierto, citamos las fuentes y ahí paramos. No recomendamos si debes tener Bitcoin o no. Las preguntas de inversión, de qué te conviene o de impuestos son para un profesional con licencia.",
  },
];

const safety = [
  "Nunca compartas tus 12 o 24 palabras de respaldo con nadie. Quien las tiene, tiene tu Bitcoin.",
  "Ningún organizador legítimo te pedirá que le envíes Bitcoin ni que pagues en efectivo en un cajero de criptomonedas. Si alguien lo hace, es una estafa.",
  "Empieza con poco, aprende a guardar tu propio Bitcoin (autocustodia) y verifica todo.",
];

const link = "underline decoration-accent/30 underline-offset-2 transition-colors hover:text-accent-soft";

export default function EmpiezaAquiPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Empieza aquí",
      isPartOf: { "@id": `${site.url}/#website` },
      inLanguage: "es-US",
      translationOfWork: { "@id": `${site.url}/start-here#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      datePublished: "2026-11-29",
      dateModified: "2026-12-02",
      citation: [ledger.reporting.source_url],
      inLanguage: "es-US",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const metroCounts = METROS.map((metro) => ({
    metro,
    hub: cities.find((c) => c.metro === metro),
    count: meetups.filter((m) => m.metro === metro).length,
  })).filter((m) => m.count > 0);

  return (
    <div lang="es">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}

      <section className="relative overflow-hidden border-b border-border">
        <LoneStar className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-accent/[0.05]" />
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:pt-20">
          <nav className="text-xs text-muted-2">
            <Link href="/" className="hover:text-accent-soft">Inicio</Link> / Empieza aquí
          </nav>
          <p className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <LoneStar className="h-3.5 w-3.5" />
            ¡Bienvenido! ¿Eres nuevo aquí?
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Empieza aquí
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Bitcoin en Texas es más que una gráfica de precios. Son las minas en
            la red eléctrica, la ley del dinero que sale de Austin y la gente que
            se reúne en cada ciudad grande para platicar del tema. Esta página es
            la forma amigable de entrar: sin palabras raras y sin nada que
            comprar. Escoge la puerta que te quede y{" "}
            <strong className="text-foreground">empieza donde quieras</strong>.
          </p>
          <p className="mt-3 text-sm text-muted-2">
            Una publicación de investigación y referencia. No es asesoría
            financiera, de inversión, legal ni fiscal. Aquí nada está a la venta.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="flex items-center gap-2 text-accent">
          <Compass className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Escoge tu entrada</h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Cinco puertas a la misma historia. No hay una equivocada: todas se conectan.
        </p>
        <div className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {doors.map((d) => {
            const Icon = d.icon;
            return (
              <Link key={d.title} href={d.href} className="group flex flex-col bg-surface p-6 transition-colors hover:bg-surface-2">
                <div className="flex items-center gap-2 text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{d.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.body}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft">
                  {d.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-10 sm:px-10">
          <LoneStar className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-accent/[0.06]" />
          <div className="relative">
            <div className="flex items-center gap-2 text-accent">
              <Users className="h-5 w-5" strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Encuentra a tu gente</h2>
            </div>
            <p className="mt-3 max-w-2xl text-muted">
              Aprendes más en una tarde en una reunión que en una semana de
              lectura. Texas tiene grupos activos de Bitcoin en las cuatro
              grandes zonas metropolitanas; la mayoría se reúne cada mes, y los
              nuevos son justamente el punto.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {metroCounts.map(({ metro, hub, count }) => (
                <Link
                  key={metro}
                  href={hub ? cityPath(hub) : "/events"}
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm transition-colors hover:border-accent/40 hover:text-accent-soft"
                >
                  <LoneStar className="h-3.5 w-3.5 text-accent" />
                  {metro}
                  <span className="text-muted-2">
                    {count} grupo{count === 1 ? "" : "s"}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft"
            >
              Ve todas las reuniones y conferencias en Texas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="flex items-center gap-2 text-accent">
          <Layers className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">La versión de 60 segundos</h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Toda la historia de Bitcoin en Texas son cuatro capas, una encima de
          otra. Aquí va cada una en una oración. Sigue cualquier enlace para
          profundizar (en inglés) o ten a la mano el{" "}
          <Link href="/texas-bitcoin-glossary" lang="en" className={link}>glosario</Link> mientras lees.
        </p>
        <div className="mt-7 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
          {layers.map((l) => {
            const Icon = l.icon;
            return (
              <div key={l.kicker} className="bg-surface p-6 sm:flex sm:gap-5">
                <div className="flex items-center gap-2 text-accent sm:w-44 sm:shrink-0">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">{l.kicker}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-0">
                  {l.plain}{" "}
                  <Link
                    href={l.href}
                    className="font-medium text-accent-soft underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                  >
                    {l.anchor} &rarr;
                  </Link>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="flex items-center gap-2 text-accent">
          <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Tres cosas para cuidarte</h2>
        </div>
        <ol className="mt-5 max-w-2xl list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {safety.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-2">
          Más sobre{" "}
          <Link href="/texas-crypto-kiosk-scams" lang="en" className={link}>estafas en cajeros de criptomonedas</Link>
          {EN}.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Respuestas sencillas</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">Las preguntas que la gente hace de verdad en su primer día.</p>
        <dl className="mt-7 max-w-3xl divide-y divide-border border-t border-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-display text-lg font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-2">
          Este es el porche de entrada. Cuando quieras explorar, el{" "}
          <Link href="/events" className={link}>directorio de eventos</Link> te mantiene cerca de la
          gente y la{" "}
          <Link href="/texas-bitcoin-resources" className={link}>sección de recursos</Link> te
          mantiene cerca de los hechos. Los dos son gratis, los dos enlazan
          directo a la fuente y ninguno te va a pedir nada.
        </p>
        <p className="mt-8 text-xs text-muted-2">
          <a href={ledger.reporting.source_url} className={link}>Ley del Senado 21 (texto aprobado, en inglés)</a> · Publicado el 29 de noviembre de 2026 · Actualizado el 2 de diciembre de 2026 · Traducción de{" "}
          <Link href="/start-here" lang="en" className={link}>Start Here</Link>
        </p>
      </section>
    </div>
  );
}
