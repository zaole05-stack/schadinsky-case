// Tests für werte.js (Knoten „Werte prüfen“): Fälle S1–S5 und Fehlalarme aus der Analyse vom 10.12.
const fs = require('fs'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, 'werte.js'), 'utf8');
const f = new Function('$input', '$', code);
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

function lauf(text, messungen, extra = {}) {
  const meta = { json: { dateiname: 'a.pdf', text, ...extra }, binary: {} };
  const $ = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta };
  return f({ all: () => [{ json: { output: { labor_auftragsnummer: 'L1', messungen } } }] }, $)[0].json;
}
const M = (probe, parameter, wert_roh, einheit = 'mg/kg') => ({ probe, parameter, wert_roh, einheit });

// Grundfall
let r = lauf('P-031 PCB < 0,5 mg/kg\nP-032 PCB 1,2 mg/kg', [M('P-031', 'PCB', '< 0,5'), M('P-032', 'PCB', '1,2')]);
ok(r.status === 'gelesen', 'Grundfall gelesen');
ok(r.messungen[0].wert_art === 'kleiner_bg' && r.messungen[0].wert_zahl === 0.5 && r.messungen[0].bg === 0.5, '< 0,5 -> kleiner_bg, bg 0,5');

// S1: „nachgewiesen“ in „nicht nachgewiesen“
r = lauf('P-040 Asbest nicht nachgewiesen', [M('P-040', 'Asbest', 'nachgewiesen', '')]);
ok(r.status === 'problem', 'S1 nachgewiesen passt nicht in „nicht nachgewiesen“');
r = lauf('P-040 Asbest nicht nachgewiesen', [M('P-040', 'Asbest', 'nicht nachgewiesen', '')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'negativ', 'S1 „nicht nachgewiesen“ -> negativ');

// S2: vertauschte Probe
r = lauf('P-031 PCB 4,2 mg/kg\nP-032 PCB 0,8 mg/kg', [M('P-031', 'PCB', '0,8'), M('P-032', 'PCB', '4,2')]);
ok(r.status === 'problem' && r.probleme.length === 2, 'S2 vertauschte Werte fallen auf');
// Block-Layout: Probe als Kopfzeile, Werte darunter
r = lauf('Probe P-031\nPCB 4,2 mg/kg\nBlei 12 mg/kg\nProbe P-032\nPCB 0,8 mg/kg', [M('P-031', 'PCB', '4,2'), M('P-032', 'PCB', '0,8')]);
ok(r.status === 'gelesen', 'S2 Block-Layout richtig');
r = lauf('Probe P-031\nPCB 4,2 mg/kg\nProbe P-032\nPCB 0,8 mg/kg', [M('P-031', 'PCB', '0,8'), M('P-032', 'PCB', '4,2')]);
ok(r.status === 'problem', 'S2 Block-Layout vertauscht fällt auf');

// S3: Teilstrings
r = lauf('P-031 PCB 13,1 mg/kg', [M('P-031', 'PCB', '3,1')]);
ok(r.status === 'problem', 'S3 3,1 passt nicht in 13,1');
r = lauf('Probenahme 28.11.2026\nP-031 PCB 13,1 mg/kg', [M('P-031', 'PCB', '28')]);
ok(r.status === 'problem', 'S3 28 passt nicht in 28.11.');
r = lauf('P-30 PCB 2,5 mg/kg', [M('P-3', 'PCB', '2,5')]);
ok(r.status === 'problem', 'S3 P-3 passt nicht in P-30');

// S4: Zahlformat
r = lauf('P-031 MKW 3.100 mg/kg\nP-032 PCB 1,2 mg/kg', [M('P-031', 'MKW', '3.100')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 3100, 'S4 3.100 bei deutschem Dokument = 3100');
r = lauf('P-031 MKW 3.100 mg/kg', [M('P-031', 'MKW', '3.100')]);
ok(r.status === 'problem' && r.messungen[0].wert_art === 'unklar', 'S4 3.100 ohne Hinweis auf Zahlformat -> unklar');
r = lauf('P-031 PCB 3.1 mg/kg\nP-032 PCB 0.25 mg/kg', [M('P-031', 'PCB', '3.1')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 3.1, 'S4 englisches Dokument 3.1 = 3,1');

// S5: Einheit
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2', 'µg/kg')]);
ok(r.status === 'problem' && r.probleme.some(p => p.includes('Einheit')), 'S5 falsche Einheit fällt auf');
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2', '')]);
ok(r.status === 'problem', 'S5 Zahl ohne Einheit fällt auf');

// Fehlalarme
r = lauf('P-040 Asbest nachgewiesen (Chrysotil)', [M('P-040', 'Asbest', 'nachgewiesen (Chrysotil)', '')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'positiv' && r.messungen[0].faserart === 'chrysotil', 'nachgewiesen (Chrysotil) -> positiv, Faserart');
r = lauf('P-031 PCB <0,5 mg/kg', [M('P-031', 'PCB', '< 0,5')]);
ok(r.status === 'gelesen', 'Leerzeichen „< 0,5“ gegen „<0,5“');
r = lauf('P-031 PCB > 100 mg/kg', [M('P-031', 'PCB', '>100')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'groesser', '>100 -> groesser');
r = lauf('P-031 PAK n. b.', [M('P-031', 'PAK', 'n. b.', '')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'nicht_bestimmt', 'n. b. -> nicht_bestimmt');
r = lauf('P-031 Blei < BG mg/kg', [M('P-031', 'Blei', '< BG')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'kleiner_bg', '< BG -> kleiner_bg');
r = lauf('P-040 Asbest 1-5 Ma.-% Chrysotil', [M('P-040', 'Asbest', '1-5 Ma.-%', '')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'gehaltsklasse', 'Gehaltsklasse 1-5 Ma.-%');
r = lauf('P-031 KMF KI 35 Index', [M('P-031', 'KMF', '35', 'Index')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 35, 'KMF-Index als Zahl');

// Zusatzfelder
r = lauf('P-031 PCB < 0,5 mg/kg TS BG 0,5', [{ ...M('P-031', 'PCB', '< 0,5', 'mg/kg TS'), medium: 'Feststoff', bezug: 'TS', bestimmungsgrenze: '0,5' }]);
ok(r.status === 'gelesen' && r.messungen[0].medium === 'Feststoff' && r.messungen[0].bezug === 'TS' && r.messungen[0].bg === 0.5, 'Medium, Bezug, BG übernommen');
r = lauf('Keine Werte', []);
ok(r.status === 'problem' && r.probleme[0] === 'Keine Messwerte erkannt', 'leer -> Problem');

console.log(`FEHLER: ${fehler}`);
