// Tests für werte.js mit der echten Textebene der Test-PDFs (fixtures/*.txt, mit pypdf ausgelesen).
// Richtige KI-Ergebnisse dürfen keinen Fehlalarm geben, falsche müssen auffallen.
const fs = require('fs'), path = require('path');
const f = new Function('$input', '$', fs.readFileSync(path.join(__dirname, 'werte.js'), 'utf8'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };
const text = n => fs.readFileSync(path.join(__dirname, '..', 'fixtures', n + '.txt'), 'utf8');
// kopf: Kopffelder, wie die KI sie aus dem Bericht liest (Standard: die echten Werte aus KOPF unten).
function lauf(datei, messungen, kopf = KOPF[datei] ?? {}) {
  const meta = { json: { dateiname: datei, text: text(datei) }, binary: {} };
  const $ = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta };
  return alt(f({ all: () => [{ json: { output: { ...kopf, messungen } } }] }, $)[0].json);
}
// Seit 14.12. sperren Probleme einer Zeile nicht mehr den Bericht (Tests dazu: test_umbau.js).
// Diese Tests prüfen weiter, OB ein Fehler auffällt: Zeilenprobleme und unklare Werte zählen hier wie früher als Problem.
function alt(r) {
  const zeilen = (r.messungen ?? []).flatMap(m => [...(m.probleme ?? []),
    ...(m.wert_art === 'unklar' ? [`Wert ${m.wert_roh} zu ${m.probe}/${m.parameter} nicht eindeutig lesbar${m.unklar_grund && m.unklar_grund !== 'Wert nicht deutbar' ? ` (${m.unklar_grund})` : ''}`] : [])]);
  const probleme = [...r.probleme.filter(p => !/^Mehrzahl der Werte/.test(p)), ...zeilen];
  return { ...r, probleme, status: probleme.length ? 'problem' : 'gelesen' };
}
// Echte Kopfwerte aus den Textebenen (R4-02): diese dürfen keinen Fehlalarm geben.
var KOPF = {
  'Testlaborbericht_F00': { pruefbericht_nr: 'LB-0417', projekt_referenz: '2026-0417' },
  'Prüfbericht_Variante_A_NordAnalytik': { pruefbericht_nr: 'PB-2026-8841', projekt_referenz: 'PRJ-2026-119' },
  'Prüfbericht_Variante_B_GeoLab': { pruefbericht_nr: 'UL-26/0914', labor_auftragsnummer: 'A-2026-0914' },
  'Prüfbericht_Variante_C_Mehrseitig': { pruefbericht_nr: 'LAB-7730-2026', projekt_referenz: '2026-7730' },
  'Prüfbericht_Variante_D_Querformat': { pruefbericht_nr: 'Q-2026/4412', labor_auftragsnummer: 'RR-26-4412' },
  'Prüfbericht_Variante_E_Sektioniert': { pruefbericht_nr: 'BGA-2026-309', projekt_referenz: '2026-309' },
};
const M = (probe, parameter, wert_roh, einheit) => ({ probe, parameter, wert_roh, einheit });
const pruefe = (name, datei, ms, soll) => {
  const r = lauf(datei, ms);
  ok(r.status === soll, `${name}: ${r.status}${r.probleme.length ? ' – ' + r.probleme.join(' | ') : ''}`);
  return r;
};

// F00
const F00 = [
  M('P-030', 'Asbest', 'nicht nachgewiesen', '-'), M('P-031', 'Asbest', 'nachgewiesen', '-'),
  M('P-032', 'Asbest', 'nicht nachgewiesen', '-'), M('P-033', 'PAK (EPA 16)', '12,4', 'mg/kg'),
  M('P-033', 'PCB (Summe 6)', '< 0,5', 'mg/kg'), M('P-034', 'PCB (Summe 6)', '86', 'mg/kg'),
  M('P-034', 'PAK (EPA 16)', '3,1', 'mg/kg'), M('P-035', 'Asbest', 'nicht nachgewiesen', '-'),
  M('P-035', 'PAK (EPA 16)', 'n. n.', 'mg/kg'),
];
pruefe('F00 richtig', 'Testlaborbericht_F00', F00, 'gelesen');
pruefe('F00 PAK/PCB bei P-033 vertauscht', 'Testlaborbericht_F00',
  F00.map(m => m.probe === 'P-033' ? { ...m, wert_roh: m.wert_roh === '12,4' ? '< 0,5' : '12,4' } : m), 'problem');
