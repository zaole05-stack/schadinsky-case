// Tests für den Umbau 14.12.: eine Zeile je beauftragtem Parameter, Probleme je Zeile statt je Bericht.
// Aufruf: node test_umbau.js
const fs = require('fs');
let fehler = 0;
const ok = (c, t) => { console.log((c ? 'ok   ' : 'FEHL ') + t); if (!c) fehler++; };

// ---------- Werte prüfen ----------
const wCode = fs.readFileSync(__dirname + '/werte.js', 'utf8');
const wF = new Function('$input', '$', wCode);
function werte(text, messungen, kopf = {}) {
  const meta = { json: { dateiname: 'G1.pdf', text }, binary: {} };
  const $ = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta };
  return wF({ all: () => [{ json: { output: { ...kopf, messungen } } }] }, $)[0].json;
}
const M = (probe, parameter, wert_roh, einheit = '', extra = {}) => ({ probe, parameter, wert_roh, einheit, ...extra });

const G1_TEXT = [
  'Prüfbericht PB-2026-1104 Projekt 2026-0412',
  'MP-01 Asbest positiv qualitativ',
  'Asbest Faserart Chrysotil qualitativ',
  'Asbest Gehaltsklasse ca. 5–20 Ma.-%',
  'Kuenstliche Mineralfasern (KMF) nicht nachgewiesen qualitativ',
  'MP-02 Asbest positiv qualitativ',
  'Asbest Faserart Amosit qualitativ',
  'Asbest Gehaltsklasse ca. 1–5 Ma.-%',
  'MP-03 Asbest nicht nachgewiesen qualitativ',
  'Blei 18,4 mg/kg',
  'Quecksilber < 0,1 mg/kg',
].join('\n');
const G1_KI = [
  M('MP-01', 'Asbest', 'positiv', 'qualitativ', { befund: 'nachgewiesen' }),
  M('MP-01', 'Asbest Faserart', 'Chrysotil', 'qualitativ'),
  M('MP-01', 'Asbest Gehaltsklasse', 'ca. 5–20', 'Ma.-%'),
  M('MP-01', 'Kuenstliche Mineralfasern (KMF)', 'nicht nachgewiesen', 'qualitativ', { befund: 'nicht_nachgewiesen' }),
  M('MP-02', 'Asbest', 'positiv', 'qualitativ', { befund: 'nachgewiesen' }),
  M('MP-02', 'Asbest Faserart', 'Amosit', 'qualitativ'),
  M('MP-02', 'Asbest Gehaltsklasse', 'ca. 1–5', 'Ma.-%'),
  M('MP-03', 'Asbest', 'nicht nachgewiesen', 'qualitativ', { befund: 'nicht_nachgewiesen' }),
  M('MP-03', 'Blei', '18,4', 'mg/kg'),
  M('MP-03', 'Quecksilber', '< 0,1', 'mg/kg'),
];

let w = werte(G1_TEXT, G1_KI, { projekt_referenz: '2026-0412' });
ok(w.status === 'gelesen', 'W1 G1: Faserart-Zeilen sperren den Bericht nicht (' + w.probleme.join(' | ') + ')');
ok(w.messungen.every(m => Array.isArray(m.probleme)), 'W2 jede Messung hat eine eigene Problemliste');
ok(w.messungen[0].befund_ki === 'nachgewiesen' && w.messungen[3].befund_ki === 'nicht_nachgewiesen', 'W3 Befund der KI wird durchgereicht');

// Ein falscher Wert betrifft nur seine Zeile
w = werte('MP-03 Blei 18,4 mg/kg\nQuecksilber < 0,1 mg/kg\nCadmium 2,0 mg/kg',
  [M('MP-03', 'Blei', '81,4', 'mg/kg'), M('MP-03', 'Quecksilber', '< 0,1', 'mg/kg'), M('MP-03', 'Cadmium', '2,0', 'mg/kg')]);
ok(w.status === 'gelesen', 'W4 ein Wert nicht im Dokument: Bericht bleibt gelesen');
ok(w.messungen[0].probleme.some(p => /steht so nicht/.test(p)) && w.messungen[1].probleme.length === 0, 'W5 nur die falsche Zeile ist markiert');

