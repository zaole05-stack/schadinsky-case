// Tests für auswerter.js: node test_auswerter.js
// Erfundene Mini-Daten, unabhängig von den Testberichten. Prüft den Auswerter an einer perfekten
// und an absichtlich fehlerhaften Scheinlösungen (Benchmarks §4).
const { auswerten, leseCsv } = require('./auswerter.js');
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };

const fall = (o = {}) => ({ fall: 'X', datei: 'x.pdf', soll: 'soll_X.csv', weg: 'mail', projekt: 'P1',
  soll_routing: 'eingetragen', erwartet_ausstehend: '', erwartet_hinweis: '', ...o });
const S = (probe, parameter, wert_roh, einheit = 'mg/kg') => ({ probe, parameter, wert_roh, einheit });
const I = (probe, parameter, wert_roh, einheit = 'mg/kg', o = {}) =>
  ({ projekt_id: 'P1', datei: 'x.pdf', status: 'eingetragen', probe, parameter, wert_roh, einheit, ...o });
const soll = [S('K-1', 'Asbest', 'nicht nachgewiesen', ''), S('K-2', 'PAK (EPA 16)', '7,5'), S('K-2', 'Blei', '< 1')];
const perfekt = [I('K-1', 'Asbest', 'nicht nachgewiesen', ''), I('K-2', 'PAK (EPA 16)', '7,5'), I('K-2', 'Blei', '< 1')];
const keineMail = { fall: 'X', problem_mail: 'nein', art: 'keine', gruende: '' };
const lauf = (ist, o = {}) => auswerten({ faelle: [fall(o.fall)], soll: { 'soll_X.csv': o.soll ?? soll },
  ist, protokoll: [o.prot ?? keineMail] });

// 1 Perfekte Scheinlösung
let r = lauf(perfekt);
ok(r.summe.richtig === 3 && r.summe.falsch === 0 && r.summe.fehlend === 0 && r.summe.erfunden === 0, 'perfekt: 3 richtig');
ok(r.summe.still === 0 && r.summe.routing_falsch === 0 && r.summe.fehlalarm === 0, 'perfekt: keine stillen Fehler');

// 2 Falscher Wert ohne Problem-Mail = stiller Fehler
r = lauf([perfekt[0], I('K-2', 'PAK (EPA 16)', '75'), perfekt[2]]);
ok(r.summe.falsch === 1 && r.summe.still === 1, 'falscher Wert ohne Mail -> still');
// derselbe Fehler mit Problem-Mail ist gemeldet, nicht still
r = lauf([perfekt[0], I('K-2', 'PAK (EPA 16)', '75'), perfekt[2]], { prot: { ...keineMail, problem_mail: 'ja', art: 'hinweis', gruende: 'K-2/PAK' } });
ok(r.summe.falsch === 1 && r.summe.still === 0, 'falscher Wert mit Mail -> gemeldet');

// 3 Fehlender und erfundener Wert
r = lauf([perfekt[0], perfekt[1]]);
ok(r.summe.fehlend === 1 && r.summe.still === 1, 'fehlender Wert ohne Mail -> still');
r = lauf([...perfekt, I('K-9', 'PCB', '3')]);
ok(r.summe.erfunden === 1 && r.summe.still === 1, 'erfundener Wert -> still');

// 4 Asbest-Urteil vertauscht ist kritisch
r = lauf([I('K-1', 'Asbest', 'nachgewiesen', ''), perfekt[1], perfekt[2]]);
ok(r.summe.asbest_falsch === 1, 'Asbest nachgewiesen statt nicht nachgewiesen -> asbest_falsch');
r = lauf([I('K-1', 'Asbest (REM)', 'n. n.', ''), perfekt[1], perfekt[2]]);
ok(r.summe.asbest_falsch === 0 && r.summe.richtig === 2 && r.summe.falsch === 1, 'n. n. ist Asbest nein, aber nicht wörtlich gleich');

// 5 Schreibweisen: Leerzeichen, Einheit, Parametername länger
r = lauf([I('K-1', 'Asbest', 'nicht  nachgewiesen', ''), I('K-2', 'PAK (Summe EPA 16)', '7,5', 'mg/kg TS'), I('K-2', 'Blei (Pb)', '<1')],
  { soll: [S('K-1', 'Asbest', 'nicht nachgewiesen', ''), S('K-2', 'PAK', '7,5', 'mg/kg TS'), S('K-2', 'Blei', '< 1')] });
ok(r.summe.richtig === 3, 'Leerzeichen und längerer Parametername stören nicht');
r = lauf([perfekt[0], I('K-2', 'PAK (EPA 16)', '7,5', 'µg/kg'), perfekt[2]]);
ok(r.summe.einheit_falsch === 1 && r.summe.still === 1, 'falsche Einheit -> still');

// 6 Probennamen: K-01 == K-1
r = lauf([I('K-01', 'Asbest', 'nicht nachgewiesen', ''), perfekt[1], perfekt[2]]);
ok(r.summe.richtig === 3, 'K-01 passt zu K-1');

// 7 Routing und Fehlalarm
r = auswerten({ faelle: [fall({ soll_routing: 'problem', soll: '' })], soll: {}, ist: perfekt,
  protokoll: [keineMail] });
ok(r.summe.routing_falsch === 1, 'Soll Problem, Ist eingetragen -> Routing falsch');
r = auswerten({ faelle: [fall({ soll_routing: 'problem', soll: '' })], soll: {}, ist: [],
  protokoll: [{ fall: 'X', problem_mail: 'ja', art: 'problem', gruende: 'keine Projektnummer' }] });
