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
console.log(`FEHLER: ${fehler}`);
