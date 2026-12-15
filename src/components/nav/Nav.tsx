"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, waLink } from "@/content/site";
import { Wordmark } from "@/components/ui/Icons";

/**
 * Transparent over the hero, solid ivory after the first scroll.
 * Sub-pages (no full-bleed hero) start solid. Mobile gets a full-screen
 * menu with focus management and Escape-to-close.
 */
export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      // Tuck away on a deliberate downward scroll, return on any upward one.
      if (y > 600 && y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,box-shadow] duration-700 ease-[var(--ease-cine)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          solid
            ? "bg-paper/95 text-ivory shadow-[0_1px_0_rgb(243_238_250/0.1)] backdrop-blur-sm"
            : "bg-transparent text-ivory"
        }`}
      >
        <p className="bg-forest px-4 py-1 text-center text-[0.68rem] leading-snug text-ivory/80">
          Prévia demonstrativa para apresentação. Não é o site oficial; preços, contato e endereço são de exemplo.
        </p>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-8">
          <Link href="/" aria-label="Divisa Motel — início" className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className={`btn hidden sm:inline-flex ${solid ? "btn--ghost-dark" : "btn--ghost-light"}`}>
              Reservar
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="relative grid h-12 w-12 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-cine)] ${
                  open ? "rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-cine)] ${
                  open ? "-rotate-45" : "translate-y-[5px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`on-dark fixed inset-0 z-40 flex flex-col justify-between bg-forest-deep px-[var(--gutter)] pb-10 pt-[calc(var(--nav-h)+2rem)] text-ivory transition-[clip-path] duration-[900ms] ease-[var(--ease-cine)] lg:hidden ${
          open ? "[clip-path:inset(0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {nav.map((item, i) => (
            <li
              key={item.label}
              className="overflow-hidden border-b border-ivory/10"
            >
              <Link
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="display block py-4 text-[2.4rem] transition-transform duration-[900ms] ease-[var(--ease-cine)]"
                style={{
                  transform: open ? "translateY(0)" : "translateY(110%)",
                  transitionDelay: open ? `${180 + i * 60}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={waLink()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn btn--solid w-full justify-center">
          Reservar pelo WhatsApp
        </a>
      </div>
    </>
  );
}