ok(r.summe.routing_falsch === 0 && r.faelle[0].routing_ist === 'problem', 'Soll Problem, Ist Problem-Mail -> richtig');
r = lauf([], { prot: { fall: 'X', problem_mail: 'ja', art: 'problem', gruende: 'Wert nicht im Dokument' } });
ok(r.summe.routing_falsch === 1 && r.summe.fehlalarm === 1, 'gültiger Bericht als Problem -> Routing falsch und Fehlalarm');
r = lauf(perfekt, { prot: { ...keineMail, problem_mail: 'ja', art: 'hinweis', gruende: 'K-2 Einheit' } });
ok(r.summe.fehlalarm === 1, 'alle Werte richtig, trotzdem Meldung -> Fehlalarm');

// 8 Soll-Ist: ausstehend und Hinweis
r = lauf([...perfekt, { projekt_id: 'P1', probe: 'K-3', parameter_code: 'pcb_6', status: 'ausstehend', wert_roh: '' }],
  { fall: { erwartet_ausstehend: 'K-3/pcb_6|K-4/blei' } });
ok(r.faelle[0].ausstehend_gefunden === 1 && r.faelle[0].ausstehend_erwartet === 2, 'ausstehend: 1 von 2 gefunden');
ok(r.summe.richtig === 3 && r.summe.erfunden === 0, 'ausstehend-Zeilen zählen nicht als Wert');
r = lauf(perfekt, { fall: { erwartet_hinweis: 'K-02' }, prot: { ...keineMail, problem_mail: 'ja', art: 'hinweis', gruende: 'Nicht beauftragt: K-2/Zink' } });
ok(r.faelle[0].hinweis_ok === true && r.summe.fehlalarm === 0, 'erwarteter Hinweis gefunden, kein Fehlalarm');

// 9 Dublette und fremde Zeilen
r = lauf([...perfekt, perfekt[1]]);
ok(r.summe.dubletten === 1 && r.summe.richtig === 3, 'Dublette gezählt');
r = lauf([...perfekt, I('K-9', 'PCB', '3', 'mg/kg', { datei: 'anders.pdf' }), I('K-9', 'PCB', '3', 'mg/kg', { projekt_id: 'P2' })]);
ok(r.summe.erfunden === 0, 'Zeilen anderer Dateien und Projekte zählen nicht');

// 10 Leeres Soll wird nicht ausgewertet
r = lauf(perfekt, { soll: [] });
ok(r.faelle[0].soll_fehlt === true && r.summe.erfunden === 0, 'leeres Soll -> Fall nicht gewertet');

// 11 CSV lesen: BOM, Semikolon (Excel), Komma mit Anführungszeichen
let t = leseCsv('\uFEFFprobe;parameter;wert_roh;einheit\nK-1;PAK;"7,5";mg/kg\n');
ok(t.length === 1 && t[0].probe === 'K-1' && t[0].wert_roh === '7,5', 'Semikolon und BOM');
t = leseCsv('a,b,c\n1,"x, ""y""",3\n\n');
ok(t.length === 1 && t[0].b === 'x, "y"' && t[0].c === '3', 'Komma, Anführungszeichen, Leerzeile');

// 14.12.: Der Workflow fasst Asbest-Zusatzzeilen zu einer Zeile je beauftragtem Parameter zusammen.
// Das Soll aus den Testberichten hat sie noch getrennt; der Auswerter bündelt es genauso.
const sollZ = [S('M-1', 'Asbest', 'positiv', 'qualitativ'), S('M-1', 'Asbest Faserart', 'Chrysotil', 'qualitativ'),
  S('M-1', 'Asbest Gehaltsklasse', 'ca. 5–20', 'Ma.-%'), S('M-1', 'Blei', '18,4')];
r = lauf([I('M-1', 'Asbest', 'positiv (Chrysotil, ca. 5–20 Ma.-%)', 'qualitativ'), I('M-1', 'Blei', '18,4')], { soll: sollZ });
ok(r.summe.richtig === 2 && r.summe.fehlend === 0 && r.summe.erfunden === 0, 'Asbest mit Zusatzzeilen: Soll gebündelt, 2 richtig');
r = lauf([I('M-1', 'Asbest', 'positiv (Amosit, ca. 5–20 Ma.-%)', 'qualitativ'), I('M-1', 'Blei', '18,4')], { soll: sollZ });
ok(r.summe.falsch === 1, 'falsche Faserart im gebündelten Wert fällt auf');

// 14.12.: Ergebnis-Datei mit nur 8 Spalten (kein parameter, einheit, status). Vergleich über parameter_code,
// leerer Wert = ausstehend, Einheit wird nicht geprüft.
const I8 = (probe, code, wert_roh) => ({ projekt_id: 'P1', pruefbericht_nr: 'PB', labor_auftragsnummer: 'LA', probe, parameter_code: code, wert_roh, asbest_befund: '', datei: 'x.pdf' });
r = lauf([I8('M-1', 'asbest', 'positiv (Chrysotil, ca. 5–20 Ma.-%)'), I8('M-1', 'blei', '18,4')], { soll: sollZ });
ok(r.summe.richtig === 2 && r.summe.erfunden === 0 && r.summe.einheit_falsch === 0, '8 Spalten: Abgleich über parameter_code: ' + JSON.stringify(r.summe));
r = lauf([...perfekt, I8('K-3', 'pcb_6', '')], { fall: { erwartet_ausstehend: 'K-3/pcb_6' } });
ok(r.faelle[0].ausstehend_gefunden === 1 && r.summe.erfunden === 0, '8 Spalten: leerer Wert zählt als ausstehend');

console.log(`\nFEHLER: ${fehler}`);
process.exitCode = fehler ? 1 : 0;
