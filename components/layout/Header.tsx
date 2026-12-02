"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ClipboardList, Mail, Menu, Phone, X } from "lucide-react";
import { de } from "@/content/de";
import { Container } from "@/components/ui/Container";
import { useQuote } from "@/components/quote/QuoteProvider";

export function Header({ logo }: { logo: ReactNode }) {
  const { count, openDrawer } = useQuote();
  const [menuOpen, setMenuOpen] = useState(false);
  const c = de.company;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkCls =
    "flex min-h-14 items-center border-b-4 border-transparent px-4 text-base font-semibold text-white hover:border-amber hover:bg-white/5";

  return (
    <>
      <header className="border-b border-line bg-white">
        <Container className="flex items-center justify-between gap-6 py-4">
          <Link href="/" aria-label={`${c.name}: ${de.nav[0].label}`} className="shrink-0">
            {logo}
          </Link>
          <ul className="hidden items-center gap-8 text-base font-semibold text-heading md:flex">
            <li>
              <a href={c.phoneHref} className="flex items-center gap-2 hover:underline">
                <Phone className="h-5 w-5 text-navy" aria-hidden />
                {c.phone}
              </a>
            </li>
            <li>
              <a href={c.emailHref} className="flex items-center gap-2 hover:underline">
                <Mail className="h-5 w-5 text-navy" aria-hidden />
                {c.email}
              </a>
            </li>
          </ul>
        </Container>
      </header>

      {/* Navy menu bar (sticky). On mobile: burger on the left, quote button always visible on the right. */}
      <div className="sticky top-0 z-30 bg-navy text-white" data-theme="dark">
        <Container className="flex min-h-14 items-center justify-between gap-3">
          <nav aria-label={de.a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-stretch">
              {de.nav.map((item) => (
                <li key={item.label} className="flex">
                  {item.href.includes("#") ? (
                    <a href={item.href} className={linkCls}>
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={linkCls}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="-ml-2 flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-base font-semibold text-white hover:bg-white/10 lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? de.a11y.closeMenu : de.a11y.openMenu}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            {de.a11y.menu}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`${de.quoteButton.ariaLabel} (${de.quoteButton.positions(count)})`}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-amber px-4 text-base font-bold text-navy hover:bg-amber-hover"
          >
            <ClipboardList className="h-5 w-5" aria-hidden />
            <span aria-hidden>
              {de.quoteButton.label} ({count})
            </span>
          </button>
        </Container>

        {menuOpen && (
          <nav id="mobile-nav" aria-label={de.a11y.mainNav} className="border-t border-white/15 bg-navy-900 lg:hidden">
            <Container className="py-2">
              <ul>
                {de.nav.map((item) => (
                  <li key={item.label} className="border-b border-white/10 last:border-0">
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-12 items-center text-lg font-semibold text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </nav>
        )}
      </div>
    </>
  );
}
