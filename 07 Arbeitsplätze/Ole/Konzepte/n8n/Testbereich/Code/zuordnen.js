// Zuordnen und eintragen (Variante B):
// BauAV (Flos Ordner) wird nur gelesen: daraus kommt, welche Labor-Auftragsnummer zu welchem Projekt gehört.
// LaborOutput (Oles Ordner): je Projekt eine Datei <projektnummer>.json. Fehlt sie, wird sie angelegt.
// Feldnamen in den BauAV-Dateien (vorläufig, bis Flos Format steht):
const F_NUMMER = 'projektnummer';
const F_LABORNUMMERN = 'labor_auftragsnummern';
const F_BERICHTE = 'laborberichte';

const istProjekt = j => j && typeof j === 'object' && !Array.isArray(j) && j[F_NUMMER];
const bauav = $('BauAV-JSON lesen').all().map(i => i.json.projekt).filter(istProjekt);
const vorhanden = new Map();
for (const item of $input.all()) {                      // Items aus „LaborOutput-JSON lesen“
  const j = item.json.projekt;
  if (istProjekt(j)) vorhanden.set(String(j[F_NUMMER]), j);
}

const finde = (laborNr, referenz) =>
  bauav.find(p => laborNr && (p[F_LABORNUMMERN] ?? []).map(String).includes(laborNr))
  ?? bauav.find(p => laborNr && String(p[F_NUMMER]) === laborNr)
  ?? bauav.find(p => referenz && String(p[F_NUMMER]) === referenz);

const dateiname = nr => String(nr).replace(/[\/:*?"<>|]/g, '-') + '.json';
const aenderungen = new Map();                          // projektnummer -> neuer Inhalt
const probleme = [];
for (const b of $('Werte prüfen').all()) {
  const r = b.json;
  if (r.status !== 'gelesen') { probleme.push({ json: { ...r, art: 'problem' }, binary: b.binary }); continue; }
  const p = finde(r.labor_auftragsnummer, r.projekt_referenz);
  if (!p) {
    probleme.push({ json: { ...r, art: 'problem', probleme: [`Kein Projekt in BauAV zu Labor-Auftragsnummer „${r.labor_auftragsnummer || 'fehlt'}“ oder Referenz „${r.projekt_referenz || 'fehlt'}“`] }, binary: b.binary });
    continue;
  }
  const nr = String(p[F_NUMMER]);
  if (!aenderungen.has(nr)) {
    // Kopfdaten immer frisch aus BauAV, Laborberichte aus der bisherigen LaborOutput-Datei.
    const kopf = JSON.parse(JSON.stringify(p));
    delete kopf[F_BERICHTE];
    const alt = vorhanden.get(nr);
    aenderungen.set(nr, { ...kopf, [F_BERICHTE]: Array.isArray(alt?.[F_BERICHTE]) ? JSON.parse(JSON.stringify(alt[F_BERICHTE])) : [] });
  }
  const liste = aenderungen.get(nr)[F_BERICHTE];
  const eintrag = {
    pruefbericht_nr: r.pruefbericht_nr, labor: r.labor, labor_auftragsnummer: r.labor_auftragsnummer,
    datei: r.datei, absender: r.absender, eingang: r.eingang, eingetragen_am: new Date().toISOString(),
    messungen: r.messungen,
  };
  // Gleicher Bericht noch einmal (z. B. erneut geschickt): ersetzen statt doppelt eintragen.
  const idx = liste.findIndex(e => (e.pruefbericht_nr && e.pruefbericht_nr === eintrag.pruefbericht_nr) || e.datei === eintrag.datei);
  if (idx >= 0) liste[idx] = eintrag; else liste.push(eintrag);
}

const speichern = [...aenderungen.entries()].map(([nr, inhalt]) => ({
  json: { art: 'projekt', projektnummer: nr, datei_name: dateiname(nr), neu: !vorhanden.has(nr), inhalt },
}));
return [...speichern, ...probleme];
