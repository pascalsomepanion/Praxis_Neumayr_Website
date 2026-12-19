// Inhalte der Startseite (Texte wie auf der bisherigen Website)
export const AREAS: { title: string; items: string[] }[] = [
 {
  "title": "Innere Medizin",
  "items": [
   "Umfassende Abklärung internistischer Beschwerdebilder",
   "Ursachenforschung statt reiner Symptombekämpfung",
   "Individuelle Behandlungspläne für langfristige Gesundheit",
   "Spezialisierte Betreuung bei komplexen Organerkrankungen"
  ]
 },
 {
  "title": "Kardiologie",
  "items": [
   "Modernste Herz-Kreislauf-Diagnostik (High-End Canon Ultraschall)",
   "Früherkennung von Herzrhythmusstörungen und Durchblutungsstörungen",
   "Individuelle Risikoanalyse für Schlaganfall und Herzinfarkt",
   "Langzeit-Überwachung und Blutdruck-Management"
  ]
 },
 {
  "title": "Sportmedizin",
  "items": [
   "Punktgenaue Analyse der körperlichen Leistungsfähigkeit",
   "Wissenschaftlich fundierte Trainingsberatung für alle Level",
   "Sportkardiologische Freigabe für Wettkampf und Freizeit",
   "Prävention von Überlastungsschäden und Sportverletzungen"
  ]
 },
 {
  "title": "Vorsorge",
  "items": [
   "Maßgeschneiderte Check-ups für jedes Lebensalter",
   "Frühzeitiges Erkennen von versteckten Gesundheitsrisiken",
   "Beratung zu Lebensstil, Ernährung und Vitalität",
   "Ausführliche Befundbesprechung ohne Zeitdruck"
  ]
 }
];
export const TEAM: { pre: string; name: string; full: string; role: string; img: string; text: string }[] = [
 {
  "pre": "Prof. h.c. Univ.-Doz. Dr.",
  "name": "Günther Neumayr",
  "full": "Prof. h.c. Univ.-Doz. Dr. Günther Neumayr",
  "role": "Arzt für Innere Medizin, Kardiologie & Sportmedizin",
  "img": "/team/guenther.png",
  "text": "Dr. Günther Neumayr verfügt über jahrzehntelange Erfahrung in der Inneren Medizin, Kardiologie und sportmedizinischen Diagnostik. Nach seiner Tätigkeit als Primar im Krankenhaus Innichen sowie später im Bezirkskrankenhaus Kitzbühel gründete er 2006 seine eigene Praxis in Lienz. Seine Leidenschaft für Medizin, gepaart mit wissenschaftlicher Expertise und kontinuierlicher Weiterbildung, macht ihn zu einem der angesehensten Fachärzte in der Region."
 },
 {
  "pre": "Mag.",
  "name": "Sabine Neumayr",
  "full": "Mag. Sabine Neumayr",
  "role": "Praxismanagerin / Sekretärin",
  "img": "/team/sabine.png",
  "text": "Unterstützt wird Dr. Neumayr von seiner Ehefrau Sabine Neumayr, die als erfahrene Sekretärin und Praxismanagerin für den reibungslosen organisatorischen Ablauf sorgt. Mit viel Herzlichkeit ist sie erste Ansprechpartnerin für Patienten und kümmert sich um sämtliche administrativen Belange."
 },
 {
  "pre": "",
  "name": "Peter Gstrein",
  "full": "Peter Gstrein",
  "role": "Diplomkrankenpfleger und Medizinischer Fachangestellter",
  "img": "/team/peter.png",
  "text": "In der medizinischen Betreuung wird Dr. Neumayr von Peter Gstrein, diplomierter Gesundheits- und Krankenpfleger, unterstützt. Durch seine fachliche Kompetenz, seine einfühlsame Art und langjährige Erfahrung begleitet er Patienten während diagnostischer Untersuchungen und sorgt für eine vertrauensvolle Atmosphäre."
 }
];
export const TEAM_INTRO = "In unserer Praxis für Innere Medizin und Kardiologie in Lienz steht Prof. h.c. Univ.-Doz. Dr. Günther Neumayr gemeinsam mit seinem engagierten Team für medizinische Exzellenz und persönliche Betreuung auf höchstem Niveau.";
export const TEAM_GOAL_LEAD = "Gemeinsam verfolgt unser Team ein Ziel:";
export const TEAM_GOALS = ["Ihre Gesundheit bestmöglich zu fördern,", "individuell auf Ihre Bedürfnisse einzugehen", "und Ihnen eine persönliche Betreuung auf Augenhöhe zu bieten."];
export const QUOTE: [string, string, string][] = [["Ein guter Arzt ", "lindert", " die Erkrankung,"], ["der bessere Arzt ", "heilt", " die Erkrankung,"], ["der beste Arzt ", "verhindert", " die Erkrankung."]];
export const ADDRESS = { street: "Michaelsgasse 20", city: "A-9900 Lienz", full: "Michaelsgasse 20, 9900 Lienz", phone: "+43 4852 61952", phoneHref: "tel:+43485261952", mail: "ordination@ordination-neumayr.at", map: "https://www.google.com/maps/search/?api=1&query=Michaelsgasse+20+9900+Lienz" };
export const HOURS: { day: string; short: string; time: string; open: boolean; byAppointment?: boolean }[] = [
 { day: "Montag", short: "Mo", time: "07:30–13:30", open: true },
 { day: "Dienstag", short: "Di", time: "07:30–13:30", open: true },
 { day: "Mittwoch", short: "Mi", time: "07:30–13:30", open: true },
 { day: "Donnerstag", short: "Do", time: "07:30–13:30", open: true },
 { day: "Freitag", short: "Fr", time: "nach Vereinbarung", open: false, byAppointment: true },
 { day: "Samstag", short: "Sa", time: "Geschlossen", open: false },
 { day: "Sonntag", short: "So", time: "Geschlossen", open: false },
];
