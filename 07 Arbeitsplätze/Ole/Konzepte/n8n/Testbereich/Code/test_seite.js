// Test Spalte seite im Flo-Format (16.12., Entscheidung Ole): node test_seite.js
// Flos „Asbestformat prüfen“ verlangt seite als Zahl ≥ 1. CSV- und Excel-Berichte haben keine Seiten.
// Vorgabe Ole: bei CSV und Excel in der Datei seite 1 schreiben. PDF bleibt, wie die KI liest. csv_voll bleibt unverändert.
// Fall aus GESAMT-Lauf 86: P-075/P-076 (SIM_LA-47-C.csv) gesperrt mit „seite fehlt, Ungültige Fundstelle“.
const fs = require('fs'), path = require('path');
const zuordnen = new Function('$', fs.readFileSync(path.join(__dirname, 'zuordnen.js'), 'utf8'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

const bauav = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,labor_auftragsnummer,untersuchung_id,probe_id,parameter_code,labor_id,labor,beauftragt_am
simuliert,2026-0047,UA-207,LA-47-C,EXT-LA-47-C,U-47-5,SIM-P-075,asbest,LAB-C,Prüflabor C (Simulation),2026-11-19`;
const [k, ...z] = bauav.split('\n');
const auftraege = z.map(l => Object.fromEntries(k.split(',').map((n, i) => [n, l.split(',')[i]])));

// Ausgabe von „Werte prüfen“ wie in Lauf 82 (CSV-Bericht, seite null)
const bericht = (datei, seite) => ({ json: { status: 'gelesen', probleme: [], hinweise: [], ki: 'claude',
  labor_auftragsnummer: 'EXT-LA-47-C', projekt_referenz: null, pruefbericht_nr: 'PB-LA-47-C', pruefbericht_datum: '2026-12-10',
  ersetzt_bericht: null, labor: 'Prüflabor C (Simulation)', datei, datei_id: 'X', projekt_ordner: '2026-0047',
  absender: 'test@example.org', eingang: '2026-12-16T14:03:31Z',
  messungen: [{ probe: 'P-075', parameter: 'Asbest', wert_roh: 'nicht nachgewiesen', wert_art: 'negativ', wert_zahl: null,
    einheit: '–', labornummer: 'C-47-0501', seite, medium_labor: 'feststoff', material: null, bezug: null, bg: null, bg_text: null,
    faserart: null, gehaltsklasse: null, asbest_befund: 'nicht_nachgewiesen', verfahren_labor: 'PLM',
    befund_ki: 'nicht_nachgewiesen', unklar_grund: null, probleme: [] }] }, binary: {} });

function eintragen(item) {
  const q = { 'Dateien wählen': [], 'CSV lesen': auftraege.map(json => ({ json })), 'Werte prüfen': [item],
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: '2026-0047', id: 'ORD-47' } }] };
  return zuordnen(n => ({ all: () => q[n], itemMatching: () => null }))
    .find(o => o.json.art === 'projekt')?.json ?? {};
}
const spalte = (csv, name) => {
  const [kopf, zeile] = csv.trim().split('\n');
  return zeile.split(',')[kopf.split(',').indexOf(name)];
};

for (const datei of ['SIM_LA-47-C.csv', 'Bericht.xlsx', 'Bericht.XLS']) {
  const out = eintragen(bericht(datei, null));
  ok(spalte(out.csv, 'seite') === '1', `S1 ${datei} ohne Seite -> Datei seite 1: ${spalte(out.csv, 'seite')}`);
  ok(spalte(out.csv_voll, 'seite') === '', `S2 ${datei} csv_voll bleibt leer: „${spalte(out.csv_voll, 'seite')}“`);
}

let out = eintragen(bericht('SIM_LA-47-A.pdf', null));
ok(spalte(out.csv, 'seite') === '', 'S3 PDF ohne Seite bleibt leer (wird nicht erfunden): „' + spalte(out.csv, 'seite') + '“');

out = eintragen(bericht('SIM_LA-47-A.pdf', 2));
ok(spalte(out.csv, 'seite') === '2', 'S4 PDF Seite 2 bleibt 2: ' + spalte(out.csv, 'seite'));

out = eintragen(bericht('Bericht.csv', 3));
ok(spalte(out.csv, 'seite') === '3', 'S5 CSV mit gelesener Seite 3 bleibt 3: ' + spalte(out.csv, 'seite'));

console.log(`FEHLER: ${fehler}`);
process.exitCode = fehler ? 1 : 0;
