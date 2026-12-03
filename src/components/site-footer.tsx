import Link from "next/link";
import { CATALOG_MODELS } from "@/lib/catalog-data";
import { ArrowUpRight } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-bone">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[15px] font-semibold tracking-[0.26em]">AUTOLUNDRY</p>
            <p className="eyebrow mt-2 text-[8px] tracking-[0.3em] text-bone/50">
              Wash · Iron · Fold
            </p>
            <p className="mt-6 max-w-xs font-serif text-[19px] leading-[1.5] text-bone/75">
              The future of laundry — automatic, smart and quiet enough to live with.
            </p>
            <Link
              href="/configure"
              className="mt-7 inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-[12px] tracking-[0.14em] uppercase transition-colors hover:border-bone"
            >
              Configure yours <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div>
            <p className="eyebrow text-bone/40">Models</p>
            <ul className="mt-4 space-y-2.5">
              {CATALOG_MODELS.map((model) => (
                <li key={model.slug}>
                  <Link
                    href={`/models/${model.slug}`}
                    className="text-[13px] text-bone/75 transition-colors hover:text-bone"
                  >
                    {model.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/models"
                  className="text-[13px] text-bone/75 transition-colors hover:text-bone"
                >
                  Compare all
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-bone/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/configure", label: "Configurator" },
                { href: "/technology", label: "Technology" },
                { href: "/story", label: "Our story" },
                { href: "/cart", label: "Your cart" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-bone/75 transition-colors hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-bone/40">Talk to us</p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-bone/75">
              <li>
                <a className="transition-colors hover:text-bone" href="mailto:hello@autolaundry.co">
                  hello@autolaundry.co
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-bone" href="tel:+18005550142">
                  +1 (800) 555-0142
                </a>
              </li>
              <li className="text-bone/45">Mon–Sat · 8am–7pm ET</li>
              <li className="text-bone/45">Showroom: 42 Foundry St, NYC</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bone/12 pt-6 text-[11px] text-bone/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AutoLaundry Labs, Inc. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            Shark Tank assessment build · Prices in USD
          </p>
        </div>
      </div>
    </footer>
  );
}
