// Tests für anhaenge.js (Beifang-Filter, datei_id) und text.js (Gruppierung nach datei_id, D4)
const fs = require('fs'), path = require('path');
const lade = n => new Function('$input', '$', fs.readFileSync(path.join(__dirname, n), 'utf8'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };
const mail = (id, binary, subject = 'Prüfbericht') => ({ json: { id, subject, from: { emailAddress: { address: 'lab@x.de' } } }, binary });
const pdf = n => ({ fileName: n, mimeType: 'application/pdf' });
let out = lade('anhaenge.js')({ all: () => [mail('M1', {
  attachment_0: pdf('Bericht.pdf'), attachment_1: { fileName: 'image001.png', mimeType: 'image/png' },
  attachment_2: pdf('AGB_Labor.pdf'), attachment_3: pdf('Rechnung_4711.pdf') })] });
ok(out.length === 1 && out[0].json.dateiname === 'Bericht.pdf', 'Beifang (Bild, AGB, Rechnung) übersprungen');
ok(out[0].json.datei_id === 'M1/attachment_0', 'datei_id aus Mail-ID und Anhang');
out = lade('anhaenge.js')({ all: () => [mail('M1', { a: pdf('Bericht.pdf') }), mail('M2', { a: pdf('Bericht.pdf') })] });
ok(out.length === 2 && out[0].json.datei_id !== out[1].json.datei_id, 'gleicher Name aus zwei Mails getrennt');
// text.js: zwei gleichnamige Dateien bleiben zwei Berichte
const eingang = out;
const t = lade('text.js')({ all: () => [{ json: { text: 'A' } }, { json: { text: 'B' } }] }, () => ({ itemMatching: i => eingang[i] }));
ok(t.length === 2 && t[0].json.text === 'A' && t[1].json.text === 'B', 'D4 Text vereinheitlichen trennt nach datei_id');
// Runde 4 (Si1): Absender-Liste. Leer = alle erlaubt (Verhalten wie bisher).
const quelltext = fs.readFileSync(path.join(__dirname, 'anhaenge.js'), 'utf8');
ok(/const ERLAUBTE_ABSENDER = \[\];/.test(quelltext), 'Si1 Liste ist im Code leer, bis Ole sie füllt');
out = lade('anhaenge.js')({ all: () => [mail('M1', { a: pdf('Bericht.pdf') })] });
ok(out.length === 1 && out[0].json.dateityp === 'pdf' && !out[0].json.probleme, 'Si1 leere Liste: alle Absender erlaubt');
const mitListe = new Function('$input', '$', quelltext.replace('const ERLAUBTE_ABSENDER = [];', "const ERLAUBTE_ABSENDER = ['@nordanalytik.de', 'befund@geolab.de'];"));
const von = (adr, binary) => ({ json: { id: 'M9', subject: 'Bericht', from: { emailAddress: { address: adr } } }, binary });
out = mitListe({ all: () => [von('Lab@NordAnalytik.de', { a: pdf('A.pdf') }), von('befund@geolab.de', { a: pdf('B.pdf') })] });
ok(out.every(o => o.json.dateityp === 'pdf'), 'Si1 Adresse und Domain aus der Liste erlaubt (Groß/klein egal)');
out = mitListe({ all: () => [von('lab@nordanalytik.de.boese.com', { a: pdf('A.pdf') }), von('x@geolab.de', { a: pdf('B.pdf'), b: { fileName: 'image001.png', mimeType: 'image/png' } })] });
ok(out.length === 2 && out.every(o => o.json.dateityp === 'gesperrt' && /nicht in der Liste/.test(o.json.probleme[0])), 'Si1 fremder Absender -> Problemfall „gesperrt“, Beifang weiter übersprungen');
ok(out[0].binary.data.fileName === 'A.pdf', 'Si1 Anhang bleibt an der Problem-Mail');
// Runde 4 (Si2): Größengrenze je Anhang
const gross = (n, extra) => ({ fileName: n, mimeType: 'application/pdf', ...extra });
out = lade('anhaenge.js')({ all: () => [mail('M1', { a: gross('Gross.pdf', { fileSize: '25.3 MB' }), b: gross('Klein.pdf', { fileSize: '830 kB' }), c: gross('Bytes.pdf', { bytes: 30000000 }) })] });
ok(out.length === 3 && out[0].json.dateityp === 'gesperrt' && /zu groß/.test(out[0].json.probleme[0]) && /25\.3 MB/.test(out[0].json.probleme[0]), 'Si2 25,3 MB -> Problemfall ohne KI');
ok(out[1].json.dateityp === 'pdf', 'Si2 830 kB -> normal gelesen');
ok(out[2].json.dateityp === 'gesperrt', 'Si2 Größe aus „bytes“ erkannt');
out = lade('anhaenge.js')({ all: () => [mail('M1', { a: gross('B64.pdf', { data: 'A'.repeat(16000000) }) })] });
ok(out[0].json.dateityp === 'gesperrt', 'Si2 Größe aus Base64-Daten geschätzt');
// 15.12. Schleife (Lauf 62, 66): Die Hinweis-Mail geht an das überwachte Postfach, mit dem Bericht als Anhang.
// Jede Mail, die der Flow selbst schreibt („[Labor-Eingang] …“), wird nicht noch einmal gelesen. Antworten darauf auch nicht.
for (const betreff of ['[Labor-Eingang] Hinweis (hoch): SIM_LA-47-A.pdf – Projekt 2026-0047', '[Labor-Eingang] Problem (mittel): A.pdf – Projekt 2026-0043',
  'AW: [Labor-Eingang] Hinweis (niedrig): B.pdf – Projekt 2026-0046', 'WG: [labor-eingang] Hinweis: C.pdf'])
  ok(lade('anhaenge.js')({ all: () => [mail('M1', { a: pdf('SIM_LA-47-A.pdf') }, betreff)] }).length === 0, 'Schleife: eigene Mail nicht gelesen: ' + betreff);
ok(lade('anhaenge.js')({ all: () => [mail('M1', { a: pdf('Bericht.pdf') }, 'Prüfbericht Labor-Eingang 2026-0047')] }).length === 1, 'Schleife: normale Mail mit „Labor-Eingang“ ohne Klammern wird gelesen');

console.log(`FEHLER: ${fehler}`);
