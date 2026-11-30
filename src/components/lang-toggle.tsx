"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// EN / ES switch, shown only on pages that have a translation. Add a pair here
// when another page is translated.
const PAIRS: [en: string, es: string][] = [["/start-here", "/es/empieza-aqui"]];

export function LangToggle() {
  const path = usePathname();
  const pair = PAIRS.find(([en, es]) => path === en || path === es);
  if (!pair) return null;
  const isEs = path === pair[1];
  // On phones only the *other* language shows, so the header doesn't overflow.
  const cls = (on: boolean) =>
    `rounded px-1.5 py-0.5 ${on ? "hidden bg-surface-2 font-semibold text-foreground sm:inline" : "text-muted hover:text-foreground"}`;
  return (
    <span className="flex items-center text-xs" aria-label="Language / Idioma" role="group">
      <Link href={pair[0]} hrefLang="en" lang="en" aria-current={!isEs ? "page" : undefined} className={cls(!isEs)}>
        EN
      </Link>
      <span aria-hidden="true" className="hidden text-muted-2 sm:inline">/</span>
      <Link href={pair[1]} hrefLang="es" lang="es" aria-current={isEs ? "page" : undefined} className={cls(isEs)}>
        ES
      </Link>
    </span>
  );
}
