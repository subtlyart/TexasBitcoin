import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { EventSubmitForm } from "@/components/event-submit-form";

export const metadata: Metadata = {
  title: "Submit a Texas Bitcoin Meetup or Event",
  description:
    "List your Texas Bitcoin meetup or conference in the free, open directory. No account, no fee; we link straight to the organizer.",
  alternates: { canonical: `${site.url}/events/submit` },
};

export default function SubmitEventPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <nav className="text-xs text-muted-2">
        <Link href="/" className="hover:text-accent-soft">Home</Link> /{" "}
        <Link href="/events" className="hover:text-accent-soft">Events</Link> / Submit
      </nav>
      <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight">
        Submit a meetup or event
      </h1>
      <p className="mt-4 leading-relaxed text-muted">
        Listings are free and editorial. We list recurring Bitcoin gatherings
        with a working organizer link, and we verify each one before it goes
        up. No account, no fee, and we never sell or promote placements. See
        our <Link href="/disclaimer" className="underline hover:text-accent-soft">disclosures</Link>.
      </p>
      <div className="mt-8">
        <EventSubmitForm />
      </div>
      <p className="mt-4 text-xs text-muted-2">
        Prefer plain email?{" "}
        <a href="mailto:texasbitcoin@protonmail.com?subject=Texas%20Bitcoin%20event%20submission" className="underline hover:text-accent-soft">
          texasbitcoin@protonmail.com
        </a>
      </p>
    </div>
  );
}
