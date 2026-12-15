// Tests für excel.js (Knoten „Excel-Blätter finden“). H4 aus Lauf 52 (14.12.): „Excel lesen“ las nur das erste Blatt.
// Der Knoten bekommt je Datei ein Item mit der Datei als Base64 (Feld excel_b64) und gibt je Tabellenblatt ein Item
// zurück. „Excel lesen“ liest danach je Item das genannte Blatt. Das erste Blatt bekommt blatt '' (= wie bisher).
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const code = fs.readFileSync(path.join(__dirname, 'excel.js'), 'utf8');
const f = new Function('$input', code);
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };
const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const BIN = { data: { fileName: 'x.xlsx', id: 'filesystem:1' } };
const item = (b64, json = {}) => ({ json: { dateiname: 'x.xlsx', dateityp: 'excel', datei_id: 'id-x', ...json, excel_b64: b64 }, binary: BIN });
const lauf = (...items) => f({ all: () => items });

// --- kleine ZIP-Fabrik für die Testfälle -------------------------------------------------------------------
// eintraege: [{ name, daten (Buffer|string), methode: 'deflate'|'stored'|'fest'|Zahl, level, deskriptor }]
function zip(eintraege, { kommentar = '' } = {}) {
  const lokal = [], zentral = [];
  let pos = 0;
  for (const e of eintraege) {
    const roh = Buffer.isBuffer(e.daten) ? e.daten : Buffer.from(e.daten, 'utf8');
    const name = Buffer.from(e.name, 'utf8');
    const m = e.methode ?? 'deflate';
    const nr = typeof m === 'number' ? m : m === 'stored' ? 0 : 8;
    const gepackt = m === 'stored' ? roh
      : m === 'fest' ? zlib.deflateRawSync(roh, { strategy: zlib.constants.Z_FIXED })
      : typeof m === 'number' ? roh
      : zlib.deflateRawSync(roh, { level: e.level ?? 6 });
    const flag = e.deskriptor ? 8 : 0;
    const kopf = Buffer.alloc(30);
    kopf.writeUInt32LE(0x04034b50, 0); kopf.writeUInt16LE(20, 4); kopf.writeUInt16LE(flag, 6); kopf.writeUInt16LE(nr, 8);
    kopf.writeUInt32LE(0, 14);
    kopf.writeUInt32LE(e.deskriptor ? 0 : gepackt.length, 18); kopf.writeUInt32LE(e.deskriptor ? 0 : roh.length, 22);
    kopf.writeUInt16LE(name.length, 26); kopf.writeUInt16LE(0, 28);
    const teile = [kopf, name, gepackt];
    if (e.deskriptor) {
      const d = Buffer.alloc(16);
      d.writeUInt32LE(0x08074b50, 0); d.writeUInt32LE(0, 4); d.writeUInt32LE(gepackt.length, 8); d.writeUInt32LE(roh.length, 12);
      teile.push(d);
    }
    const z = Buffer.alloc(46);
    z.writeUInt32LE(0x02014b50, 0); z.writeUInt16LE(20, 4); z.writeUInt16LE(20, 6); z.writeUInt16LE(flag, 8); z.writeUInt16LE(nr, 10);
    z.writeUInt32LE(gepackt.length, 20); z.writeUInt32LE(roh.length, 24); z.writeUInt16LE(name.length, 28);
    z.writeUInt32LE(pos, 42);
    zentral.push(z, name);
    const block = Buffer.concat(teile);
    lokal.push(block); pos += block.length;
  }
  const zd = Buffer.concat(zentral), k = Buffer.from(kommentar, 'utf8');
  const ende = Buffer.alloc(22);
  ende.writeUInt32LE(0x06054b50, 0); ende.writeUInt16LE(eintraege.length, 8); ende.writeUInt16LE(eintraege.length, 10);
  ende.writeUInt32LE(zd.length, 12); ende.writeUInt32LE(pos, 16); ende.writeUInt16LE(k.length, 20);
  return Buffer.concat([...lokal, zd, ende, k]);
}
const mappe = blaetter => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><bookViews><workbookView/></bookViews><sheets>'
  + blaetter.map((n, i) => `<sheet name="${n}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('') + '</sheets></workbook>';
const xlsx = (blaetter, opt = {}, zipOpt) => zip([
  { name: '[Content_Types].xml', daten: '<Types/>' },
  { name: opt.pfad ?? 'xl/workbook.xml', daten: opt.xml ?? mappe(blaetter), ...opt },
  { name: 'xl/worksheets/sheet1.xml', daten: '<worksheet/>' },
], zipOpt).toString('base64');
const blaetter = r => r.map(x => x.json.blatt);

// --- die echten Dateien aus dem Durchlauftest ---------------------------------------------------------------
const ECHT = path.join(__dirname, '..', '..', 'Durchlauftest', 'gemini', 'xlsx');
const h4 = fs.readFileSync(path.join(ECHT, 'H4_XL-2026-3015.xlsx')).toString('base64');
const h5 = fs.readFileSync(path.join(ECHT, 'H5_XL-2026-4190.xlsx')).toString('base64');

let r = lauf(item(h4, { dateiname: 'H4_XL-2026-3015.xlsx', datei_id: 'id-h4' }));
ok(r.length === 2, 'H4: zwei Blätter -> zwei Items');
ok(gleich(blaetter(r), ['', 'Asbest']), 'H4: erstes Blatt ohne Namen (wie bisher), zweites heißt „Asbest“');
ok(r.every(x => x.json.blaetter === 2) && r[0].json.blatt_nr === 1 && r[1].json.blatt_nr === 2, 'H4: Blattnummer und Anzahl stehen im Item');
ok(r.every(x => x.binary === BIN), 'H4: jedes Item trägt die Datei für „Excel lesen“');
ok(r.every(x => x.pairedItem && x.pairedItem.item === 0), 'H4: Verknüpfung zeigt auf die Eingangsdatei');
ok(r.every(x => x.json.dateiname === 'H4_XL-2026-3015.xlsx' && x.json.datei_id === 'id-h4'), 'H4: Dateiname und Datei-ID bleiben');
ok(r.every(x => !('excel_b64' in x.json)), 'H4: die Base64-Daten wandern nicht weiter');
ok(r.every(x => x.json.blatt_hinweis === null), 'H4: kein Hinweis');

r = lauf(item(h5, { dateiname: 'H5_XL-2026-4190.xlsx' }));
ok(r.length === 1 && r[0].json.blatt === '' && r[0].json.blaetter === 1 && r[0].json.blatt_hinweis === null, 'H5: ein Blatt -> ein Item, wie bisher');

r = lauf(item(h4, { datei_id: 'a' }), item(h5, { datei_id: 'b' }));
ok(gleich(r.map(x => [x.json.datei_id, x.json.blatt, x.pairedItem.item]), [['a', '', 0], ['a', 'Asbest', 0], ['b', '', 1]]), 'zwei Dateien: Reihenfolge und Verknüpfung je Datei');

// --- Packverfahren -----------------------------------------------------------------------------------------
r = lauf(item(xlsx(['Feststoff', 'Eluat', 'Asbest'], { methode: 'stored' })));
ok(gleich(blaetter(r), ['', 'Eluat', 'Asbest']), 'ungepackt (stored)');
r = lauf(item(xlsx(['Feststoff', 'Eluat', 'Asbest'], { methode: 'fest' })));
ok(gleich(blaetter(r), ['', 'Eluat', 'Asbest']), 'feste Huffman-Tabelle');
for (const level of [1, 6, 9]) {
  r = lauf(item(xlsx(['Feststoff', 'Eluat', 'Asbest'], { level })));
  ok(gleich(blaetter(r), ['', 'Eluat', 'Asbest']), `deflate Stufe ${level}`);
}
r = lauf(item(xlsx(['Feststoff', 'Asbest'], { deskriptor: true })));
ok(gleich(blaetter(r), ['', 'Asbest']), 'Größen erst im Datendeskriptor (Schreiben im Strom)');
r = lauf(item(xlsx(['Feststoff', 'Asbest'], {}, { kommentar: 'erzeugt am 14.12.' })));
ok(gleich(blaetter(r), ['', 'Asbest']), 'ZIP mit Kommentar am Ende');
// Viele Blätter: mehrere Blöcke, weite Rückverweise, lange Wiederholungen
const viele = Array.from({ length: 3000 }, (_, i) => `Blatt ${i} ${(i * 7919 % 9973).toString(36)}${'x'.repeat(i % 5)}`);
for (const level of [1, 9]) {
  r = lauf(item(xlsx(viele, { level })));
  ok(r.length === 3000 && gleich(blaetter(r).slice(1), viele.slice(1)), `3000 Blätter, deflate Stufe ${level}`);
}
// Schlecht packbarer Inhalt: zlib legt dafür ungepackte Blöcke mitten in den Strom
const rauschen = Array.from({ length: 400 }, (_, i) => require('crypto').createHash('sha256').update('b' + i).digest('hex').slice(0, 28));
r = lauf(item(xlsx(rauschen, { level: 9 })));
ok(gleich(blaetter(r).slice(1), rauschen.slice(1)), 'kaum packbare Namen');

// --- Schreibweisen in workbook.xml -------------------------------------------------------------------------
r = lauf(item(xlsx(['Feststoff', 'Größe &amp; Maße', 'A&#228;B', 'C&#x41;D', '&lt;1&gt; &quot;x&quot; &apos;y&apos;'])));
ok(gleich(blaetter(r), ['', 'Größe & Maße', 'AäB', 'CAD', '<1> "x" \'y\'']), 'Umlaute und XML-Zeichen im Blattnamen');
r = lauf(item(xlsx(null, { xml: "<x:workbook xmlns:x='m'><x:sheets><x:sheet sheetId='1' r:id='rId1' name='Eins'/><x:sheet sheetId='2' name='Zwei \"b\"' r:id='rId2'></x:sheet></x:sheets></x:workbook>" })));
ok(gleich(blaetter(r), ['', 'Zwei "b"']), 'Namensraum-Präfix, einfache Anführungszeichen, andere Attributfolge');
r = lauf(item(xlsx(null, { xml: '﻿' + mappe(['Eins', 'Zwei']) })));
ok(gleich(blaetter(r), ['', 'Zwei']), 'BOM am Anfang');
r = lauf(item(xlsx(['Eins', 'Zwei'], { pfad: 'XL/Workbook.xml' })));
ok(gleich(blaetter(r), ['', 'Zwei']), 'Groß-/Kleinschreibung im Pfad');
r = lauf(item(xlsx(null, { xml: '<workbook><definedNames><definedName name="sheet">x</definedName></definedNames><sheets><sheet name="Eins" sheetId="1"/><sheet name="Zwei" sheetId="2" state="hidden"/></sheets></workbook>' })));
ok(gleich(blaetter(r), ['', 'Zwei']), 'ausgeblendetes Blatt wird auch gelesen, andere name-Attribute zählen nicht');
// Base64 mit Zeilenumbrüchen
r = lauf(item(xlsx(['Eins', 'Zwei']).replace(/(.{60})/g, '$1\r\n')));
ok(gleich(blaetter(r), ['', 'Zwei']), 'Base64 mit Zeilenumbrüchen');

// --- nicht lesbar: erstes Blatt wie bisher, dazu ein Hinweis. Nie ein Abbruch. -----------------------------------
const nurErstes = (x, m) => ok(x.length === 1 && x[0].json.blatt === '' && x[0].json.blaetter === null
  && /nur das erste Tabellenblatt/.test(x[0].json.blatt_hinweis ?? '') && x[0].binary === BIN && x[0].pairedItem.item === 0, m);
const xls = Buffer.concat([Buffer.from([0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1]), Buffer.alloc(600)]).toString('base64');
r = lauf(item(xls, { dateiname: 'alt.xls' }));
nurErstes(r, 'altes Format .xls: erstes Blatt, Hinweis');
ok(/\.xls|altes Excel-Format/i.test(r[0].json.blatt_hinweis), '.xls: Hinweis nennt das alte Format');
nurErstes(lauf(item(zip([{ name: 'xl/worksheets/sheet1.xml', daten: '<worksheet/>' }]).toString('base64'))), 'ZIP ohne workbook.xml');
nurErstes(lauf(item(Buffer.from(xlsx(['Eins', 'Zwei']), 'base64').subarray(0, 120).toString('base64'))), 'abgeschnittene Datei');
nurErstes(lauf(item('')), 'leere Datei');
nurErstes(lauf({ json: { dateiname: 'x.xlsx' }, binary: BIN }), 'Base64-Feld fehlt');
nurErstes(lauf(item(xlsx(['Eins', 'Zwei'], { methode: 9 }))), 'unbekanntes Packverfahren');
nurErstes(lauf(item(xlsx(null, { xml: '<workbook><sheets></sheets></workbook>' }))), 'workbook.xml ohne Blätter');
const kaputt = Buffer.from(xlsx(['Eins', 'Zwei'], { level: 9 }), 'base64');
const stelle = kaputt.indexOf('xl/workbook.xml') + 'xl/workbook.xml'.length;
kaputt.fill(0xFF, stelle, stelle + 12);                      // gepackte Daten zerstört
nurErstes(lauf(item(kaputt.toString('base64'))), 'zerstörte gepackte Daten');
r = lauf(item(xls, { datei_id: 'a' }), item(h4, { datei_id: 'b' }));
ok(gleich(r.map(x => [x.json.datei_id, x.json.blatt, x.pairedItem.item]), [['a', '', 0], ['b', '', 1], ['b', 'Asbest', 1]]), 'eine unlesbare Datei hält die anderen nicht auf');

console.log(`\nFEHLER: ${fehler}`);
process.exit(fehler ? 1 : 0);
