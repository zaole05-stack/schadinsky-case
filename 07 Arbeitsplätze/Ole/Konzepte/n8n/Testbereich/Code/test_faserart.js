// Test Faserart-Lücke (Lauf 64, 15.12., Testfall 2026-0047): node test_faserart.js
// Das Labor nennt die Faserart in einer eigenen Spalte. Die KI hat daraus eine eigene Messung „Faserart“ gemacht.
// Folge war: eigene Zeile „nicht beauftragt“, Befund „unklar“. Soll laut Flos Muster: eine Zeile je Probe,
// asbest_befund nachgewiesen, faserart Chrysotil, vollstaendig. Das Ausgabeformat (27 Spalten) bleibt gleich.
const fs = require('fs'), path = require('path');
const lies = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const werte = new Function('$input', '$', lies('werte.js'));
const zuordnen = new Function('$', lies('zuordnen.js'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

// Textebene des PDFs aus Lauf 64 (Knoten „Text vereinheitlichen“), wörtlich
const TEXT = 'Prüflabor A (Simulation)\nPrüfbericht Nr. PB-LA-47-A\nAuftraggeber: Schadinsky GmbH, Berlin\nIhr Zeichen / Projekt: 2026-0047\nUnsere Auftragsnummer: EXT-LA-47-A\nProbeneingang: 21.11.2026\nDatum des Prüfberichts: 09.12.2026\nUntersuchung: Asbest in Feststoffproben, Verfahren REM/EDX. Ergebnisse auf Seite 2.\nERFUNDENE TESTUNTERLAGE - Case Schadinsky, Gruppe 1B. Keine echten Personen, Firmen oder Messwerte.\nSeite 1 von 2\n\nPrüfbericht Nr. PB-LA-47-A - Ergebnisse\nMatrix aller Proben: Feststoff\nProbe Labor-Nr. Parameter Ergebnis Einheit BG Bezug Faserart Verfahren\nP-071 L26471 Asbest nicht nachgewiesen REM/EDX\nP-072 L26472 Asbest 250 mg/kg 100 mg/kg OS Chrysotil REM/EDX\nP-073 L26473 Asbest nicht nachgewiesen REM/EDX\nP-074 L26474 Asbest 600 mg/kg 100 mg/kg OS Chrysotil REM/EDX\nDie Ergebnisse beziehen sich nur auf die untersuchten Proben.\nERFUNDENE TESTUNTERLAGE - Case Schadinsky, Gruppe 1B. Keine echten Personen, Firmen oder Messwerte.\nSeite 2 von 2';
const neg = (probe, nr) => ({ probe, parameter: 'Asbest', wert_roh: 'nicht nachgewiesen', einheit: '', labornummer: nr, seite: 2, material: '', medium: 'Feststoff', bezug: '', bestimmungsgrenze: '', befund: 'nicht_nachgewiesen', verfahren: 'REM/EDX' });
const zahl = (probe, nr, w, o = {}) => ({ probe, parameter: 'Asbest', wert_roh: w, einheit: 'mg/kg', labornummer: nr, seite: 2, material: '', medium: 'Feststoff', bezug: 'OS', bestimmungsgrenze: '100 mg/kg', befund: '', verfahren: 'REM/EDX', ...o });
const faser = (probe, nr, w = 'Chrysotil') => ({ probe, parameter: 'Faserart', wert_roh: w, einheit: '', labornummer: nr, seite: 2, material: '', medium: 'Feststoff', bezug: '', bestimmungsgrenze: '', befund: '', verfahren: 'REM/EDX' });
// KI-Antwort aus Lauf 64 (Knoten „Claude-Antwort lesen“), wörtlich
const LAUF64 = [neg('P-071', 'L26471'), zahl('P-072', 'L26472', '250'), faser('P-072', 'L26472'), neg('P-073', 'L26473'),
  zahl('P-074', 'L26474', '600'), faser('P-074', 'L26474')];
const KOPF = { labor: 'Prüflabor A (Simulation)', pruefbericht_nr: 'PB-LA-47-A', labor_auftragsnummer: 'EXT-LA-47-A',
  projekt_referenz: '2026-0047', pruefbericht_datum: '09.12.2026', ersetzt_bericht: '' };

function lesen(messungen, text = TEXT) {
  const meta = { json: { dateiname: 'SIM_LA-47-A.pdf', dateityp: 'pdf', text, eingang: '2026-12-15T19:55:51Z', projekt_ordner: '2026-0047' }, binary: {} };
  const $ = n => (n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta });
  return werte({ all: () => [{ json: { output: { ...KOPF, messungen } } }] }, $)[0];
}
const bauav = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,labor_auftragsnummer,untersuchung_id,probe_id,parameter_code,labor_id,labor,beauftragt_am
simuliert,2026-0047,UA-207,LA-47-A,EXT-LA-47-A,U-47-1,SIM-P-071,asbest,LAB-A,Prüflabor A (Simulation),2026-11-19
simuliert,2026-0047,UA-207,LA-47-A,EXT-LA-47-A,U-47-2,SIM-P-072,asbest,LAB-A,Prüflabor A (Simulation),2026-11-19
simuliert,2026-0047,UA-207,LA-47-A,EXT-LA-47-A,U-47-3,SIM-P-073,asbest,LAB-A,Prüflabor A (Simulation),2026-11-19
simuliert,2026-0047,UA-207,LA-47-A,EXT-LA-47-A,U-47-4,SIM-P-074,asbest,LAB-A,Prüflabor A (Simulation),2026-11-19`;
const [k, ...z] = bauav.split('\n');
const auftraege = z.map(l => Object.fromEntries(k.split(',').map((n, i) => [n, l.split(',')[i]])));
function eintragen(item) {
  const q = { 'Dateien wählen': [], 'CSV lesen': auftraege.map(json => ({ json })), 'Werte prüfen': [item],
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: '2026-0047', id: 'ORD-47' } }] };
  return zuordnen(n => ({ all: () => q[n], itemMatching: () => null }));
}
const csvZeilen = t => {
  const zeilen = t.trim().split('\n'), kopf = zeilen[0].split(',');
  return zeilen.slice(1).map(l => Object.fromEntries(kopf.map((n, i) => [n, l.split(',')[i]])));
};
const p = (r, probe) => r.json.messungen.filter(m => m.probe === probe);

// FA1 Lauf 64 nachgestellt: die Zeile „Faserart“ geht in die Asbest-Messung derselben Probe auf
let r = lesen(LAUF64);
ok(r.json.messungen.length === 4 && !r.json.messungen.some(m => /faser/i.test(m.parameter)),
  'FA1 keine eigene Messung „Faserart“ mehr: ' + r.json.messungen.map(m => m.probe + '/' + m.parameter).join(' '));
ok(p(r, 'P-072')[0]?.faserart === 'Chrysotil' && p(r, 'P-074')[0]?.faserart === 'Chrysotil', 'FA1 Faserart steht an der Asbest-Messung');
ok(r.json.messungen.every(m => !m.probleme.length) && r.json.status === 'gelesen',
  'FA1 keine Probleme: ' + r.json.messungen.flatMap(m => m.probleme).join(' | '));
ok(p(r, 'P-072')[0]?.wert_roh === '250', 'FA1 wert_roh bleibt 250 (wie Flos Muster)');

// FA2 Neuer Weg: die KI liefert die Faserart im Feld „faserart“ der Asbest-Messung
r = lesen([neg('P-071', 'L26471'), zahl('P-072', 'L26472', '250', { faserart: 'Chrysotil', befund: 'nachgewiesen' })]);
ok(p(r, 'P-072')[0]?.faserart === 'Chrysotil' && !p(r, 'P-072')[0].probleme.length, 'FA2 Feld faserart der KI wird übernommen');

// FA3 Sicherheit: Faserart, die nicht bei dieser Probe im Dokument steht, wird nicht still übernommen
r = lesen([zahl('P-072', 'L26472', '250', { faserart: 'Amosit' })]);
ok(p(r, 'P-072')[0]?.faserart !== 'Amosit' && p(r, 'P-072')[0]?.probleme.some(x => /Amosit/.test(x)), 'FA3 erfundene Faserart (Feld) -> Problem: ' + p(r, 'P-072')[0]?.probleme);
r = lesen([zahl('P-072', 'L26472', '250'), faser('P-072', 'L26472', 'Amosit')]);
ok(p(r, 'P-072').some(m => m.probleme.some(x => /Amosit/.test(x))) && !p(r, 'P-072').some(m => m.faserart === 'Amosit' && !m.probleme.length),
  'FA3 erfundene Faserart (eigene Zeile) -> Problem, nicht still übernommen');
// Faserart der Nachbarprobe (P-074 hat Chrysotil, P-073 nicht)
// Alle Proben wie im Bericht. Fehlt eine Probe ganz, reicht der Block der vorigen weiter (alte Grenze der Blockprüfung).
r = lesen([neg('P-071', 'L26471'), zahl('P-072', 'L26472', '250'), neg('P-073', 'L26473'), faser('P-073', 'L26473'), zahl('P-074', 'L26474', '600')]);
ok(p(r, 'P-073').some(m => m.probleme.length), 'FA3 Faserart bei einer Probe ohne Faserart im Dokument -> Problem');

// FA4 Ohne Asbest-Messung zur Probe bleibt die Faserart-Zeile wie bisher (kein stilles Verschwinden)
r = lesen([faser('P-072', 'L26472')]);
ok(r.json.messungen.length === 1, 'FA4 Faserart ohne Asbest-Messung bleibt eine Zeile');

// FA5 Ganzer Weg bis zur Datei: Lauf 64 mit befund „nachgewiesen“ der KI (neue Prompt-Regel) ergibt Flos Zeile
const lauf = LAUF64.map(m => (m.parameter === 'Asbest' && m.wert_roh !== 'nicht nachgewiesen' ? { ...m, befund: 'nachgewiesen' } : m));
let out = eintragen(lesen(lauf));
const proj = out.find(o => o.json.art === 'projekt')?.json;
const zeilen = csvZeilen(proj?.csv ?? '');
ok(zeilen.length === 4, 'FA5 vier Zeilen in der Datei (eine je Probe): ' + zeilen.length);
const z72 = zeilen.find(x => x.probe === 'P-072') ?? {};
ok(z72.parameter_code === 'asbest' && z72.asbest_befund === 'nachgewiesen' && z72.faserart === 'Chrysotil' && z72.status === 'vollstaendig'
  && z72.wert_art === 'quantitativ' && z72.wert_zahl === '250' && z72.einheit === 'mg/kg' && z72.bezug === 'OS' && z72.klaerung_grund === '',
  'FA5 P-072 wie Flos Muster: ' + JSON.stringify(z72));
ok(!out.some(o => o.json.status === 'hinweis' || o.json.art === 'problem'), 'FA5 keine Hinweis-Mail mehr');
ok(proj?.csv.split('\n')[0].split(',').length === 27, 'FA5 Format unverändert: 27 Spalten');

// FA6 Ohne Zustimmung der KI (befund leer, wie Lauf 64) bleibt Asbest als Zahl eine Klärung (GF 1B 3.1a)
out = eintragen(lesen(LAUF64));
const k72 = csvZeilen(out.find(o => o.json.art === 'projekt').json.csv).filter(x => x.probe === 'P-072');
ok(k72.length === 1 && k72[0].status === 'klaerung' && k72[0].faserart === 'Chrysotil', 'FA6 ohne KI-Befund: eine Zeile, Klärung, Faserart steht: ' + JSON.stringify(k72));

console.log(`FEHLER: ${fehler}`);
process.exitCode = fehler ? 1 : 0;