pruefe('F00 P-030 nachgewiesen statt nicht', 'Testlaborbericht_F00',
  F00.map(m => m.probe === 'P-030' ? { ...m, wert_roh: 'nachgewiesen' } : m), 'problem');

// A
const A = [
  M('PR-01', 'PAK (Summe 16 EPA)', '4.820', 'mg/kg TS'), M('PR-01', 'Asbest (REM/EDX)', 'positiv (Chrysotil)', ''),
  M('PR-02', 'PCB (Summe 6 Kong.)', '890', 'mg/kg TS'), M('PR-03', 'KMF (Kanzerogenitätsindex)', '22', 'KI'),
  M('PR-04', 'MKW (C10–C40)', '640', 'mg/kg TS'), M('PR-04', 'PAK (Summe 16 EPA)', '< 0,2', 'mg/kg TS'),
  M('PR-05', 'Asbest (REM/EDX)', 'nicht nachgewiesen', ''), M('PR-06', 'Blei (Pb)', '12.400', 'mg/kg TS'),
  M('PR-06', 'Chrom gesamt (Cr)', '1.950', 'mg/kg TS'), M('PR-07', 'Quecksilber (Hg)', 'n. a.', ''),
];
// PR-07 „n. a.“ (laut Fußnote nicht auswertbar) ist mehrdeutig und soll zum Menschen: genau diese eine Meldung.
const rA = pruefe('A richtig, nur PR-07 „n. a.“ geht zum Menschen', 'Prüfbericht_Variante_A_NordAnalytik', A, 'problem');
ok(rA.probleme.length === 1 && /PR-07/.test(rA.probleme[0]), 'A: einzige Meldung ist PR-07 n. a.');
ok(lauf('Prüfbericht_Variante_A_NordAnalytik', A.filter(m => m.probe !== 'PR-07')).probleme.some(x => /PR-07 steht im Dokument/.test(x)), 'A: ausgelassene PR-07 fällt auf');
ok(rA.messungen[7].wert_zahl === 12400 && rA.messungen[1].faserart === 'Chrysotil', 'A 12.400 = 12400, Chrysotil erkannt');
// Datenvertrag Team-PoC (D und H): Asbest-Befund, Verfahren und Bezug aus dem Testbericht A
ok(rA.messungen[1].asbest_befund === 'nachgewiesen' && rA.messungen[6].asbest_befund === 'nicht_nachgewiesen', 'A DV: PR-01 nachgewiesen, PR-05 nicht_nachgewiesen');
ok(rA.messungen[1].verfahren_labor === 'REM/EDX' && rA.messungen[0].verfahren_labor === null, 'A DV: Verfahren REM/EDX bei Asbest, leer bei PAK');
ok(rA.messungen[0].bezug === 'TS' && rA.messungen[1].bezug === null, 'A DV: Bezug TS aus „mg/kg TS“, bei Asbest leer');
pruefe('A Blei/Chrom vertauscht', 'Prüfbericht_Variante_A_NordAnalytik',
  A.map(m => m.probe === 'PR-06' ? { ...m, wert_roh: m.wert_roh === '12.400' ? '1.950' : '12.400' } : m), 'problem');

