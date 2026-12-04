"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-semibold text-[#1a1206] transition-colors hover:bg-accent-soft"
    >
      <Printer className="h-4 w-4" /> Print Local Meetup Flyer
    </button>
  );
}
