"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu } from "lucide-react";
import { nav } from "@/lib/site";

export function MobileNavigation() {
  const menu = useRef<HTMLDivElement>(null);
  return (
    <div className="lg:hidden">
      <button popoverTarget="site-menu" className="flex items-center gap-1 p-2 text-muted">
        <Menu size={16} />Menu
      </button>
      <div id="site-menu" ref={menu} popover="auto"
        className="fixed inset-auto top-14 right-4 w-52 rounded-lg border border-border bg-surface p-2 text-foreground shadow-lg">
        {nav.map(item => (
          <Link key={item.href} href={item.href} onClick={() => menu.current?.hidePopover()}
            className="block rounded p-3 hover:bg-surface-2">{item.label}</Link>
        ))}
      </div>
    </div>
  );
}
