"use client";

import { useEffect, useState } from "react";
import { AREAS, TEAM, TEAM_INTRO, TEAM_GOAL_LEAD, TEAM_GOALS, QUOTE, ADDRESS, HOURS } from "@/lib/content";
import { AREA_ART } from "./mobileArt";
import { InView } from "./InView";
import { announceSection, NAV, type SectionId } from "@/lib/nav";
import { openingStatus } from "@/lib/hours";

/* Handy, Tablet und „weniger Bewegung“: dieselben Inhalte untereinander, mit ruhigen Einblendungen. */

// eine echte Pulslinie (P, QRS, T) für das Startbild
function ecgPath(width: number, beats: number, base: number) {
  const per = width / beats;
  let d = "";
  for (let x = 0; x <= width; x += 2) {
    const f = (x % per) / per;
    let y = 0;
    y -= 6 * Math.exp(-(((f - 0.1) / 0.025) ** 2));
    y += 5 * Math.exp(-(((f - 0.205) / 0.007) ** 2));
    y -= 46 * Math.exp(-(((f - 0.23) / 0.008) ** 2));
    y += 12 * Math.exp(-(((f - 0.255) / 0.009) ** 2));
    y -= 10 * Math.exp(-(((f - 0.45) / 0.05) ** 2));
    d += `${x === 0 ? "M" : "L"}${x} ${(base + y).toFixed(1)} `;
  }
  return d;
}
const ECG = ecgPath(720, 4, 70);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] font-medium uppercase tracking-[0.5em] text-accent">{children}</p>
);

const ICON = {
  clock: (
    <>
      <circle cx="28" cy="28" r="20" />
      <path d="M28 16 V28 L37 33" />
    </>
  ),
  doc: (
    <>
      <path d="M16 8 H34 L42 16 V48 H16 Z M34 8 V16 H42" />
      <path d="M33 28 C30 25 26 25 24 28 C22 31 22 35 24 38 C26 41 30 41 33 38 M20 31 H29 M20 35 H28" />
    </>
  ),
  info: (
    <>
      <circle cx="28" cy="28" r="20" />
      <path d="M28 25 V38 M28 18 V19" />
    </>
  ),
};
function Icon({ name, className = "h-10 w-10" }: { name: keyof typeof ICON; className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} fill="none" stroke="#b86308" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICON[name]}
    </svg>
  );
}

