"use client";

import { useEffect, useState, type FormEvent } from "react";
import { cities } from "@/lib/cities";

const TO = "texasbitcoin@protonmail.com";

/**
 * Organizer submission form with no backend, no account and no tracking.
 * It composes a structured email in the reader's own mail app; nothing is
 * stored or sent by this site. Without JavaScript, the page's plain mailto
 * link still works.
 */
export function EventSubmitForm() {
  const [city, setCity] = useState("");

  useEffect(() => {
    // /events/submit#city=el-paso preselects the hub the reader came from.
    const m = window.location.hash.match(/city=([a-z-]+)/);
    if (m && cities.some((c) => c.slug === m[1])) queueMicrotask(() => setCity(m[1]));
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const cityName = cities.find((c) => c.slug === get("city"))?.name ?? get("city");
    const body = [
      `Group or event name: ${get("name")}`,
      `City hub: ${cityName}`,
      `Organizer link (where the next date lives): ${get("url")}`,
      `Cadence: ${get("cadence")}`,
      `Bitcoin-only? ${get("btcOnly") ? "Yes" : "No / mixed"}`,
      `One-line focus: ${get("focus")}`,
      "",
      `Anything else: ${get("notes")}`,
    ].join("\n");
    const subject = `Texas Bitcoin event submission: ${get("name")}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent";
  const label = "block text-sm font-medium text-foreground";

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-surface p-6">
      <div>
        <label htmlFor="es-name" className={label}>Group or event name *</label>
        <input id="es-name" name="name" required maxLength={120} className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="es-city" className={label}>City hub *</label>
          <select id="es-city" name="city" required value={city} onChange={(e) => setCity(e.target.value)} className={field}>
            <option value="" disabled>Choose a city</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
            <option value="Other (say where in notes)">Other Texas city</option>
          </select>
        </div>
        <div>
          <label htmlFor="es-cadence" className={label}>Cadence *</label>
          <select id="es-cadence" name="cadence" required defaultValue="" className={field}>
            <option value="" disabled>How often?</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Recurring (irregular)</option>
            <option>Annual / one-off conference</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="es-url" className={label}>Organizer link *</label>
        <input id="es-url" name="url" type="url" required placeholder="https://" pattern="https://.*" className={field} aria-describedby="es-url-help" />
        <p id="es-url-help" className="mt-1 text-xs text-muted-2">
          The page where the next date is always posted (Meetup, Luma, your site). We link straight to it.
        </p>
      </div>
      <div>
        <label htmlFor="es-focus" className={label}>One-line focus</label>
        <input id="es-focus" name="focus" maxLength={160} className={field} placeholder="e.g. Monthly social and a beginner Q&A" />
      </div>
      <label className="flex items-center gap-2 text-sm text-muted">
        <input type="checkbox" name="btcOnly" className="h-4 w-4 accent-[var(--accent)]" />
        This is a Bitcoin-focused group
      </label>
      <div>
        <label htmlFor="es-notes" className={label}>Anything else</label>
        <textarea id="es-notes" name="notes" rows={3} maxLength={1000} className={field} />
      </div>
      <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft">
        Open in my email app
      </button>
      <p className="text-xs text-muted-2">
        This opens a pre-filled email in your own mail app. Nothing is stored or sent by this site.
      </p>
    </form>
  );
}
