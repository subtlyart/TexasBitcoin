import Link from "next/link";
import { nav } from "@/lib/site";
import { BigTexEmblem } from "@/components/big-tex-emblem";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";
import { LangToggle } from "./lang-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3 sm:px-5">
        <Link href="/" className="group flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-3">
          <BigTexEmblem variant="nav" decorative />
          <span className="font-display text-base font-semibold tracking-tight max-[380px]:sr-only sm:text-lg">
            Texas<span className="text-accent">Bitcoin</span>
          </span>
        </Link>
        <nav className="flex items-center gap-0 text-[0.8rem] sm:gap-1 sm:text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-1.5 py-1.5 whitespace-nowrap text-muted transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-3"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-1 flex items-center gap-1 border-l border-border pl-2">
            <LangToggle />
            <CommandPalette />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