function useMobileSections() {
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    let raf = 0;
    const update = () => {
      raf = 0;
      const first = document.getElementById(ids[0]);
      if (!first || first.offsetParent === null) return; // mobile Ansicht ist nicht aktiv
      const line = window.innerHeight * 0.35;
      let current: SectionId = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      announceSection(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

function OpeningStatus({ center = false }: { center?: boolean }) {
  const [s, setS] = useState<{ open: boolean; text: string; hint: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(openingStatus(new Date()));
    tick();
    const t = window.setInterval(tick, 60_000);
    return () => window.clearInterval(t);
  }, []);
  if (!s) return <p className="h-6" aria-hidden />;
  return (
    <p className={`flex items-center gap-2.5 text-sm ${center ? "justify-center" : ""}`} aria-live="polite">
      <span className={`h-2 w-2 rounded-full ${s.open ? "bg-accent shadow-[0_0_0_4px_rgba(184,99,8,.15)]" : "bg-stone-400 shadow-[0_0_0_4px_rgba(168,162,158,.2)]"}`} />
      <b className="font-semibold">{s.text}</b>
      <span className="text-ink-muted">{s.hint}</span>
    </p>
  );
}

export function StoryMobile() {
  useMobileSections();
  const today = (new Date().getDay() + 6) % 7;
  return (
    <div className="story-mobile overflow-x-hidden text-ink">
      {/* ---------------- Startbild ---------------- */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(240,196,143,0.35),transparent)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-herz-titel.png" alt="Das gemalte Herz der Ordination" width={716} height={1024} className="m-heart relative w-36 mix-blend-multiply sm:w-48" />
        <div className="relative mt-8">
          <Eyebrow>Ordination</Eyebrow>
          <p className="mt-5 text-[11px] uppercase tracking-[0.3em] text-ink-muted sm:text-[13px]">Prof. h.c. Univ.-Doz. Dr.</p>
          <h1 className="title-glow mt-3 text-[2.6rem] font-light leading-[1.1] tracking-[0.04em] sm:text-6xl">Günther Neumayr</h1>
          <div className="mx-auto mt-6 h-px w-14 bg-accent" />
          <p className="mt-5 text-[15px] tracking-[0.18em] text-ink-muted sm:text-lg">Wahlarztpraxis in Lienz | Osttirol</p>
        </div>
        <svg viewBox="0 0 720 100" className="m-ecg relative mt-10 w-full max-w-xl" aria-hidden>
          <path d={ECG} fill="none" stroke="#b86308" strokeWidth={1.6} strokeLinejoin="round" pathLength={1} />
        </svg>
        <a href="#leistungen" className="relative mt-8 flex flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-ink/60">
          Mehr Entdecken
          <svg className="aw-arrow" width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden>
            <path d="M5 1v11M1 8l4 4 4-4" stroke="currentColor" strokeWidth="1.1" />
          </svg>
        </a>
      </section>

      {/* ---------------- Leistungen ---------------- */}
      <section id="leistungen" className="scroll-mt-20 px-6 py-16 sm:px-10 md:py-24">
        <InView className="mx-auto max-w-3xl">
          <Eyebrow>Leistungen</Eyebrow>
          <h2 className="title-glow mt-4 text-[2rem] font-light leading-tight sm:text-5xl">Ihre Gesundheit im Mittelpunkt</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Ihre Gesundheit verdient Zeit und Präzision. Wir begleiten Sie ganzheitlich mit fachlicher Expertise.
          </p>
        </InView>
        <div className="mx-auto mt-14 flex max-w-4xl flex-col gap-20 md:gap-24">
          {AREAS.map((a, i) => (
            <InView key={a.title} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`} threshold={0.3}>
              <div className="mx-auto w-full max-w-[280px] md:max-w-[340px]" dangerouslySetInnerHTML={{ __html: AREA_ART[i] }} />
              <div>
                <p className="text-xs tracking-[0.5em] text-accent">0{i + 1} / 04</p>
                <h3 className="title-glow mt-3 text-3xl font-light sm:text-4xl">{a.title}</h3>
                <div className="my-5 h-px w-14 bg-accent" />
                <ul className="flex flex-col gap-3">
                  {a.items.map((it, j) => (
                    <li key={it} className="reveal-item flex gap-3.5 text-[15px] leading-relaxed text-stone-700" style={{ transitionDelay: `${0.25 + j * 0.1}s` }}>
                      {i === 3 ? (
                        <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0" aria-hidden>
                          <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="#9a5206" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      )}
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </InView>
          ))}
        </div>
      </section>

      {/* ---------------- Honorar & Kosten ---------------- */}
      <section id="kosten" className="scroll-mt-20 bg-[radial-gradient(ellipse_at_30%_40%,#fbf0e4,transparent_60%)] px-6 py-16 sm:px-10 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
          <InView className="flex flex-col items-start">
            <Eyebrow>Transparenz</Eyebrow>
            <h2 className="title-glow mt-4 text-[2rem] font-light leading-tight sm:text-5xl">Honorar &amp; Kosten</h2>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">Transparente Information zu Ihren Behandlungskosten.</p>
            <div className="relative mx-auto mt-10 h-[220px] w-[220px] lg:mx-0">
              <svg viewBox="0 0 220 220" className="m-ring absolute inset-0" aria-hidden>
                <circle cx="110" cy="110" r="86" fill="none" stroke="#1c1917" strokeOpacity={0.4} strokeWidth={1} />
                <circle cx="110" cy="110" r="98" fill="none" stroke="#b86308" strokeWidth={1.6} pathLength={1} className="m-ring-prog" transform="rotate(-90 110 110)" />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hero-herz-titel.png" alt="" width={716} height={1024} className="absolute left-1/2 top-1/2 h-[140px] w-auto -translate-x-1/2 -translate-y-1/2 mix-blend-multiply" />
              {(["clock", "doc", "info"] as const).map((n, j) => {
                const a = ((-90 + j * 120) * Math.PI) / 180;
                return (
                  <span
                    key={n}
                    className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent"
                    style={{ left: 110 + 98 * Math.cos(a), top: 110 + 98 * Math.sin(a) }}
                  >
                    <svg viewBox="0 0 56 56" className="h-6 w-6" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {ICON[n]}
                    </svg>
                  </span>
                );
              })}
            </div>
          </InView>
          <div className="flex flex-col gap-5">
            <InView className="card-glass">
              <div className="flex gap-5">
                <Icon name="clock" className="h-10 w-10 shrink-0" />
                <div>
                  <p className="text-xs tracking-[0.5em] text-accent">01 / 03</p>
                  <h3 className="mt-2 text-2xl font-light">Wahlarzt-Ordination</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                    Wir führen unsere Praxis als Wahlarzt-Ordination. Das ermöglicht uns, genau das Kostbarste in Ihre Behandlung zu investieren:
                  </p>
                  <p className="mt-1 text-3xl font-light text-accent">ausreichend Zeit.</p>
                </div>
              </div>
            </InView>
            <InView className="card-glass">
              <div className="flex gap-5">
                <Icon name="doc" className="h-10 w-10 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.5em] text-accent">02 / 03</p>
                  <h3 className="mt-2 text-2xl font-light">Verrechnung</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-3">
                    {[
                      ["Ohne Zeitdruck", "In einer entspannten Atmosphäre ohne Zeitdruck widmen wir uns intensiv Ihrer Diagnose und Therapie."],
                      ["Direkt mit Ihnen", "Die Verrechnung erfolgt direkt mit Ihnen als Patient."],
                      ["Honorarnote", "Im Anschluss erhalten Sie von uns eine detaillierte Honorarnote, die Sie unkompliziert bei Ihrem Sozialversicherungsträger zur (Teil-)Rückerstattung einreichen können."],
                    ].map(([t, x]) => (
                      <div key={t} className="border-t border-accent/35 pt-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em]">{t}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{x}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </InView>
            <InView className="card-glass">
              <div className="flex gap-5">
                <Icon name="info" className="h-10 w-10 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.5em] text-accent">03 / 03</p>
                  <h3 className="mt-2 text-2xl font-light">Transparenz ist uns wichtig</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {[
                      ["Vorab beraten", "Da die Kosten je nach individuellem Untersuchungsumfang variieren, beraten wir Sie gerne vorab persönlich über die voraussichtlichen Honorare."],
                      ["Bei der Einreichung", "Wir unterstützen Sie zudem gerne bei Fragen zur Einreichung bei Ihrer Krankenkasse oder Zusatzversicherung."],
                    ].map(([t, x]) => (
                      <div key={t} className="border-t border-accent/35 pt-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em]">{t}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{x}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </InView>
          </div>
        </div>
      </section>

      {/* ---------------- Unser Team ---------------- */}
      <section id="team" className="scroll-mt-20 px-6 py-16 sm:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <InView>
            <Eyebrow>Über uns</Eyebrow>
            <h2 className="title-glow mt-4 text-[2rem] font-light leading-tight sm:text-5xl">Unser Team</h2>
            <p className="mt-4 max-w-xl text-base text-ink-muted sm:text-lg">Persönlich, kompetent und mit viel Erfahrung für Ihre Gesundheit da.</p>
          </InView>
          <InView className="mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/team_a.jpg" alt="Das Team der Ordination" width={1500} height={640} className="w-full rounded-2xl object-cover shadow-[0_30px_80px_rgba(120,70,20,.15)]" />
            <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-ink-muted sm:text-base">{TEAM_INTRO}</p>
          </InView>
          <div className="mt-16 flex flex-col gap-16 md:gap-20">
            {TEAM.map((p, i) => {
              const cut = p.text.search(/(?<!Dr)(?<!Mag)\. (?=[A-ZÄÖÜ])/);
              const lead = p.text.slice(0, cut + 1);
              const rest = p.text.slice(cut + 2);
              return (
                <InView key={p.name} className={`grid items-start gap-6 md:grid-cols-[280px_1fr] md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2 md:grid-cols-[1fr_280px]" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.full} width={300} height={300} className="aspect-[4/5] w-full max-w-[280px] rounded-2xl object-cover shadow-[0_24px_60px_rgba(120,70,20,.15)]" />
                  <div className="relative">
                    <span aria-hidden className="pointer-events-none absolute -top-10 right-0 hidden text-[120px] md:block font-extralight leading-none text-transparent [-webkit-text-stroke:1px_rgba(184,99,8,.22)]">
                      0{i + 1}
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-hover">{p.role}</p>
                    {p.pre && <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ink-muted">{p.pre}</p>}
                    <h3 className="title-glow mt-1.5 text-4xl font-light tracking-[0.02em]">{p.name}</h3>
                    <div className="my-5 h-px w-14 bg-accent" />
                    <p className="text-lg font-light leading-relaxed">{lead}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{rest}</p>
                  </div>
                </InView>
              );
            })}
          </div>
          <InView className="mt-20 grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-[11px] font-medium uppercase leading-loose tracking-[0.45em] text-accent">{TEAM_GOAL_LEAD}</p>
              <div className="mt-5">
                {TEAM_GOALS.map((g, i) => (
                  <p key={g} className="reveal-item border-t border-accent/25 py-4 text-xl font-light leading-snug sm:text-2xl" style={{ transitionDelay: `${0.2 + i * 0.12}s` }}>
                    <span className="mr-3 inline-block w-8 align-[4px] text-xs tracking-[0.2em] text-accent">0{i + 1}</span>
                    {g}
                  </p>
                ))}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/team_b.jpg" alt="Das Team gemeinsam" width={1500} height={700} className="w-full rounded-2xl object-cover shadow-[0_30px_80px_rgba(120,70,20,.15)]" />
          </InView>
          <InView className="quote-block mx-auto mt-24 max-w-3xl text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-herz-titel.png" alt="" width={716} height={1024} className="mx-auto h-24 w-auto mix-blend-multiply" />
            <div className="mx-auto mb-6 mt-5 h-10 w-px bg-gradient-to-b from-accent to-transparent" />
            {QUOTE.map(([a, v, b], i) => (
              <p key={v} className="reveal-item font-quote text-[1.9rem] font-light italic leading-snug text-[#2a2520] sm:text-5xl" style={{ transitionDelay: `${0.15 + i * 0.18}s` }}>
                {a}
                <em className="not-italic font-normal text-accent">{v}</em>
                {b}
              </p>
            ))}
            <div className="mx-auto mt-8 h-px w-28 bg-gradient-to-r from-transparent via-accent to-transparent" />
          </InView>
        </div>
      </section>

      {/* ---------------- Kontakt ---------------- */}
      <section id="kontakt" className="scroll-mt-20 px-6 pb-20 pt-16 sm:px-10 md:pt-24">
        <div className="mx-auto grid max-w-5xl items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <InView>
            <Eyebrow>Kontakt</Eyebrow>
            <h2 className="title-glow mt-4 text-[2rem] font-light leading-tight sm:text-5xl">So erreichen Sie uns</h2>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">Wir freuen uns auf Ihren Besuch.</p>
          </InView>
          <div className="flex flex-col gap-8">
            <InView className="text-center">
              <svg viewBox="0 0 640 300" className="m-sun mx-auto w-full max-w-[460px]" aria-hidden>
                <path d="M60 280 A260 260 0 0 1 580 280" fill="none" stroke="rgba(28,25,23,.12)" strokeWidth={2} />
                <path d="M60 280 A260 260 0 0 1 580 280" fill="none" stroke="#b86308" strokeWidth={4} strokeLinecap="round" pathLength={1} className="m-sun-open" />
                {[6, 8, 10, 12, 14].map((h) => (
                  <text key={h} x={320 - 284 * Math.cos((Math.PI * (h - 6)) / 8)} y={284 - 284 * Math.sin((Math.PI * (h - 6)) / 8)} fontSize={13} fill="#a8a29e" textAnchor="middle">
                    {h}
                  </text>
                ))}
                <text x="320" y="210" textAnchor="middle" fontSize="44" fontWeight="300" fill="#1c1917">
                  07:30 – 13:30
                </text>
                <text x="320" y="248" textAnchor="middle" fontSize="13" letterSpacing="4" fill="#b86308">
                  MONTAG BIS DONNERSTAG
                </text>
              </svg>
              <div className="mt-2 flex justify-center gap-4 sm:gap-6">
                {HOURS.map((h, i) => (
                  <span key={h.day} className="relative flex w-8 flex-col items-center gap-2" title={`${h.day}: ${h.time}`}>
                    {i === today && <span className="absolute -top-2.5 h-1 w-1 rounded-full bg-accent" />}
                    <b className={`pl-[0.18em] text-xs font-medium tracking-[0.18em] ${h.open ? "text-ink" : h.byAppointment ? "text-accent-hover" : "text-stone-400"}`}>{h.short}</b>
                    <span
                      className={`block w-6 ${h.open ? "h-0.5 bg-accent" : h.byAppointment ? "h-px bg-[repeating-linear-gradient(90deg,#b86308_0_3px,transparent_3px_6px)]" : "h-px bg-ink/15"}`}
                    />
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-muted">Freitag nach Vereinbarung · Samstag und Sonntag geschlossen</p>
              <div className="mt-3">
                <OpeningStatus center />
              </div>
            </InView>
            <InView className="card-glass">
              <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="#b86308" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Ordination
              </p>
              <div className="mt-4 grid gap-5 sm:grid-cols-[auto_1fr] sm:gap-x-12">
                <div>
                  <p className="whitespace-nowrap text-[1.6rem] font-light">{ADDRESS.street}</p>
                  <p className="text-[15px] text-ink-muted">{ADDRESS.city}</p>
                  <p className="mt-3 flex flex-wrap gap-x-3 text-[13px] font-medium text-accent">
                    <CopyAddress />
                    <span className="text-stone-300">·</span>
                    <a href={ADDRESS.map} target="_blank" rel="noopener noreferrer" className="hover:text-accent-hover">
                      Route planen
                    </a>
                  </p>
                </div>
                <div className="flex flex-col justify-center gap-3 text-sm font-medium">
                  <a href={ADDRESS.phoneHref} className="flex items-center gap-2.5 hover:text-accent">
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="#b86308" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    {ADDRESS.phone}
                  </a>
                  <a href={`mailto:${ADDRESS.mail}`} className="flex min-w-0 items-center gap-2.5 break-all hover:text-accent">
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="#b86308" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    {ADDRESS.mail}
                  </a>
                </div>
              </div>
            </InView>
          </div>
        </div>
      </section>
    </div>
  );
}

function CopyAddress() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="hover:text-accent-hover"
      onClick={() => {
        void navigator.clipboard?.writeText(ADDRESS.full).then(() => {
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        });
      }}
    >
      {done ? "Kopiert ✓" : "Adresse kopieren"}
    </button>
  );
}
