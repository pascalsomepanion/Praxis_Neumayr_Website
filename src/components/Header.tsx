"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, jumpTo, type SectionId } from "@/lib/nav";

/* Header wie bei Aste Weissteiner: oben ohne Box, Logo und Menü stehen frei auf der Seite.
   Beim Scrollen blendet dahinter eine helle Glasfläche ein, die nach unten weich ausläuft. */
export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // aktiver Bereich: kommt von der Bühne (Desktop) oder aus der Lage der Abschnitte (Handy)
  useEffect(() => {
    if (!onHome) {
      setActive("");
      return;
    }
    const onSection = (e: Event) => setActive((e as CustomEvent<SectionId>).detail);
    window.addEventListener("praxis:section", onSection);
    return () => window.removeEventListener("praxis:section", onSection);
  }, [onHome]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (onHome && jumpTo(id)) {
      e.preventDefault();
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const linkCls =
    "relative py-1 text-[13px] lg:text-[14px] font-semibold tracking-[0.2em] text-ink transition-opacity duration-300 hover:opacity-70";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-[120%] bg-white/60 backdrop-blur-md transition-opacity duration-500 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] ${
            scrolled || open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="relative flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-8 md:px-10 md:py-5 xl:px-16">
          <Link
            href="/"
            aria-label="Zur Startseite"
            onClick={(e) => {
              setOpen(false);
              if (onHome) {
                e.preventDefault();
                window.history.replaceState(null, "", "/");
                window.scrollTo({ top: 0, behavior: "auto" });
              }
            }}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-herz-titel.png" alt="" width={26} height={37} className="h-8 w-auto shrink-0 mix-blend-multiply sm:h-9" />
            <span className="flex min-w-0 flex-col leading-tight text-ink">
              <span className="whitespace-nowrap text-[10px] font-semibold lowercase tracking-[0.1em] min-[400px]:tracking-[0.16em] sm:text-[13px] sm:tracking-[0.22em] xl:text-[15px] xl:tracking-[0.25em]">
                innere medizin <span className="text-accent">|</span> kardiologie <span className="text-accent">|</span> sportmedizin
              </span>
              <span className="mt-0.5 text-[9px] font-semibold lowercase tracking-[0.3em] opacity-75 sm:text-[11px]">ordination lienz</span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-8 lg:flex xl:gap-12" aria-label="Hauptnavigation">
            {NAV.map((l) => (
              <Link key={l.id} href={`/#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? "true" : undefined} className={linkCls}>
                {l.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 right-[0.2em] h-px origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    active === l.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-m-2 shrink-0 p-2 text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/10 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              id="mobile-menu"
              className="fixed right-4 top-[68px] z-50 w-[min(64vw,240px)] rounded-2xl border border-ink/5 bg-white/80 p-2.5 backdrop-blur-md lg:hidden"
              style={{ transformOrigin: "top right", boxShadow: "0 16px 48px rgba(28,25,23,0.16)" }}
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            >
              <nav className="flex flex-col gap-0.5" aria-label="Mobile Hauptnavigation">
                {NAV.map((l) => (
                  <Link
                    key={l.id}
                    href={`/#${l.id}`}
                    onClick={go(l.id)}
                    className={`rounded-xl px-3.5 py-3 text-sm font-semibold tracking-[0.2em] text-ink transition-colors hover:bg-accent-muted ${
                      active === l.id ? "bg-accent-muted text-accent" : ""
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