// Mehr als die Hälfte der Werte nicht im Dokument: falsches Dokument oder Leseausfall -> ganzer Bericht an einen Menschen
w = werte('MP-03 Blei 18,4 mg/kg\nQuecksilber < 0,1 mg/kg',
  [M('MP-03', 'Blei', '99', 'mg/kg'), M('MP-03', 'Quecksilber', '77', 'mg/kg')]);
ok(w.status === 'problem' && w.probleme.some(p => /Mehrzahl|Hälfte/.test(p)), 'W6 überwiegend falsche Werte -> ganzer Bericht Problem');

// Mehrdeutige Zahl: Zeile wird unklar mit Grund, Bericht bleibt gelesen
w = werte('MP-03 Blei 3.100 mg/kg\nQuecksilber 0,5 mg/kg\nCadmium 2,0 mg/kg\nZink 1.4 mg/kg',
  [M('MP-03', 'Blei', '3.100', 'mg/kg'), M('MP-03', 'Quecksilber', '0,5', 'mg/kg'), M('MP-03', 'Cadmium', '2,0', 'mg/kg')]);
ok(w.status === 'gelesen' && w.messungen[0].wert_art === 'unklar' && /mehrdeutig/.test(w.messungen[0].unklar_grund ?? ''), 'W7 mehrdeutige Zahl -> Zeile unklar mit Grund');