// B
const B = [
  M('MP-10', 'Asbest', 'positiv – Aktinolit', ''), M('MP-10', 'PAK (EPA 16)', '1.420', 'mg/kg TM'),
  M('MP-10', 'Benzo(a)pyren', '118', 'mg/kg TM'), M('MP-11', 'PCB (Summe 6)', '3.410', 'mg/kg TM'),
  M('MP-12', 'Asbest', 'positiv – Amosit', ''), M('MP-12', 'KMF (KI-Index)', '19', '–'),
  M('MP-13', 'MKW (C10–C40)', '7.650', 'mg/kg TM'), M('MP-13', 'PAK (EPA 16)', '12,4', 'mg/kg TM'),
  M('MP-14', 'Asbest', 'n. n.', ''), M('MP-15', 'Pentachlorphenol (PCP)', '< 0,5', 'mg/kg TM'),
  M('MP-15', 'Lindan (γ-HCH)', '2,8', 'mg/kg TM'),
];
pruefe('B richtig (Folgezeilen ohne Probe)', 'Prüfbericht_Variante_B_GeoLab', B, 'gelesen');
pruefe('B Wert der Folgezeile falscher Probe zugeordnet', 'Prüfbericht_Variante_B_GeoLab',
  [...B.filter(m => !(m.probe === 'MP-13' && m.wert_roh === '12,4')), M('MP-14', 'PAK (EPA 16)', '12,4', 'mg/kg TM')], 'problem');

// C (Zahl und Einheit ohne Leerzeichen: „4.120mg/kg“)
const C = [
  M('S-01', 'PCB (Summe 6)', '4.120', 'mg/kg'), M('S-02', 'PAK (EPA 16)', '615', 'mg/kg TS'),
  M('S-02', 'Blei (Pb)', '2.890', 'mg/kg TS'), M('S-03', 'Asbest', 'nachgewiesen (Chrysotil)', ''),
  M('S-04', 'MKW (C10–C40)', '2.310', 'mg/kg TS'), M('S-04', 'PAK (EPA 16)', '18,4', 'mg/kg TS'),
  M('S-04', 'Arsen (As)', '44', 'mg/kg TS'), M('S-05', 'KMF (KI-Wert)', '43', 'KI'), M('S-06', 'Asbest', 'nicht nachgewiesen', ''),
  M('S-07', 'MKW (C10–C40)', '14.900', 'mg/kg TS'), M('S-07', 'BTEX (Summe)', '38,5', 'mg/kg TS'),
  M('S-08', 'PCP', '11,2', 'mg/kg TS'), M('S-09', 'Sulfat (wasserlöslich)', 'n. b.', 'mg/kg TS'),
  M('S-10', 'PAK (EPA 16)', '8.750', 'mg/kg TS'), M('S-11', 'PAK (EPA 16)', '340', 'mg/kg TS'),
  M('S-11', 'Asbest', 'nicht nachgewiesen', ''), M('S-12', 'Asbest', 'nachgewiesen (Chrysotil)', ''),
  M('S-13', 'PCB (Summe 6)', '< 0,2', 'mg/kg TS'),
];
pruefe('C richtig (mehrseitig, ohne Leerzeichen)', 'Prüfbericht_Variante_C_Mehrseitig', C, 'gelesen');
pruefe('C Wert von S-01 bei S-02', 'Prüfbericht_Variante_C_Mehrseitig', [...C, M('S-02', 'PCB (Summe 6)', '4.120', 'mg/kg')], 'problem');

// D (Matrix: Parameter nur im Tabellenkopf)
const D = [
  M('B-01', 'PAK (EPA 16)', '1.950', 'mg/kg TS'), M('B-01', 'MKW (C10–C40)', '840', 'mg/kg TS'),
  M('B-01', 'PCB (Summe 6)', '< 0,1', 'mg/kg TS'), M('B-01', 'Asbest (REM)', 'nicht nachgewiesen', ''),
  M('B-02', 'PAK (EPA 16)', '42,8', 'mg/kg TS'), M('B-05', 'PAK (EPA 16)', '3.280', 'mg/kg TS'),
  M('B-03', 'MKW (C10–C40)', '1.450', 'mg/kg TS'), M('B-04', 'MKW (C10–C40)', 'n. b.', 'mg/kg TS'),
  M('B-04', 'Asbest (REM)', 'positiv (Chrysotil)', ''), M('B-06', 'PAK (EPA 16)', '< 0,5', 'mg/kg TS'),
];
pruefe('D richtig (Matrix)', 'Prüfbericht_Variante_D_Querformat', D, 'gelesen');
pruefe('D Wert von B-03 bei B-02', 'Prüfbericht_Variante_D_Querformat', [...D, M('B-02', 'MKW (C10–C40)', '1.450', 'mg/kg TS')], 'problem');

