// Öffnungsstatus nach Wiener Zeit: Mo–Do 07:30–13:30, Fr nach Vereinbarung, Sa/So geschlossen
const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

export function openingStatus(date: Date): { open: boolean; text: string; hint: string } {
  const vienna = new Date(date.toLocaleString("en-US", { timeZone: "Europe/Vienna" }));
  const wd = (vienna.getDay() + 6) % 7;
  const h = vienna.getHours() + vienna.getMinutes() / 60;
  if (wd < 4 && h >= 7.5 && h < 13.5) return { open: true, text: "Jetzt geöffnet", hint: "bis 13:30" };
  if (wd < 4 && h < 7.5) return { open: false, text: "Derzeit geschlossen", hint: "öffnet heute um 07:30" };
  if (wd === 4) return { open: false, text: "Heute nach Vereinbarung", hint: "Montag ab 07:30" };
  // nächster Öffnungstag
  const next = wd < 3 ? wd + 1 : 0;
  return { open: false, text: "Derzeit geschlossen", hint: `öffnet ${next === wd + 1 ? "morgen" : DAYS[next]} um 07:30` };
}
