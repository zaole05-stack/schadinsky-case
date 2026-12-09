// Zuordnen und eintragen (Projektordner-Struktur):
// Projekte/<projekt>/bauAV/bauAV_Laborauftraege.csv  -> welche Proben zu welchem Projekt gehören (nur lesen, Flos Datei)
// Projekte/<projekt>/laborberichte/<projekt>_laborwerte.csv -> unser Ergebnis, je Projekt eine Datei, wird fortgeschrieben
// Manuell abgelegte Berichte bringen ihr Projekt aus dem Ordnerpfad mit. Mail-Berichte werden über die Proben zugeordnet.

const SPALTEN = ['projekt_id', 'pruefbericht_nr', 'labor', 'labor_auftragsnummer', 'laborauftrag_id',
  'probe_id', 'probe', 'labornummer', 'parameter', 'parameter_code', 'wert_roh', 'einheit',
  'wert_art', 'wert_zahl', 'seite', 'im_laborauftrag', 'quelle', 'datei', 'eingang', 'eingetragen_am', 'ki'];

const ohneBom = o => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [k.replace(/^﻿/, '').trim(), v]));
const zeilen = $('CSV lesen').all().map(i => ohneBom(i.json));
const auftraege = zeilen.filter(z => z.projekt_id && z.probe_id && z.parameter_code && z.wert_roh === undefined);
const bisher = zeilen.filter(z => z.projekt_id && z.wert_roh !== undefined);
const ablage = new Map($('Unterordner merken').all().map(i => i.json)
  .filter(j => j.art === 'laborberichte').map(j => [j.projekt, j.id]));

// Probe vergleichen ohne Präfix SIM-, Groß/klein und Leerzeichen: P-030 == SIM-P-030
const norm = s => String(s ?? '').toUpperCase().replace(/\s+/g, '').replace(/^SIM-/, '');
// Parameter zuordnen: Code „pak_16“ passt zu „PAK (EPA 16)“, „pcb_6“ zu „PCB (Summe 6)“, „asbest“ zu „Asbest“
const passtParameter = (code, parameter) => String(parameter ?? '').toLowerCase().includes(String(code).split('_')[0].toLowerCase());

// Projekt aus dem Ordnerpfad (nur bei manueller Ablage), über den Dateinamen vom Knoten „Eingang“.
const ordnerVon = new Map($('Eingang').all().map(i => [i.json.dateiname, i.json.projekt_ordner]).filter(([, p]) => p));

const projekte = new Map();                                  // projekt_id -> Zeilen aus bauAV
for (const a of auftraege) {
  if (!projekte.has(a.projekt_id)) projekte.set(a.projekt_id, []);
  projekte.get(a.projekt_id).push(a);
}

function findeProjekt(r) {
  const ausOrdner = r.projekt_ordner ?? ordnerVon.get(r.datei);
  if (ausOrdner) return { projekt: ausOrdner };
  const proben = [...new Set(r.messungen.map(m => norm(m.probe)))];
  const treffer = [...projekte.entries()].map(([p, liste]) => {
    const im = new Set(liste.map(a => norm(a.probe_id)));
    return { p, n: proben.filter(x => im.has(x)).length };
  }).filter(t => t.n > 0).sort((a, b) => b.n - a.n);
  if (!treffer.length) return { fehler: `Keine Probe des Berichts (${proben.join(', ')}) steht in einem bauAV-Laborauftrag` };
  if (treffer[1] && treffer[1].n === treffer[0].n) return { fehler: `Proben passen gleich gut zu mehreren Projekten: ${treffer.filter(t => t.n === treffer[0].n).map(t => t.p).join(', ')}` };
  return { projekt: treffer[0].p };
}

const csvFeld = v => {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = liste => [SPALTEN.join(','), ...liste.map(z => SPALTEN.map(k => csvFeld(z[k])).join(','))].join('\n') + '\n';
const dateiname = p => String(p).replace(/[\\/:*?"<>|]/g, '-') + '_laborwerte.csv';

const neu = new Map();                                       // projekt -> Zeilen
const probleme = [];
for (const b of $('Werte prüfen').all()) {
  const r = b.json;
  if (r.status !== 'gelesen') { probleme.push({ json: { ...r, art: 'problem' }, binary: b.binary }); continue; }
  const { projekt, fehler } = findeProjekt(r);
  const ordner = projekt && ablage.get(projekt);
  if (fehler || !ordner) {
    probleme.push({ json: { ...r, art: 'problem', projektnummer: projekt ?? 'nicht zugeordnet',
      probleme: [fehler ?? `Projektordner „${projekt}“ hat keinen Unterordner „laborberichte“`] }, binary: b.binary });
    continue;
  }
  if (!neu.has(projekt)) {
    neu.set(projekt, bisher.filter(z => z.projekt_id === projekt).map(z => ({ ...z })));
  }
  // Gleicher Bericht noch einmal: seine alten Zeilen ersetzen, andere Berichte bleiben unberührt.
  const schluessel = z => z.pruefbericht_nr ? `nr:${z.pruefbericht_nr}` : `datei:${z.datei}`;
  const meiner = schluessel({ pruefbericht_nr: r.pruefbericht_nr, datei: r.datei });
  const liste = neu.get(projekt).filter(z => schluessel(z) !== meiner);
  const ap = projekte.get(projekt) ?? [];
  const jetzt = new Date().toISOString();
  for (const m of r.messungen) {
    const zurProbe = ap.filter(a => norm(a.probe_id) === norm(m.probe));
    const auftrag = zurProbe.find(a => passtParameter(a.parameter_code, m.parameter));
    liste.push({
      projekt_id: projekt, pruefbericht_nr: r.pruefbericht_nr, labor: r.labor, labor_auftragsnummer: r.labor_auftragsnummer,
      laborauftrag_id: auftrag?.laborauftrag_id ?? '', probe_id: zurProbe[0]?.probe_id ?? '', probe: m.probe,
      labornummer: m.labornummer, parameter: m.parameter, parameter_code: auftrag?.parameter_code ?? '',
      wert_roh: m.wert_roh, einheit: m.einheit, wert_art: m.wert_art, wert_zahl: m.wert_zahl, seite: m.seite,
      im_laborauftrag: auftrag ? 'ja' : 'nein', quelle: (r.projekt_ordner ?? ordnerVon.get(r.datei)) ? 'ordner' : 'mail',
      datei: r.datei, eingang: r.eingang, eingetragen_am: jetzt, ki: r.ki,
    });
  }
  neu.set(projekt, liste);
}

const speichern = [...neu.entries()].map(([p, liste]) => ({
  json: { art: 'projekt', projektnummer: p, ordner_id: ablage.get(p), datei_name: dateiname(p), zeilen: liste.length, csv: csv(liste) },
}));
return [...speichern, ...probleme];
