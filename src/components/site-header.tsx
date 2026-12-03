"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Bag, Close, Menu } from "@/components/icons";

const links = [
  { href: "/models", label: "Models" },
  { href: "/configure", label: "Configure" },
  { href: "/technology", label: "Technology" },
  { href: "/story", label: "Story" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-bone">
        <div className="shell flex h-9 items-center justify-between">
          <p className="eyebrow text-[9px] tracking-[0.2em] text-bone/80">
            Now taking 2026 reservations
          </p>
          <p className="eyebrow text-[9px] tracking-[0.2em] text-bone/80">
            Complimentary white-glove delivery
          </p>
        </div>
      </div>

      <div className="border-b border-line bg-bone/92 backdrop-blur-md">
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <Link href="/" className="group flex flex-col leading-none" aria-label="AutoLaundry home">
            <span className="text-[15px] font-semibold tracking-[0.26em] text-ink">
              AUTOLUNDRY
            </span>
            <span className="eyebrow mt-1 text-[8px] tracking-[0.3em] text-muted">
              Wash · Iron · Fold
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {links.map((link) => {
              const active =
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[13px] tracking-[0.02em] transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-ink transition-transform ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#demo"
              className="hidden text-[12px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-ink sm:block"
            >
              Book a demo
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-2 border border-ink/15 px-3.5 py-2.5 text-[12px] transition-colors hover:border-ink"
              aria-label={`Cart, ${ready ? count : 0} items`}
            >
              <Bag className="h-4 w-4" />
              <span className="tabular-nums">{ready ? count : 0}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="border border-ink/15 p-2.5 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <Close className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="border-b border-line bg-paper md:hidden">
          <div className="shell flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between border-b border-line/70 py-4 text-[15px] last:border-b-0"
              >
                {link.label}
                <span className="eyebrow text-muted">View</span>
              </Link>
            ))}
            <Link href="/configure" className="btn-dark mt-4 mb-5">
              Build yours
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