// ---------- Zuordnen und eintragen ----------
const zCode = fs.readFileSync(__dirname + '/zuordnen.js', 'utf8');
const BAUAV = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,untersuchung_id,probe_id,labor_id,parameter_code,einheit_soll,bezugsbasis_soll,beauftragt_am
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1001,MP-01,L26-8801-01,asbest,qualitativ,probe,2026-10-08
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1002,MP-01,L26-8801-01,kmf,qualitativ,probe,2026-10-08
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1003,MP-02,L26-8801-02,asbest,qualitativ,probe,2026-10-08
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1004,MP-03,L26-8801-03,asbest,qualitativ,probe,2026-10-08
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1005,MP-03,L26-8801-03,blei,mg/kg,TM,2026-10-08
simuliert,2026-0412,AUF-2026-091,LA-26-8801,UNT-1006,MP-03,L26-8801-03,quecksilber,mg/kg,TM,2026-10-08`;
const [kopf, ...rest] = BAUAV.split('\n');
const rows = rest.map(l => Object.fromEntries(kopf.split(',').map((k, i) => [k, l.split(',')[i]])));
function zuordnen(bericht, alt = []) {
  const quellen = {
    'Dateien wählen': [], 'CSV lesen': [...rows, ...alt].map(json => ({ json })),
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: '2026-0412', id: 'ORD-0412' } }],
    'Werte prüfen': [{ json: bericht }],
  };
  return new Function('$', zCode)(n => ({ all: () => quellen[n], itemMatching: () => null }));
}
const csvLesen = t => {
  const [k, ...z] = t.trim().split('\n');
  const teile = l => { const out = []; let f = '', q = false; for (const c of l) { if (q) { if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
  const kk = teile(k); return z.map(l => Object.fromEntries(teile(l).map((v, i) => [kk[i], v])));
};
const lauf = (text, ki, kopfFelder = { projekt_referenz: '2026-0412', pruefbericht_nr: 'PB-2026-1104' }) => {
  if (!text.includes('PB-2026-1104')) text = 'Prüfbericht PB-2026-1104 Projekt 2026-0412\n' + text;
  const r = werte(text, ki, kopfFelder);
  const out = zuordnen({ ...r, projekt_ordner: '2026-0412' });
  const projekt = out.find(o => o.json.art === 'projekt');
  return { r, out, zeilen: projekt ? csvLesen(projekt.json.csv_voll) : [], datei: projekt ? csvLesen(projekt.json.csv) : [], hinweis: out.find(o => o.json.art === 'problem') };
};

let e = lauf(G1_TEXT, G1_KI);
const z = (probe, code) => e.zeilen.filter(x => x.probe === probe && x.parameter_code === code);
ok(e.zeilen.length === 6, `Z1 G1: genau 6 Zeilen, eine je beauftragtem Parameter (ist ${e.zeilen.length})`);
ok(z('MP-01', 'asbest').length === 1, 'Z2 MP-01 Asbest, Faserart und Gehaltsklasse sind eine Zeile');
const a1 = z('MP-01', 'asbest')[0] ?? {};
ok(a1.wert_roh === 'positiv (Chrysotil, ca. 5–20 Ma.-%)', 'Z3 wert_roh fasst den Originalbefund zusammen: ' + a1.wert_roh);
ok(a1.asbest_befund === 'nachgewiesen' && a1.faserart === 'Chrysotil' && a1.status === 'vollstaendig', 'Z4 Befund nachgewiesen, Faserart Chrysotil, vollständig');
ok(a1.gehaltsklasse === 'ca. 5–20 Ma.-%', 'Z5 Gehaltsklasse aus der Zusatzzeile: ' + a1.gehaltsklasse);
ok(z('MP-03', 'asbest')[0]?.asbest_befund === 'nicht_nachgewiesen', 'Z6 MP-03 nicht nachgewiesen');
ok(z('MP-03', 'blei')[0]?.wert_zahl === '18.4' && z('MP-03', 'blei')[0]?.einheit === 'mg/kg', 'Z7 Blei behält Zahl und Einheit');
ok(z('MP-01', 'kmf')[0]?.status === 'vollstaendig' && z('MP-01', 'kmf')[0]?.asbest_befund === '', 'Z8 KMF eigene Zeile, kein Asbest-Befund');
ok(e.zeilen.every(x => x.status === 'vollstaendig') && !e.hinweis, 'Z9 G1 komplett ohne Klärung und ohne Hinweis-Mail');

// Widerspruch im Dokument: Hauptwert negativ, aber Faserart genannt -> Klärung, nie still eintragen
e = lauf('MP-01 Asbest nicht nachgewiesen\nAsbest Faserart Chrysotil',
  [M('MP-01', 'Asbest', 'nicht nachgewiesen'), M('MP-01', 'Asbest Faserart', 'Chrysotil')]);
let a = e.zeilen.find(x => x.probe === 'MP-01' && x.parameter_code === 'asbest') ?? {};
ok(a.status === 'klaerung' && a.asbest_befund === 'unklar' && /Widerspruch/.test(a.klaerung_grund), 'Z10 negativ + Faserart -> Klärung Widerspruch: ' + a.klaerung_grund);

// KI und Code widersprechen sich -> Klärung
e = lauf('MP-01 Asbest positiv', [M('MP-01', 'Asbest', 'positiv', '', { befund: 'nicht_nachgewiesen' })]);
a = e.zeilen.find(x => x.probe === 'MP-01' && x.parameter_code === 'asbest') ?? {};
ok(a.status === 'klaerung' && /KI/.test(a.klaerung_grund), 'Z11 KI-Befund widerspricht dem Text -> Klärung: ' + a.klaerung_grund);

// Code kann den Text nicht deuten, die KI schon -> Vorschlag der KI steht im Grund, Mensch bestätigt
e = lauf('MP-01 Asbest siehe Anlage 3', [M('MP-01', 'Asbest', 'siehe Anlage 3', '', { befund: 'nachgewiesen' })]);
a = e.zeilen.find(x => x.probe === 'MP-01' && x.parameter_code === 'asbest') ?? {};
ok(e.r.status === 'gelesen', 'Z12 undeutbarer Wert sperrt den Bericht nicht');
ok(a.status === 'klaerung' && /KI schlägt nachgewiesen vor/.test(a.klaerung_grund), 'Z13 Vorschlag der KI in klaerung_grund: ' + a.klaerung_grund);

// 14.12. abends: Ein Fasername hinter einer Verneinung ist kein Nachweis („Chrysotil: negativ“ wurde still „nachgewiesen“).
// Der Code deutet solche Texte nicht selbst, die Zeile geht in die Klärung, egal was die KI dazu sagt.
const asbestZeile = (wert, befundKi) => {
  const r = lauf('MP-01 Asbest ' + wert, [M('MP-01', 'Asbest', wert, '', befundKi ? { befund: befundKi } : {})]);
  return { ...(r.zeilen.find(x => x.probe === 'MP-01' && x.parameter_code === 'asbest') ?? {}), hinweis: r.hinweis };
};
for (const wert of ['Chrysotil: negativ', 'kein Chrysotil', 'Chrysotil nicht nachgewiesen', 'frei von Chrysotil', 'ohne Amosit'])
  for (const befundKi of [null, 'unklar', 'nachgewiesen', 'nicht_nachgewiesen']) {
    a = asbestZeile(wert, befundKi);
    ok(a.status === 'klaerung' && a.asbest_befund === 'unklar' && !!a.hinweis,
      `Z18 „${wert}“, KI sagt ${befundKi}: Klärung mit Hinweis-Mail, nie still (ist ${a.asbest_befund}/${a.status})`);
  }
// Grenze der Änderung: Fasername ohne Verneinung bleibt ein Nachweis, „kein … nachgewiesen“ mit Fasername bleibt Klärung
a = asbestZeile('Chrysotil');
ok(a.asbest_befund === 'nachgewiesen' && a.status === 'vollstaendig', 'Z19 Fasername ohne Verneinung bleibt nachgewiesen: ' + a.asbest_befund + '/' + a.status);
a = asbestZeile('kein Chrysotil nachgewiesen');
ok(a.status === 'klaerung' && a.asbest_befund === 'unklar', 'Z20 „kein Chrysotil nachgewiesen“ bleibt Klärung (wird nicht still „nicht nachgewiesen“): ' + a.asbest_befund + '/' + a.status);
// Umgekehrte Richtung: Hauptwert beginnt mit „nicht nachgewiesen“ oder „negativ“, nennt danach aber einen Nachweis
for (const wert of ['nicht nachgewiesen (Putz); nachgewiesen (Spachtel)', 'negativ (Putz), positiv (Kleber)'])
  for (const befundKi of [null, 'nicht_nachgewiesen']) {
    a = asbestZeile(wert, befundKi);
    ok(a.status === 'klaerung' && a.asbest_befund === 'unklar' && /Widerspruch/.test(a.klaerung_grund ?? ''),
      `Z21 „${wert}“, KI sagt ${befundKi}: Widerspruch -> Klärung (ist ${a.asbest_befund}/${a.status})`);
  }
a = asbestZeile('nicht nachgewiesen (Nachweisgrenze 0,1 Ma.-%)');
ok(a.asbest_befund === 'nicht_nachgewiesen' && a.status === 'vollstaendig', 'Z22 „nicht nachgewiesen“ mit Zusatz ohne Nachweis bleibt nicht_nachgewiesen: ' + a.asbest_befund + '/' + a.status);

// Text-Weg: „KI liest Bericht“ bricht ab und liefert nur eine Fehlermeldung (Knoten läuft mit „bei Fehler weiter“).
// Daraus wird ein Problemfall mit klarem Grund, nicht nur „Keine Messwerte erkannt“.
{
  const meta = { json: { dateiname: 'G1.csv', text: G1_TEXT }, binary: {} };
  const $w = n => n === 'KI wählen' ? { first: () => ({ json: { ki: 'claude' } }) } : { itemMatching: () => meta };
  for (const [fehlerFeld, name] of [['Failed to parse. Text: "{\\"messungen\\": [{\\"probe\\": \\"MP-01\\"" ' + 'x'.repeat(400), 'Text'], [{ message: 'Request timed out' }, 'Objekt']]) {
    const r = wF({ all: () => [{ json: { error: fehlerFeld } }] }, $w)[0].json;
    ok(r.status === 'problem' && /^Antwort der KI nicht lesbar/.test(r.probleme[0] ?? ''), `W8 Fehler aus dem KI-Schritt (${name}) -> Problemfall mit Grund: ` + (r.probleme[0] ?? '').slice(0, 80));
    ok((r.probleme[0] ?? '').length < 220 && r.messungen.length === 0, `W9 Fehlermeldung (${name}) gekürzt, keine Werte verwendet (Länge ${(r.probleme[0] ?? '').length})`);
  }
  const r = wF({ all: () => [{ json: { output: { messungen: G1_KI }, error: 'alt' } }] }, $w)[0].json;
  ok(r.status === 'gelesen', 'W10 mit Antwort der KI zählt die Antwort, nicht das Fehlerfeld');
}

// Kette: Was „Zuordnen“ zu Asbest und Doppelungen meldet, stuft „Bewertung anhängen“ immer mindestens „hoch“ ein,
// auch wenn die KI „niedrig“ sagt oder ausfällt. Geprüft mit den echten Texten, damit beide Dateien zusammenpassen.
{
  const bF = new Function('$input', '$', fs.readFileSync(__dirname + '/bewertung.js', 'utf8'));
  const niedrig = { dringlichkeit: 'niedrig', zusammenfassung: '', bewertungen: [] };
  const stufe = (probleme, ausgabe) => bF({ all: () => [{ json: ausgabe }] }, () => ({ itemMatching: () => ({ json: { probleme }, binary: {} }) }))[0].json.dringlichkeit;
  const faelle = [
    ['Widerspruch im Bericht', lauf('MP-01 Asbest nicht nachgewiesen\nAsbest Faserart Chrysotil', [M('MP-01', 'Asbest', 'nicht nachgewiesen'), M('MP-01', 'Asbest Faserart', 'Chrysotil')]).hinweis],
    ['KI gegen Text', lauf('MP-01 Asbest positiv', [M('MP-01', 'Asbest', 'positiv', '', { befund: 'nicht_nachgewiesen' })]).hinweis],
    ['Befund unklar', lauf('MP-01 Asbest Chrysotil: negativ', [M('MP-01', 'Asbest', 'Chrysotil: negativ')]).hinweis],
  ];
  const erst = zuordnen({ ...werte('Prüfbericht PB-D1 Projekt 2026-0412\nMP-03 Blei 18,4 mg/kg', [M('MP-03', 'Blei', '18,4', 'mg/kg')], { projekt_referenz: '2026-0412', pruefbericht_nr: 'PB-D1' }), projekt_ordner: '2026-0412' });
  const zweit = zuordnen({ ...werte('Prüfbericht PB-D2 Projekt 2026-0412\nMP-03 Blei 19,9 mg/kg', [M('MP-03', 'Blei', '19,9', 'mg/kg')], { projekt_referenz: '2026-0412', pruefbericht_nr: 'PB-D2' }), projekt_ordner: '2026-0412' },
    csvLesen(erst.find(o => o.json.art === 'projekt').json.csv_voll));
  faelle.push(['Doppelung', zweit.find(o => o.json.art === 'problem')]);
  for (const [name, hinweis] of faelle) {
    const probleme = hinweis?.json.probleme ?? [];
    ok(probleme.length > 0 && stufe(probleme, { output: niedrig }) === 'hoch', `B1 ${name}: KI sagt niedrig -> hoch (${probleme.join(' | ').slice(0, 90)})`);
    ok(probleme.length > 0 && stufe(probleme, { error: 'timeout' }) === 'hoch', `B2 ${name}: KI fällt aus -> hoch statt unklar`);
  }
}

// Ein falscher Wert: nur diese Zeile Klärung, die anderen werden eingetragen
e = lauf('MP-03 Asbest nicht nachgewiesen\nBlei 18,4 mg/kg\nQuecksilber < 0,1 mg/kg',
  [M('MP-03', 'Asbest', 'nicht nachgewiesen'), M('MP-03', 'Blei', '81,4', 'mg/kg'), M('MP-03', 'Quecksilber', '< 0,1', 'mg/kg')]);
const blei = e.zeilen.find(x => x.parameter_code === 'blei') ?? {};
ok(blei.status === 'klaerung' && /steht so nicht/.test(blei.klaerung_grund), 'Z14 falscher Wert -> nur diese Zeile Klärung');
ok(e.zeilen.find(x => x.parameter_code === 'quecksilber')?.status === 'vollstaendig', 'Z15 übrige Zeilen vollständig');
ok(e.hinweis?.json.eingetragen === true, 'Z16 Hinweis-Mail, Bericht trotzdem eingetragen');

// Mehrdeutige Zahl allein -> Zeile Klärung „nicht eindeutig lesbar“
e = lauf('MP-03 Blei 3.100 mg/kg\nQuecksilber 0,5 mg/kg\nZink 1.4 mg/kg',
  [M('MP-03', 'Blei', '3.100', 'mg/kg'), M('MP-03', 'Quecksilber', '0,5', 'mg/kg')]);
ok(/nicht eindeutig lesbar/.test(e.zeilen.find(x => x.parameter_code === 'blei')?.klaerung_grund ?? ''), 'Z17 mehrdeutige Zahl -> Klärung je Zeile');

// ---------- Ausgabe-Datei (14.12., Vorgabe Ole: 8 Spalten; 14.12. abends: dazu einheit, status, klaerung_grund) ----------
// Die ersten 8 Spalten bleiben an ihrem Platz. Hinten hängen Einheit, Status und Klärungsgrund, damit eine Klärung
// den nächsten Lauf übersteht. Die volle Zeile (mit Version usw.) bleibt in csv_voll für Mail und Tests.
// 15.12.: Die Datei hat Flos Format (27 Spalten, Muster 2026-0043_laborwerte_Muster_Ole.csv). Mehr dazu in test_flo_format.js.
const SPALTEN_DATEI = 'projekt_id,labor_auftragsnummer,probe,pruefbericht_nr,labor,labornummer,parameter_code,wert_roh,wert_art,wert_zahl,einheit,asbest_befund,faserart,gehaltsklasse,medium_labor,bezug,bg,verfahren_labor,seite,pruefbericht_datum,eingang,datei,version,ersetzt_pruefbericht_nr,bericht_status,status,klaerung_grund';
e = lauf(G1_TEXT, G1_KI);
const projektOut = e.out.find(o => o.json.art === 'projekt').json;
ok(projektOut.csv.split('\n')[0] === SPALTEN_DATEI, 'A1 Datei hat Flos 27 Spalten: ' + projektOut.csv.split('\n')[0]);
const d1 = e.datei.find(x => x.probe === 'MP-01' && x.parameter_code === 'asbest') ?? {};
ok(d1.wert_roh === 'positiv (Chrysotil, ca. 5–20 Ma.-%)' && d1.asbest_befund === 'nachgewiesen' && d1.datei === 'G1.pdf' && d1.pruefbericht_nr === 'PB-2026-1104',
  'A2 Asbest-Zeile in der Datei: ' + JSON.stringify(d1));
ok(!projektOut.csv.includes(';'), 'A3 kein Semikolon in der Datei (Excel mit deutscher Einstellung trennt dort)');
// Nicht beauftragter Parameter: ohne Code wäre in der Datei nicht zu sehen, welcher Stoff es ist -> Name aus dem Bericht
e = lauf('MP-03 Blei 18,4 mg/kg\nZink 40 mg/kg', [M('MP-03', 'Blei', '18,4', 'mg/kg'), M('MP-03', 'Zink', '40', 'mg/kg')]);
ok(e.datei.some(x => x.probe === 'MP-03' && x.parameter_code === 'Zink' && x.wert_roh === '40'), 'A4 nicht beauftragt: parameter_code trägt den Namen aus dem Bericht');
// Wiedereinlesen der 8-Spalten-Datei: gleicher Bericht noch einmal -> gleiche Zeilen, „ausstehend“ wird nicht verdoppelt
const nurBlei = ['MP-03 Blei 18,4 mg/kg', [M('MP-03', 'Blei', '18,4', 'mg/kg')]];
const r1 = werte('Prüfbericht PB-2026-1104 Projekt 2026-0412\n' + nurBlei[0], nurBlei[1], { projekt_referenz: '2026-0412', pruefbericht_nr: 'PB-2026-1104' });
const lauf1 = zuordnen({ ...r1, projekt_ordner: '2026-0412' }).find(o => o.json.art === 'projekt').json;
const lauf2 = zuordnen({ ...r1, projekt_ordner: '2026-0412' }, csvLesen(lauf1.csv)).find(o => o.json.art === 'projekt').json;
ok(csvLesen(lauf2.csv).length === csvLesen(lauf1.csv).length && lauf2.ausstehend === lauf1.ausstehend,
  `A5 zweiter Lauf auf 8-Spalten-Datei: ${csvLesen(lauf1.csv).length} -> ${csvLesen(lauf2.csv).length} Zeilen, ausstehend ${lauf1.ausstehend} -> ${lauf2.ausstehend}`);
// Wert aus einem anderen Bericht steht schon in der 8-Spalten-Datei -> Dublette erkannt (über parameter_code)
const alt8 = [{ projekt_id: '2026-0412', pruefbericht_nr: 'PB-ALT', labor_auftragsnummer: 'X', probe: 'MP-03', parameter_code: 'blei', wert_roh: '9,9', asbest_befund: '', datei: 'alt.pdf' }];
const dub = csvLesen(zuordnen({ ...r1, projekt_ordner: '2026-0412' }, alt8).find(o => o.json.art === 'projekt').json.csv_voll)
  .find(x => x.pruefbericht_nr === 'PB-2026-1104' && x.parameter_code === 'blei') ?? {};
ok(dub.status === 'klaerung' && /doppelt zu Bericht PB-ALT/.test(dub.klaerung_grund), 'A6 Dublette gegen 8-Spalten-Zeile erkannt: ' + dub.klaerung_grund);

// ---------- Status, Klärungsgrund und Einheit stehen in der Datei (14.12. abends) ----------
// Vorher: Die Datei hatte keinen Status. Beim nächsten Lauf wurde jede Zeile mit Wert „vollstaendig“, die Klärung war weg.
const ber = (nr, zeilen, ki) => ({ ...werte(`Prüfbericht ${nr} Projekt 2026-0412\n${zeilen}`, ki, { projekt_referenz: '2026-0412', pruefbericht_nr: nr }),
  projekt_ordner: '2026-0412', datei: nr + '.pdf' });
const projektVon = out => out.find(o => o.json.art === 'projekt').json;
// A7 Nicht beauftragter Wert: Status, Grund und Einheit stehen in der gespeicherten Datei
const B1 = ber('PB-B1', 'MP-03 Blei 18,4 mg/kg\nZink 40 mg/kg', [M('MP-03', 'Blei', '18,4', 'mg/kg'), M('MP-03', 'Zink', '40', 'mg/kg')]);
const p1 = projektVon(zuordnen(B1));
const zink1 = csvLesen(p1.csv).find(x => x.parameter_code === 'Zink') ?? {};
ok(zink1.status === 'klaerung' && zink1.klaerung_grund === 'nicht beauftragt' && zink1.einheit === 'mg/kg', 'A7 Klärung mit Grund und Einheit in der Datei: ' + JSON.stringify(zink1));
ok(csvLesen(p1.csv).find(x => x.parameter_code === 'blei')?.status === 'vollstaendig'
  && csvLesen(p1.csv).filter(x => x.wert_roh === '').every(x => x.status === 'ausstehend'), 'A8 Datei nennt auch vollstaendig und ausstehend');
// A9 Ein weiterer Bericht kommt, die Datei wird wieder eingelesen: Die Klärung bleibt stehen
const B2 = ber('PB-B2', 'MP-03 Quecksilber < 0,1 mg/kg', [M('MP-03', 'Quecksilber', '< 0,1', 'mg/kg')]);
const p2 = projektVon(zuordnen(B2, csvLesen(p1.csv)));
const zink2 = csvLesen(p2.csv).find(x => x.parameter_code === 'Zink') ?? {};
ok(zink2.status === 'klaerung' && zink2.klaerung_grund === 'nicht beauftragt' && p2.klaerung === 1, `A9 Klärung übersteht den nächsten Lauf: ${zink2.status}/${zink2.klaerung_grund}, Zähler ${p2.klaerung}`);
// A10 Zwei Berichte widersprechen sich bei Asbest (wie G1 nach G2, Lauf 46): Die zweite Zeile ist Klärung
// und bleibt es, auch wenn danach ein dritter Bericht kommt und die Datei wieder eingelesen wird.
const N1 = ber('PB-N1', 'MP-03 Asbest nicht nachgewiesen', [M('MP-03', 'Asbest', 'nicht nachgewiesen')]);
const N2 = ber('PB-N2', 'MP-03 Asbest positiv', [M('MP-03', 'Asbest', 'positiv')]);
const N3 = ber('PB-N3', 'MP-03 Blei 18,4 mg/kg', [M('MP-03', 'Blei', '18,4', 'mg/kg')]);
const q2 = projektVon(zuordnen(N2, csvLesen(projektVon(zuordnen(N1)).csv)));
const asb = (p, nr) => csvLesen(p.csv).find(x => x.probe === 'MP-03' && x.parameter_code === 'asbest' && x.pruefbericht_nr === nr) ?? {};
ok(asb(q2, 'PB-N2').status === 'klaerung' && asb(q2, 'PB-N2').klaerung_grund === 'doppelt zu Bericht PB-N1', 'A10 Asbest-Widerspruch steht als Klärung in der Datei: ' + JSON.stringify(asb(q2, 'PB-N2')));
const q3 = projektVon(zuordnen(N3, csvLesen(q2.csv)));
ok(asb(q3, 'PB-N2').status === 'klaerung' && asb(q3, 'PB-N2').klaerung_grund === 'doppelt zu Bericht PB-N1' && q3.klaerung === 1,
  `A11 nach dem dritten Lauf weiter Klärung: ${asb(q3, 'PB-N2').status}, Zähler ${q3.klaerung}`);
ok(asb(q3, 'PB-N1').status === 'vollstaendig' && asb(q3, 'PB-N1').asbest_befund === 'nicht_nachgewiesen', 'A12 die erste Zeile bleibt unverändert stehen');
// A13 Einheit übersteht das Wiedereinlesen
ok(csvLesen(q3.csv).find(x => x.parameter_code === 'blei')?.einheit === 'mg/kg'
  && csvLesen(projektVon(zuordnen(N1, csvLesen(q3.csv))).csv).find(x => x.parameter_code === 'blei')?.einheit === 'mg/kg', 'A13 Einheit steht nach dem nächsten Lauf noch in der Datei');
// A14 Zeile mit Wert, aber leerem Status (von Hand geleert): gilt als vollständig, nicht als „kein Status“
const leer = [{ projekt_id: '2026-0412', pruefbericht_nr: 'PB-ALT', labor_auftragsnummer: 'X', probe: 'MP-03', parameter_code: 'quecksilber', wert_roh: '0,2',
  asbest_befund: '', datei: 'alt.pdf', einheit: 'mg/kg', status: '', klaerung_grund: '' }];
ok(csvLesen(projektVon(zuordnen(N3, leer)).csv).find(x => x.pruefbericht_nr === 'PB-ALT')?.status === 'vollstaendig', 'A14 leerer Status mit Wert -> vollstaendig');
// A15 Kette bis „Abschluss prüfen“ (Fall 0412 nach Lauf 46): Die Klärungen stehen nur noch in der Datei,
// ein neuer Bericht füllt den letzten offenen Wert. Dann steht nichts mehr aus, aber die Klärungen sind offen -> keine Merkdatei.
// Mit der alten 8-Spalten-Datei wären die Klärungs-Zeilen hier „vollstaendig“ geworden und die Merkdatei wäre entstanden.
const aCode = fs.readFileSync(__dirname + '/abschluss.js', 'utf8');
const abschluss = out => new Function('$input', '$', aCode)({ all: () => [] },
  n => ({ all: () => n === 'Zuordnen und eintragen' ? out : [] }));
const ohneQ = G1_TEXT.split('\n').slice(1).filter(l => !/Quecksilber/.test(l)).join('\n');
const kiOhneQ = G1_KI.filter(m => m.parameter !== 'Quecksilber');
const V2 = ber('PB-V2', ohneQ, kiOhneQ);
const V1 = ber('PB-V1', ohneQ, kiOhneQ);
const V3 = ber('PB-V3', 'MP-03 Quecksilber < 0,1 mg/kg', [M('MP-03', 'Quecksilber', '< 0,1', 'mg/kg')]);
const s1 = projektVon(zuordnen(V2));
const s2 = projektVon(zuordnen(V1, csvLesen(s1.csv)));
const out3 = zuordnen(V3, csvLesen(s2.csv));
const s3 = projektVon(out3);
ok(s1.ausstehend === 1 && s2.klaerung > 0, `A15a Vorlauf: 1 ausstehend nach V2 (${s1.ausstehend}), Klärungen nach V1 (${s2.klaerung})`);
ok(s3.ausstehend === 0 && s3.klaerung === s2.klaerung, `A15b nach V3: nichts aussteht (${s3.ausstehend}), Klärungen aus der Datei bleiben (${s2.klaerung} -> ${s3.klaerung})`);
ok(abschluss(out3).length === 0, 'A15c keine Merkdatei, solange Klärungen aus der Datei offen sind: ' + JSON.stringify(abschluss(out3).map(x => x.json.projektnummer)));
console.log('FEHLER:', fehler);
process.exitCode = fehler ? 1 : 0;
