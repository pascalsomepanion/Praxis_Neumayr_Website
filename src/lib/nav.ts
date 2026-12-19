// Gemeinsame Navigation: Abschnitte, aktiver Bereich und Sprung zu einem Abschnitt
export const NAV = [
  { id: "leistungen", label: "Leistungen" },
  { id: "kosten", label: "Kosten" },
  { id: "team", label: "Über uns" },
  { id: "kontakt", label: "Kontakt" },
] as const;

export type SectionId = (typeof NAV)[number]["id"] | "";

type Jumper = (id: string) => boolean;
let jumper: Jumper | null = null;

/** Die Desktop-Bühne meldet hier, wie sie zu einem Abschnitt springt. */
export function setStoryJumper(fn: Jumper | null) {
  jumper = fn;
}

/** Springt zu einem Abschnitt der Startseite – auf der Bühne oder in der mobilen Ansicht. */
export function jumpTo(id: string): boolean {
  if (jumper && jumper(id)) return true;
  const el = document.getElementById(id);
  if (el && el.offsetParent !== null) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  return false;
}

/** Aktiven Abschnitt an den Header melden. */
export function announceSection(id: SectionId) {
  window.dispatchEvent(new CustomEvent<SectionId>("praxis:section", { detail: id }));
}