// E (zwei Tabellen, Freitext-Befunde)
const E = [
  M('GP-01', 'Asbest (REM/EDX)', 'nachgewiesen (Chrysotil, ca. 15–20 Masse-%)', ''),
  M('GP-02', 'KMF (KI-Wert)', 'KI = 18', ''), M('GP-03', 'Asbest (REM/EDX)', 'nicht nachgewiesen', ''),
  M('GP-04', 'Asbest (REM/EDX)', 'nachgewiesen (Chrysotil und Krokydolith)', ''),
  M('GP-05', 'PAK (EPA 16)', '5.410', 'mg/kg TS'), M('GP-05', 'Benzo(a)pyren', '412', 'mg/kg TS'),
  M('GP-06', 'PCB (Summe 6)', '2.180', 'mg/kg TS'), M('GP-07', 'MKW (C10–C40)', '9.340', 'mg/kg TS'),
  M('GP-08', 'Blei (Pb)', '18.600', 'mg/kg TS'), M('GP-08', 'Zink (Zn)', '4.120', 'mg/kg TS'),
  M('GP-09', 'PCP', '< 0,5', 'mg/kg TS'),
];
const rE = pruefe('E richtig', 'Prüfbericht_Variante_E_Sektioniert', E, 'gelesen');
ok(rE.messungen[0].gehaltsklasse === 'ca. 15–20 Masse-%' && rE.messungen[1].wert_zahl === 18, 'E Gehaltsklasse und KI-Wert');
pruefe('E PAK-Wert bei Benzo(a)pyren', 'Prüfbericht_Variante_E_Sektioniert',
  E.map(m => m.parameter === 'Benzo(a)pyren' ? { ...m, wert_roh: '5.410' } : m), 'problem');

// R4-02 mit echten Textebenen
const kopfAlarm = (datei, ms, kopf) => lauf(datei, ms, kopf).probleme.filter(p => /steht so nicht im Dokument$/.test(p));
ok(kopfAlarm('Prüfbericht_Variante_E_Sektioniert', E, { projekt_referenz: '2026-309 / Altbau-Sanierung' }).length === 0,
  'R4-02 E: Projekt mit Trennstrich am Zeilenende („Altbau-⏎Sanierung“) gibt keinen Fehlalarm');
ok(kopfAlarm('Prüfbericht_Variante_A_NordAnalytik', A, { projekt_referenz: '2026-0388' }).includes('Projektnummer 2026-0388 steht so nicht im Dokument'),
  'R4-02 A: erfundene Projektnummer 2026-0388 fällt auf');
ok(kopfAlarm('Prüfbericht_Variante_E_Sektioniert', E, { projekt_referenz: '2026-30' }).length === 1,
  'R4-02 E: 2026-30 ist kein ganzes Wort in 2026-309');
ok(kopfAlarm('Prüfbericht_Variante_C_Mehrseitig', C, { pruefbericht_nr: 'LAB-7731-2026' }).length === 1,
  'R4-02 C: falsche Prüfprotokoll-Nr. fällt auf');

