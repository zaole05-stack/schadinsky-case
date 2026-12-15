// Tests für werte.js (Knoten „Werte prüfen“): Fälle S1–S5 und Fehlalarme aus der Analyse vom 10.12.
const fs = require('fs'), path = require('path');
const code = fs.readFileSync(path.join(__dirname, 'werte.js'), 'utf8');
const f = new Function('$input', '$', code);
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

// kopf: Kopffelder der KI-Antwort (projekt_referenz, pruefbericht_nr …). Standard leer, damit nur die Werte geprüft werden.
function lauf(text, messungen, extra = {}, kopf = {}) {
  const meta = { json: { dateiname: 'a.pdf', text, ...extra }, binary: {} };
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
r = lauf('P-031 MKW 3.100 mg/kg\nBG PCB 1,2 mg/kg', [M('P-031', 'MKW', '3.100')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 3100, 'S4 3.100 bei deutschem Dokument = 3100');
r = lauf('P-031 MKW 3.100 mg/kg', [M('P-031', 'MKW', '3.100')]);
ok(r.status === 'problem' && r.messungen[0].wert_art === 'unklar', 'S4 3.100 ohne Hinweis auf Zahlformat -> unklar');
r = lauf('P-031 PCB 3.1 mg/kg\nBG PCB 0.25 mg/kg', [M('P-031', 'PCB', '3.1')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 3.1, 'S4 englisches Dokument 3.1 = 3,1');

// S5: Einheit
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2', 'µg/kg')]);
ok(r.status === 'problem' && r.probleme.some(p => p.includes('Einheit')), 'S5 falsche Einheit fällt auf');
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2', '')]);
ok(r.status === 'problem', 'S5 Zahl ohne Einheit fällt auf');

// Fehlalarme
r = lauf('P-040 Asbest nachgewiesen (Chrysotil)', [M('P-040', 'Asbest', 'nachgewiesen (Chrysotil)', '')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'positiv' && r.messungen[0].faserart === 'Chrysotil', 'nachgewiesen (Chrysotil) -> positiv, Faserart wie im Dokument');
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
ok(r.status === 'gelesen' && r.messungen[0].medium_labor === 'feststoff' && r.messungen[0].bezug === 'TS' && r.messungen[0].bg === 0.5, 'Medium (klein, wie im Datenvertrag), Bezug, BG übernommen');
r = lauf('Keine Werte', []);
ok(r.status === 'problem' && r.probleme[0] === 'Keine Messwerte erkannt', 'leer -> Problem');

// Nachtrag 10.12. (zweite Analyse)
// N2: führende Null vor dem Punkt ist nie ein Tausenderpunkt
r = lauf('BG 0,5 mg/kg\nP-031 PCB 0.125 mg/kg', [M('P-031', 'PCB', '0.125')]);
ok(r.status === 'problem' && r.messungen[0].wert_zahl !== 125 && r.messungen[0].wert_art === 'unklar', 'N2 0.125 im deutschen Dokument wird nicht 125, sondern unklar');
r = lauf('P-031 PCB 0.125 mg/kg\nP-032 PCB 0.250 mg/kg', [M('P-031', 'PCB', '0.125'), M('P-032', 'PCB', '0.250')]);
ok(r.status === 'gelesen' && r.messungen[0].wert_zahl === 0.125, 'N2 0.125 im englischen Dokument = 0,125');
r = lauf('P-031 PCB 0.125 mg/kg\nP-032 MKW 3.100 mg/kg\nBG 0,5', [M('P-031', 'PCB', '0.125'), M('P-032', 'MKW', '3.100')]);
ok(r.status === 'problem' && r.messungen[1].wert_art === 'unklar', 'N2 gemischtes Zahlformat: 3.100 ist dann auch unklar');
// N3: Bestimmungsgrenze mit Einheit
r = lauf('BG PCB 0,5 mg/kg\nP-031 PCB 1,2 mg/kg', [{ ...M('P-031', 'PCB', '1,2'), bestimmungsgrenze: '0,5 mg/kg' }]);
ok(r.status === 'gelesen' && r.messungen[0].bg === 0.5, 'N3 BG „0,5 mg/kg“ -> 0,5');
// N4: Material ist kein Medium
r = lauf('P-031 Floor-Flex-Platte PCB 1,2 mg/kg', [{ ...M('P-031', 'PCB', '1,2'), medium: 'Floor-Flex-Platte' }]);
ok(r.messungen[0].material === 'Floor-Flex-Platte' && r.messungen[0].medium_labor === null, 'N4 Material im Feld medium wandert nach material');
r = lauf('P-031 Putz Eluat PCB 1,2 mg/kg', [{ ...M('P-031', 'PCB', '1,2'), medium: 'Eluat', material: 'Putz' }]);
ok(r.messungen[0].material === 'Putz' && r.messungen[0].medium_labor === 'eluat', 'N4 Medium Eluat bleibt, Material Putz bleibt');
// N6: Probe steht im Dokument, fehlt aber in der KI-Antwort
r = lauf('P-031 PCB 1,2 mg/kg\nP-032 PCB 0,8 mg/kg\nP-033 PCB 4,0 mg/kg', [M('P-031', 'PCB', '1,2'), M('P-032', 'PCB', '0,8')]);
ok(r.status === 'problem' && r.probleme.some(p => /P-033/.test(p) && /fehlt/.test(p)), 'N6 ausgelassene Probe P-033 fällt auf');
r = lauf('P-031 PCB 1,2 mg/kg\nHinweis zu P-031: siehe Anlage', [M('P-031', 'PCB', '1,2')]);
ok(r.status === 'gelesen', 'N6 kein Fehlalarm, wenn alle Proben gelesen sind');
// H1 (Lauf 52, 14.12.): Teilbericht. Eine Probe, die der Text nur als Nachlieferung ankündigt, sperrt den Bericht nicht.
// Der Zeilenumbruch mitten im Satz ist wie in der Textebene des PDF.
const H1_TEXT = 'Sehr geehrte Damen und Herren, nachfolgend erhalten Sie die Analysenergebnisse der bisher abgeschlossenen Prüfungen. '
  + 'Die Untersuchung der Probe MP-04 (Faseranalytik) befindet sich noch in\nBearbeitung und folgt in einem gesonderten Bericht.\n'
  + 'MP-01 Asbest nicht nachgewiesen\nMP-02 PAK 48,4 mg/kg\nMP-03 Blei 185 mg/kg';
const H1_KI = [M('MP-01', 'Asbest', 'nicht nachgewiesen', ''), M('MP-02', 'PAK', '48,4'), M('MP-03', 'Blei', '185')];
r = lauf(H1_TEXT, H1_KI);
ok(r.status === 'gelesen' && r.probleme.length === 0, 'H1 angekündigte Probe MP-04 sperrt den Bericht nicht');
ok(r.hinweise?.length === 1 && /MP-04/.test(r.hinweise[0]) && /folgt in einem gesonderten Bericht/.test(r.hinweise[0]), 'H1 MP-04 steht als Hinweis da, mit dem Satz aus dem Bericht');
ok(!/fehlt aber in den gelesenen Werten|steht so nicht/.test(r.hinweise?.[0] ?? 'fehlt aber in den gelesenen Werten'), 'H1 Hinweis löst nicht die Stufe „hoch“ aus (Texte aus bewertung.js)');
// Steht dieselbe Probe zusätzlich mit Werten im Dokument, bleibt es ein Problem: die KI hat sie ausgelassen.
r = lauf(H1_TEXT + '\nMP-04 Asbest nachgewiesen', H1_KI);
ok(r.status === 'problem' && r.probleme.some(p => /MP-04/.test(p) && /fehlt/.test(p)), 'H1 MP-04 angekündigt UND mit Werten im Dokument, aber nicht gelesen -> Problem');
// Ohne Ankündigung bleibt alles wie bisher (N6).
r = lauf(H1_TEXT.replace('befindet sich noch in\nBearbeitung und folgt in einem gesonderten Bericht', 'wurde am 02.12. entnommen'), H1_KI);
ok(r.status === 'problem' && r.hinweise?.length === 0, 'H1 Probe nur genannt, ohne Ankündigung -> Problem wie bisher');
// „nachfolgend“ ist keine Ankündigung.
r = lauf('Nachfolgend die Werte. Probe MP-04 siehe nachfolgende Tabelle.\nMP-01 PCB 1,2 mg/kg', [M('MP-01', 'PCB', '1,2')]);
ok(r.status === 'problem', 'H1 „nachfolgend“ zählt nicht als Ankündigung');
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2')]);
ok(Array.isArray(r.hinweise) && r.hinweise.length === 0, 'H1 ohne Auffälligkeit ist die Hinweisliste leer');
// Der Satz endet auch vor einer nummerierten Überschrift („… Bericht.⏎1. Materialuntersuchung“).
// Sonst macht ein „folgt“ im nächsten Abschnitt aus einer fehlenden Probe einen bloßen Hinweis.
r = lauf('Probe MP-04 wurde am 02.12. entnommen.\n2. Die Bewertung folgt den Vorgaben der LAGA.\nMP-01 PCB 1,2 mg/kg', [M('MP-01', 'PCB', '1,2')]);
ok(r.status === 'problem' && r.hinweise.length === 0, 'H1 „folgt“ im nächsten nummerierten Abschnitt zählt nicht als Ankündigung');
r = lauf(H1_TEXT.replace(/\n(?=MP-01)/, '\n1. Materialuntersuchung auf Fasern\n'), H1_KI);
ok(r.hinweise.length === 1 && !/Materialuntersuchung/.test(r.hinweise[0]), 'H1 Hinweis zitiert nur den Satz, nicht die folgende Überschrift');

// H4 (Lauf 52, 14.12.): Konnte „Excel-Blätter finden“ die Blattliste nicht lesen (altes .xls, beschädigte Datei),
// ist nur das erste Blatt gelesen. Das darf nicht still bleiben: der Hinweis des Knotens kommt in die Hinweisliste.
const XLS_HINWEIS = 'Altes Excel-Format (.xls): nur das erste Tabellenblatt wurde gelesen. Bitte prüfen, ob weitere Blätter Werte enthalten';
let blattAbfragen = 0;
function laufExcel(blattKnoten, extra = {}) {
  const meta = { json: { dateiname: 'a.xls', dateityp: 'excel', datei_id: 'id-a', text: 'P-031 PCB 1,2 mg/kg', ...extra }, binary: {} };
  const $ = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) }
    : n === 'Excel-Blätter finden' ? (blattAbfragen++, { all: blattKnoten })
    : { itemMatching: () => meta };
  return f({ all: () => [{ json: { output: { messungen: [M('P-031', 'PCB', '1,2')] } } }] }, $)[0].json;
}
const B = (json) => ({ json: { datei_id: 'id-a', dateiname: 'a.xls', blatt: '', blatt_hinweis: null, ...json } });
r = laufExcel(() => [B({ blatt_hinweis: XLS_HINWEIS })]);
ok(r.status === 'gelesen' && r.hinweise.length === 1 && r.hinweise[0] === XLS_HINWEIS, 'H4 Blattliste nicht lesbar -> Hinweis, Bericht bleibt gelesen');
r = laufExcel(() => [B({ datei_id: 'id-b', dateiname: 'b.xls', blatt_hinweis: XLS_HINWEIS }), B({})]);
ok(r.hinweise.length === 0, 'H4 Hinweis einer anderen Datei zählt nicht');
r = laufExcel(() => [B({}), B({ blatt: 'Asbest' })]);
ok(r.hinweise.length === 0, 'H4 alle Blätter gefunden -> kein Hinweis');
r = laufExcel(() => [B({ datei_id: undefined, blatt_hinweis: XLS_HINWEIS })], { datei_id: undefined });
ok(r.hinweise.length === 1, 'H4 ohne Datei-ID zählt der Dateiname');
r = laufExcel(() => { throw new Error("Node 'Excel-Blätter finden' hasn't been executed"); });
ok(r.status === 'gelesen' && r.hinweise.length === 0, 'H4 Knoten nicht gelaufen -> kein Abbruch');
blattAbfragen = 0;
r = laufExcel(() => [B({ dateiname: 'a.pdf', blatt_hinweis: XLS_HINWEIS })], { dateityp: 'pdf', dateiname: 'a.pdf' });
ok(blattAbfragen === 0 && r.hinweise.length === 0, 'H4 bei PDF wird der Excel-Knoten gar nicht gefragt');

// R4-02: Kopffelder müssen als ganzes Wort im Dokument stehen
const KT = 'Prüfbericht Nr. PB-77\nProjekt: 2026-0388\nAuftrag L-55\nersetzt Bericht PB-70\nP-031 PCB 1,2 mg/kg';
r = lauf(KT, [M('P-031', 'PCB', '1,2')], {}, { pruefbericht_nr: 'PB-77', projekt_referenz: '2026-0388', labor_auftragsnummer: 'L-55', ersetzt_bericht: 'PB-70' });
ok(r.status === 'gelesen', 'R4-02 alle Kopffelder stehen im Dokument -> kein Alarm');
r = lauf(KT, [M('P-031', 'PCB', '1,2')], {}, { projekt_referenz: '2026-0399' });
ok(r.status === 'problem' && r.probleme.includes('Projektnummer 2026-0399 steht so nicht im Dokument'), 'R4-02 erfundene Projektnummer fällt auf');
r = lauf(KT, [M('P-031', 'PCB', '1,2')], {}, { projekt_referenz: '2026-038' });
ok(r.status === 'problem' && r.probleme.some(p => /Projektnummer 2026-038 /.test(p)), 'R4-02 Teilstück 2026-038 von 2026-0388 zählt nicht');
r = lauf(KT, [M('P-031', 'PCB', '1,2')], {}, { pruefbericht_nr: 'PB-78', labor_auftragsnummer: 'L-56', ersetzt_bericht: 'PB-71' });
ok(r.probleme.filter(p => /steht so nicht im Dokument$/.test(p)).length === 3, 'R4-02 Prüfbericht-Nr., Labor-Auftragsnummer und ersetzter Bericht werden auch geprüft');
r = lauf(KT, [M('P-031', 'PCB', '1,2')], {}, { projekt_referenz: '', ersetzt_bericht: null });
ok(r.status === 'gelesen', 'R4-02 leere Kopffelder geben keinen Alarm');
// K1: Token und Modell gehen durch „Werte prüfen“ durch
{
  const meta = { json: { dateiname: 'a.pdf', text: 'P-031 PCB 1,2 mg/kg' }, binary: {} };
  const $ = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta };
  const j = f({ all: () => [{ json: { output: { messungen: [M('P-031', 'PCB', '1,2')] }, tokens_ein: 900, tokens_aus: 300, modell: 'claude-sonnet-5' } }] }, $)[0].json;
  ok(j.tokens_ein === 900 && j.tokens_aus === 300 && j.modell === 'claude-sonnet-5', 'K1 Token und Modell in der Ausgabe');
  ok(lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2')]).tokens_ein === null, 'K1 ohne Token (KI liest Bericht) -> null');
}

// Datenvertrag Team-PoC (Stand 10.12.), Abschnitt D (Laborwert) und H (Asbest)
// asb: eine Asbest-Messung P-040 mit diesem Wert, der Wert steht so im Dokument
const asb = (wert, text = `P-040 Asbest ${wert}`) => lauf(text, [M('P-040', 'Asbest', wert, '')]);
let a = asb('nicht nachgewiesen').messungen[0];
ok(a.asbest_befund === 'nicht_nachgewiesen', 'DV-H „nicht nachgewiesen“ -> asbest_befund nicht_nachgewiesen');
r = asb('nicht nachgewiesen', 'P-040 Asbest nicht\nnachgewiesen');
ok(r.status === 'gelesen' && r.messungen[0].asbest_befund === 'nicht_nachgewiesen', 'DV-H Zeilenumbruch „nicht⏎nachgewiesen“ -> nicht_nachgewiesen');
a = asb('nachgewiesen (Chrysotil)').messungen[0];
ok(a.asbest_befund === 'nachgewiesen' && a.faserart === 'Chrysotil', 'DV-H „nachgewiesen (Chrysotil)“ -> nachgewiesen, Faserart Chrysotil');
r = asb('positiv – Aktinolit');
ok(r.status === 'gelesen' && r.messungen[0].asbest_befund === 'nachgewiesen' && r.messungen[0].faserart === 'Aktinolit', 'DV-H „positiv – Aktinolit“ -> nachgewiesen, Faserart wörtlich');
r = asb('n. n. – geprüft');
ok(r.status === 'gelesen' && r.messungen[0].wert_art === 'nn' && r.messungen[0].asbest_befund === 'nicht_nachgewiesen', 'DV-H „n. n. – geprüft“ -> nn, nicht_nachgewiesen: ' + r.messungen[0].wert_art);
a = asb('Spuren').messungen[0];
ok(a.asbest_befund === 'nachgewiesen' && a.gehaltsklasse === 'Spuren', 'DV-H „Spuren“ -> nachgewiesen, Gehaltsklasse Spuren (Bewertung macht der Grenzwert-Strang)');
a = asb('ca. 1–5 Ma.-%').messungen[0];
ok(a.asbest_befund === 'nachgewiesen' && a.gehaltsklasse === 'ca. 1–5 Ma.-%', 'DV-H Gehaltsklasse ohne Wort -> nachgewiesen');
a = asb('nachgewiesen (Chrysotil, Amosit)').messungen[0];
ok(a.faserart === 'Chrysotil, Amosit', 'DV-H zwei Faserarten bleiben beide stehen: ' + a.faserart);
r = asb('kein Asbest nachgewiesen');
ok(r.messungen[0].wert_art === 'negativ' && r.messungen[0].asbest_befund === 'nicht_nachgewiesen', 'DV-H „kein Asbest nachgewiesen“ ist kein Befund: ' + r.messungen[0].wert_art);
r = lauf('P-040 Asbest kein Asbest nachgewiesen', [M('P-040', 'Asbest', 'nachgewiesen', '')]);
ok(r.status === 'problem', 'DV-H KI liest „nachgewiesen“, im Dokument steht „kein Asbest nachgewiesen“ -> Problem');
r = lauf('P-040 Asbest < 0,1 Ma.-%', [M('P-040', 'Asbest', '< 0,1', 'Ma.-%')]);
ok(r.messungen[0].asbest_befund === 'unklar', 'DV-H „< 0,1 Ma.-%“ -> asbest_befund unklar (nicht geraten)');
r = lauf('P-040 Asbest n. b.', [M('P-040', 'Asbest', 'n. b.', '')]);
ok(r.messungen[0].asbest_befund === 'unklar', 'DV-H Asbest „n. b.“ -> unklar');
r = lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2')]);
ok(r.messungen[0].asbest_befund === null && r.messungen[0].faserart === null, 'DV-H kein Asbest-Parameter -> asbest_befund leer');
// verfahren_labor
r = lauf('P-040 Asbest (REM/EDX) nachgewiesen', [{ ...M('P-040', 'Asbest', 'nachgewiesen', ''), verfahren: 'REM/EDX' }]);
ok(r.status === 'gelesen' && r.messungen[0].verfahren_labor === 'REM/EDX', 'DV-H Verfahren aus dem KI-Feld verfahren');
r = lauf('P-040 Asbest (REM/EDX) nachgewiesen', [M('P-040', 'Asbest (REM/EDX)', 'nachgewiesen', '')]);
ok(r.messungen[0].verfahren_labor === 'REM/EDX', 'DV-H Verfahren aus dem Parameter „Asbest (REM/EDX)“');
r = lauf('P-040 Asbest nachgewiesen', [{ ...M('P-040', 'Asbest', 'nachgewiesen', ''), verfahren: 'PLM' }]);
ok(r.status === 'gelesen' && r.messungen[0].verfahren_labor === null, 'DV-H Verfahren, das nicht im Dokument steht, wird nicht übernommen');
// medium_labor: nur feststoff, eluat, luft
const med = medium => lauf('P-031 Feststoffe Eluat Raumluft Staub PCB 1,2 mg/kg', [{ ...M('P-031', 'PCB', '1,2'), medium }]).messungen[0];
ok(med('Feststoffe').medium_labor === 'feststoff' && med('Eluat').medium_labor === 'eluat' && med('Raumluft').medium_labor === 'luft', 'DV-D medium_labor: feststoff, eluat, luft');
ok(med('Staub').medium_labor === null && med('Staub').material === 'Staub', 'DV-D Staub steht nicht in der Liste -> medium_labor leer, Angabe bleibt als Material stehen');
a = med('Originalsubstanz');
ok(a.medium_labor === null && a.material === null && a.bezug === 'OS', 'DV-D „Originalsubstanz“ im Feld medium ist ein Bezug, kein Material: ' + JSON.stringify([a.medium_labor, a.material, a.bezug]));
ok(med('').medium_labor === null, 'DV-D Medium nicht genannt -> leer');
// bezug: OS, TS oder leer
const bez = (bezug, einheit = 'mg/kg') => lauf('P-031 PCB 1,2 mg/kg TS TM OS Trockenmasse Originalsubstanz', [{ ...M('P-031', 'PCB', '1,2', einheit), bezug }]).messungen[0].bezug;
ok(bez('TM') === 'TS' && bez('Trockenmasse') === 'TS' && bez('TS') === 'TS', 'DV-D bezug: TM, Trockenmasse, TS -> TS');
ok(bez('OS') === 'OS' && bez('Originalsubstanz') === 'OS', 'DV-D bezug: OS, Originalsubstanz -> OS');
ok(bez('', 'mg/kg TS') === 'TS', 'DV-D bezug fehlt, Einheit „mg/kg TS“ -> TS');
ok(bez('') === null, 'DV-D bezug nicht angegeben -> leer');
// pruefbericht_datum als ISO-Datum
const dat = d => lauf('P-031 PCB 1,2 mg/kg', [M('P-031', 'PCB', '1,2')], {}, { pruefbericht_datum: d }).pruefbericht_datum;
ok(dat('02.12.2026') === '2026-12-02', 'DV-D Datum 02.12.2026 -> 2026-12-02');
ok(dat('2. Dezember 2026') === '2026-12-02', 'DV-D Datum „2. Dezember 2026“ -> 2026-12-02');
ok(dat('2026-12-02') === '2026-12-02', 'DV-D ISO-Datum bleibt');
ok(dat('November 2026') === 'November 2026' && dat('31.02.2026') === '31.02.2026', 'DV-D nicht eindeutiges Datum bleibt wie im Dokument');
ok(dat('') === null, 'DV-D kein Datum -> leer');

console.log(`FEHLER: ${fehler}`);
