import Link from "next/link";
import { site } from "@/lib/site";
import { Monogram } from "./monogram";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-foreground/10 bg-background text-accent">
                <Monogram className="h-5 w-5" />
              </span>
              <span className="font-display text-base font-semibold">
                Texas<span className="text-accent">Bitcoin</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {site.description}
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div>
              <h4 className="mb-3 font-medium text-foreground">Read</h4>
              <ul className="space-y-2 text-muted">
                <li><Link href="/start-here">Start here</Link></li>
                <li><Link href="/bitcoin-mining-map-texas">Texas mining map</Link></li>
                <li><Link href="/texas-strategic-bitcoin-reserve#reserve-ledger">Reserve ledger</Link></li>
                <li><Link href="/texas-bitcoin-glossary">Bitcoin glossary</Link></li>
                <li>
                  <Link href="/history-of-bitcoin-in-texas" className="hover:text-accent-soft">
                    History of Bitcoin in Texas
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-accent-soft">
                    Texas Bitcoin Events
                  </Link>
                </li>
                <li><Link href="/texas-online-casino" className="hover:text-accent-soft">Texas gambling law</Link></li>
                <li><Link href="/research" className="hover:text-accent-soft">Research library</Link></li>
                <li><a href="/sources" className="hover:text-accent-soft">Primary sources</a></li>
                <li><a href="/rss.xml" className="hover:text-accent-soft">RSS feed</a></li>
                <li>
                  <Link href="/about" className="hover:text-accent-soft">
                    About &amp; Editorial Standards
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-medium text-foreground">Legal</h4>
              <ul className="space-y-2 text-muted">
                <li>
                  <Link href="/disclosure" className="hover:text-accent-soft">Funding disclosure</Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="hover:text-accent-soft">
                    Legal disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-2">
          <p>
            <strong className="text-muted">Independent research and reference.</strong>{" "}
            TexasBitcoin.com does not provide financial, investment, legal,
            or tax advice. We do not custody or transmit digital assets or
            facilitate digital asset transactions. Bitcoin and other digital
            assets are volatile and can lose all their value. Consult a qualified
            professional for advice specific to your situation.
          </p>
          <p className="mt-3">
            © TexasBitcoin.com · Independent publisher. No government affiliation. Editors control coverage.
          </p>
        </div>
      </div>
    </footer>
  );
}
