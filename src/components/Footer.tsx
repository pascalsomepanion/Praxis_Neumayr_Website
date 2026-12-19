import Link from "next/link";

const LEGAL = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

/* Footer wie bei Aste Weissteiner: schmal und dunkel – © links, Rechtliches rechts. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink">
      <div className="w-full px-6 pb-6 pt-6 md:px-10 md:pb-8 md:pt-8 lg:px-16 xl:px-20">
        <div className="flex flex-col-reverse items-center gap-4 md:flex-row md:justify-between md:gap-8">
          <p className="text-center text-[11px] tracking-[0.12em] text-white/50 md:text-left">
            © {year} Prof. h.c. Univ.-Doz. Dr. Günther Neumayr
          </p>
          <nav className="flex items-center gap-3 md:gap-6" aria-label="Rechtliche Links">
            {LEGAL.map((l, i) => (
              <span key={l.href} className="flex items-center gap-3 md:gap-6">
                {i > 0 && (
                  <span className="text-white/30" aria-hidden>
                    |
                  </span>
                )}
                <Link href={l.href} className="text-[10px] tracking-[0.12em] text-white/50 transition-colors hover:text-accent md:text-[11px]">
                  {l.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