// G3 (Durchlauftest 14.12., Lauf 40): Matrix-Layout, Proben als Spalten, Einheit ohne Leerzeichen („4.120mg/kg“).
// Claude hat alle 7 Werte richtig gelesen, „Werte prüfen“ meldete trotzdem „4 von 7 stehen nicht im Dokument“.
KOPF['G3_BBL-26-0592'] = { pruefbericht_nr: 'BBL-26-0592', projekt_referenz: '2026-0418', labor_auftragsnummer: 'B-2026-4410' };
const G3 = [
  M('MP-01', 'Asbest', 'Spuren', ''), M('MP-01', 'Asbest Faserart', 'Chrysotil', ''),
  M('MP-01', 'PAK Summe 16 EPA', '4.120', 'mg/kg'), M('MP-01', 'Kohlenwasserstoffe C10 bis C40 (MKW)', '1.840,5', 'mg/kg'),
  M('MP-02', 'Asbest', 'nicht nachgewiesen', ''), M('MP-02', 'PAK Summe 16 EPA', '2.390', 'mg/kg'),
  M('MP-02', 'PCB Summe 6 Kongenere', '< 0,05', 'mg/kg'),
];
// Die Zusatzzeile „Asbest Faserart: Chrysotil“ ist als Wert „unklar“; sie stört laut „Zuordnen und eintragen“ nicht (G1, 14.12.).
// Deshalb hier nicht mitzählen, sonst bestünden die Fehlerfälle unten schon wegen dieser Zeile.
const g3lauf = ms => {
  const r = lauf('G3_BBL-26-0592', ms), probleme = r.probleme.filter(p => !/Faserart nicht eindeutig lesbar$/.test(p));
  return { ...r, probleme, status: probleme.length ? 'problem' : 'gelesen' };
};
const g3pruefe = (name, ms, soll) => { const r = g3lauf(ms); ok(r.status === soll, `${name}: ${r.status}${r.probleme.length ? ' – ' + r.probleme.join(' | ') : ''}`); };
const g3 = g3lauf(G3);
g3pruefe('G3 Matrix richtig gelesen gibt keinen Fehlalarm', G3, 'gelesen');
ok(!g3.probleme.some(p => /Einheit/.test(p)), 'G3 Einheit direkt hinter der Zahl („4.120mg/kg“) gilt als im Dokument');
g3pruefe('G3 PAK-Werte zwischen MP-01 und MP-02 vertauscht',
  G3.map(m => m.parameter.startsWith('PAK') ? { ...m, wert_roh: m.probe === 'MP-01' ? '2.390' : '4.120' } : m), 'problem');
g3pruefe('G3 MKW-Wert bei PAK eingetragen',
  G3.map(m => m.probe === 'MP-01' && m.parameter.startsWith('PAK') ? { ...m, wert_roh: '1.840,5' } : m), 'problem');
g3pruefe('G3 Asbest MP-01 und MP-02 vertauscht',
  G3.map(m => m.parameter === 'Asbest' ? { ...m, wert_roh: m.probe === 'MP-01' ? 'nicht nachgewiesen' : 'Spuren' } : m), 'problem');
g3pruefe('G3 erfundener Wert',
  G3.map(m => m.probe === 'MP-02' && m.parameter.startsWith('PAK') ? { ...m, wert_roh: '2.930' } : m), 'problem');
// Lauf 43 (14.12.): Claude nannte die Proben nach ihrer Beschreibung statt „MP-01“. In der Kopfzeile steht dann nur die Labornummer.
const G3B = G3.map(m => m.probe === 'MP-01'
  ? { ...m, probe: 'Parkettkleber schwarz, Aula Erdgeschoss', labornummer: 'B4410-1' }
  : { ...m, probe: 'Dachbahnenbitumen, Suedfluegel Dachflaeche', labornummer: 'B4410-2' });
g3pruefe('G3 Proben mit Beschreibung benannt (Lauf 43) gibt keinen Fehlalarm', G3B, 'gelesen');
g3pruefe('G3 Proben mit Beschreibung benannt, PAK vertauscht',
  G3B.map(m => m.parameter.startsWith('PAK') ? { ...m, wert_roh: m.labornummer === 'B4410-1' ? '2.390' : '4.120' } : m), 'problem');

console.log(`FEHLER: ${fehler}`);
