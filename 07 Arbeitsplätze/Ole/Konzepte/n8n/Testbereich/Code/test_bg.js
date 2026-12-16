// Test Spalte bg im Flo-Format (15.12., Vorgabe Ole: Ausgabe muss zu Flos Gesamtworkflow passen): node test_bg.js
// Flos Muster 2026-0047: P-072 hat bg „100 mg/kg OS“ (Bestimmungsgrenze mit Einheit und Bezug), nicht „100“.
// Flos Flow liest bg nur als Text (Statusseite „Bestimmungsgrenze“, „Daten für Carlo“ -> bestimmungsgrenze), er rechnet nicht damit.
// Intern bleibt m.bg eine Zahl (Datenvertrag), die Datei bekommt den Text m.bg_text.
const fs = require('fs'), path = require('path');
const lies = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const werte = new Function('$input', '$', lies('werte.js'));
const zuordnen = new Function('$', lies('zuordnen.js'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

function lesen(text, messungen, projekt = '2026-0047', datei = 'SIM.pdf') {
  const meta = { json: { dateiname: datei, dateityp: 'pdf', text: 'Prüfbericht Nr. PB-1\nAuftragsnummer: EXT-1\n' + text, eingang: '2026-12-15T19:55:51Z', projekt_ordner: projekt }, binary: {} };
  const $ = n => (n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta });
  return werte({ all: () => [{ json: { output: { labor: 'Prüflabor A (Simulation)', pruefbericht_nr: 'PB-1', labor_auftragsnummer: 'EXT-1', messungen } } }] }, $)[0];
}
const M = (probe, parameter, wert_roh, o = {}) => ({ probe, parameter, wert_roh, einheit: 'mg/kg', labornummer: 'L1', seite: 1, material: '', medium: 'Feststoff', bezug: '', bestimmungsgrenze: '', befund: '', verfahren: '', ...o });
const m0 = r => r.json.messungen[0];

// B1 Flos Muster 0047: BG „100 mg/kg“, Bezug OS in eigener Spalte -> „100 mg/kg OS“
const T47 = 'Probe Labor-Nr. Parameter Ergebnis Einheit BG Bezug Faserart Verfahren\nP-072 L26472 Asbest 250 mg/kg 100 mg/kg OS Chrysotil REM/EDX';
let r = lesen(T47, [M('P-072', 'Asbest', '250', { bezug: 'OS', bestimmungsgrenze: '100 mg/kg', befund: 'nachgewiesen' })]);
ok(m0(r).bg_text === '100 mg/kg OS', 'B1 bg_text „100 mg/kg OS“: ' + m0(r).bg_text);
ok(m0(r).bg === 100, 'B1 bg intern weiter Zahl 100: ' + m0(r).bg);

// B2 BG nur als Zahl, Einheit mit Bezug -> Einheit und Bezug einmal angehängt
r = lesen('P-031 PCB 1,2 mg/kg TS BG 0,5', [M('P-031', 'PCB', '1,2', { einheit: 'mg/kg TS', bezug: 'TS', bestimmungsgrenze: '0,5' })]);
ok(m0(r).bg_text === '0,5 mg/kg TS', 'B2 „0,5“ + „mg/kg TS“ -> „0,5 mg/kg TS“ (TS nicht doppelt): ' + m0(r).bg_text);

// B3 Wert unter BG ohne eigene BG-Angabe -> BG aus dem Wert, wie im Dokument geschrieben
r = lesen('P-031 PCB < 0,5 mg/kg TS', [M('P-031', 'PCB', '< 0,5', { bezug: 'TS' })]);
ok(m0(r).bg_text === '0,5 mg/kg TS', 'B3 „< 0,5“ -> „0,5 mg/kg TS“: ' + m0(r).bg_text);

// B4 Keine BG -> leer
r = lesen('P-071 Asbest nicht nachgewiesen', [M('P-071', 'Asbest', 'nicht nachgewiesen', { einheit: '' })]);
ok(!m0(r).bg_text, 'B4 keine BG -> leer: ' + m0(r).bg_text);

// B5 BG, die nicht im Dokument steht, kommt nicht in die Datei
r = lesen('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2', { bestimmungsgrenze: '0,7 mg/kg' })]);
ok(!m0(r).bg_text, 'B5 erfundene BG -> leer: ' + m0(r).bg_text);

// B6 BG schon mit Einheit und Bezug -> unverändert
r = lesen('P-031 PCB 1,2 mg/kg BG 0,5 mg/kg TS', [M('P-031', 'PCB', '1,2', { bezug: 'TS', bestimmungsgrenze: '0,5 mg/kg TS' })]);
ok(m0(r).bg_text === '0,5 mg/kg TS', 'B6 „0,5 mg/kg TS“ bleibt: ' + m0(r).bg_text);

// B7 Ganzer Weg bis zur Datei (0047): Spalte bg wie Flos Muster, 27 Spalten
const bauav = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,labor_auftragsnummer,untersuchung_id,probe_id,parameter_code,labor_id,labor,beauftragt_am
simuliert,2026-0047,UA-207,LA-47-A,EXT-1,U-47-2,SIM-P-072,asbest,LAB-A,Prüflabor A (Simulation),2026-11-19
simuliert,2026-0047,UA-207,LA-47-A,EXT-1,U-47-3,SIM-P-031,pcb,LAB-A,Prüflabor A (Simulation),2026-11-19`;
const [k, ...z] = bauav.split('\n');
const auftraege = z.map(l => Object.fromEntries(k.split(',').map((n, i) => [n, l.split(',')[i]])));
function eintragen(item) {
  const q = { 'Dateien wählen': [], 'CSV lesen': auftraege.map(json => ({ json })), 'Werte prüfen': [item],
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: '2026-0047', id: 'ORD-47' } }] };
  return zuordnen(n => ({ all: () => q[n], itemMatching: () => null }));
}
let out = eintragen(lesen(T47, [M('P-072', 'Asbest', '250', { bezug: 'OS', bestimmungsgrenze: '100 mg/kg', befund: 'nachgewiesen' })]));
let csv = out.find(o => o.json.art === 'projekt')?.json.csv ?? '';
let [kopf, zeile] = csv.trim().split('\n');
const felder = l => (l.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g) ?? []).filter((x, i, a) => x !== '' || i < a.length - 1).map(x => x.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const spalte = (kopfzeile, zeile, name) => felder(zeile)[kopfzeile.split(',').indexOf(name)];
ok(spalte(kopf, zeile, 'bg') === '100 mg/kg OS', 'B7 Datei: bg „100 mg/kg OS“: ' + zeile);
ok(kopf.split(',').length === 27 && felder(zeile).length === 27, 'B7 Datei: 27 Spalten');

// B8 Komma in der BG wird in der Datei korrekt gequotet (Flos CSV-Leser trennt sonst falsch)
out = eintragen(lesen('P-031 PCB 1,2 mg/kg TS BG 0,5', [M('P-031', 'PCB', '1,2', { einheit: 'mg/kg TS', bezug: 'TS', bestimmungsgrenze: '0,5' })]));
csv = out.find(o => o.json.art === 'projekt')?.json.csv ?? '';
ok(csv.includes(',"0,5 mg/kg TS",'), 'B8 Datei: bg „"0,5 mg/kg TS"“ in Anführungszeichen: ' + csv.trim().split('\n')[1]);

console.log(`FEHLER: ${fehler}`);
process.exitCode = fehler ? 1 : 0;
