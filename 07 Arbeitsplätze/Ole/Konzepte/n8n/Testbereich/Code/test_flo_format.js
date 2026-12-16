// Test: Die Datei im Projektordner hat genau Flos Format (Muster 2026-0043_laborwerte_Muster_Ole.csv, 15.12.).
// node test_flo_format.js
const fs = require('fs');
const code = fs.readFileSync(__dirname + '/zuordnen.js', 'utf8');
const FLO = 'projekt_id,labor_auftragsnummer,probe,pruefbericht_nr,labor,labornummer,parameter_code,wert_roh,wert_art,wert_zahl,einheit,asbest_befund,faserart,gehaltsklasse,medium_labor,bezug,bg,verfahren_labor,seite,pruefbericht_datum,eingang,datei,version,ersetzt_pruefbericht_nr,bericht_status,status,klaerung_grund';
const bauav = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,untersuchung_id,probe_id,labor_id,parameter_code,einheit_soll,bezugsbasis_soll,beauftragt_am
simuliert,F00-SIM,SIM-A-001,SIM-LA-A,SIM-U-001,P-030,SIM-LAB-A,asbest,qualitativ,probe,2026-11-19
simuliert,F00-SIM,SIM-A-001,SIM-LA-A,SIM-U-002,P-031,SIM-LAB-A,asbest,qualitativ,probe,2026-11-19
simuliert,F00-SIM,SIM-A-001,SIM-LA-B,SIM-U-003,P-034,SIM-LAB-B,pak_16,mg/kg,,2026-11-19`;
const [kopf, ...rest] = bauav.split('\n');
const auftraege = rest.map(l => Object.fromEntries(kopf.split(',').map((k, i) => [k, l.split(',')[i]])));
const m = (probe, parameter, wert_roh, wert_art, o = {}) => ({ probe, parameter, wert_roh, wert_art, einheit: '–', wert_zahl: null,
  labornummer: 'L1', seite: 2, medium_labor: 'feststoff', verfahren_labor: 'REM/EDX', befund_ki: null, ...o });
const bericht = o => ({ json: { status: 'gelesen', probleme: [], ki: 'claude', labor_auftragsnummer: 'EXT-1', pruefbericht_nr: 'PB-1',
  labor: 'Labor A', datei: 'A.pdf', eingang: '2026-12-14T22:17:59Z', pruefbericht_datum: '2026-12-09', projekt_ordner: 'F00-SIM',
  messungen: [m('P-030', 'Asbest', 'nachgewiesen (Chrysotil)', 'positiv'), m('P-031', 'Asbest', 'nicht nachgewiesen', 'negativ'),
    m('P-034', 'PAK (EPA 16)', '3,1', 'zahl', { einheit: 'mg/kg', wert_zahl: 3.1 })], ...o } });
function lauf(berichte, bisher = []) {
  const q = {
    'Dateien wählen': [], 'CSV lesen': [...auftraege, ...bisher].map(json => ({ json })),
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: 'F00-SIM', id: 'ORD-F00' } }],
    'Werte prüfen': berichte,
  };
  return new Function('$', code)(n => ({ all: () => q[n], itemMatching: () => null }));
}
const lies = t => {
  const z = []; let f = '', r = [], s = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (s) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') s = false; else f += c; }
    else if (c === '"') s = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f); z.push(r); r = []; f = ''; } else f += c; }
  const [k, ...d] = z; return d.map(x => Object.fromEntries(k.map((n, i) => [n, x[i]])));
};
let fehler = 0;
const ok = (c, t) => { if (!c) { fehler++; console.log('FEHLER:', t); } };
const datei = out => out.find(o => o.json.art === 'projekt').json.csv;

// F1 Kopfzeile genau wie bei Flo (27 Spalten, gleiche Reihenfolge)
let out = lauf([bericht()]);
ok(datei(out).split('\n')[0] === FLO, 'F1 Kopfzeile: ' + datei(out).split('\n')[0]);
let z = lies(datei(out));
const asb = p => z.find(x => x.probe === p && x.parameter_code === 'asbest') ?? {};
// F2 Asbest qualitativ, ohne Einheit, Bericht gültig
ok(asb('P-030').wert_art === 'qualitativ' && asb('P-031').wert_art === 'qualitativ', 'F2 wert_art qualitativ: ' + asb('P-030').wert_art + '/' + asb('P-031').wert_art);
ok(asb('P-030').einheit === '', 'F2 einheit leer statt „–“: ' + asb('P-030').einheit);
ok(asb('P-030').bericht_status === 'gueltig' && asb('P-030').ersetzt_pruefbericht_nr === '', 'F2 bericht_status gueltig: ' + asb('P-030').bericht_status);
// F3 Zahl -> quantitativ
const pak = z.find(x => x.parameter_code === 'pak_16') ?? {};
ok(pak.wert_art === 'quantitativ' && pak.einheit === 'mg/kg', 'F3 Zahl quantitativ: ' + pak.wert_art + ' ' + pak.einheit);
// F4 eingang nur als Datum (Berlin)
ok(asb('P-030').eingang === '2026-12-14', 'F4 eingang als Datum: ' + asb('P-030').eingang);
z = lies(datei(lauf([bericht({ eingang: '2026-12-14T23:30:00Z' })])));
ok(asb('P-030').eingang === '2026-12-15', 'F4 nach Mitternacht Berliner Zeit: ' + asb('P-030').eingang);
// F5 Korrekturbericht nennt den ersetzten Bericht
const v1 = lies(datei(lauf([bericht()])));
z = lies(datei(lauf([bericht({ pruefbericht_nr: 'PB-2', ersetzt_bericht: 'PB-1' })], v1)));
ok(asb('P-030').ersetzt_pruefbericht_nr === 'PB-1' && asb('P-030').version === '2' && asb('P-030').bericht_status === 'gueltig',
  'F5 Korrektur: ersetzt ' + asb('P-030').ersetzt_pruefbericht_nr + ', Version ' + asb('P-030').version);
// F6 Zweiter Lauf auf der eigenen Datei: nichts verdoppelt, Werte gleich
const eins = datei(lauf([bericht()]));
const zwei = datei(lauf([bericht()], lies(eins)));
ok(zwei === eins, 'F6 zweiter Lauf ändert die Datei nicht:\n' + eins + '\n---\n' + zwei);
// F7 nicht bestimmt -> wert_art leer (weder qualitativ noch quantitativ)
z = lies(datei(lauf([bericht({ messungen: [m('P-034', 'PAK (EPA 16)', 'n.b.', 'nicht_bestimmt', { einheit: 'mg/kg' })] })])));
ok((z.find(x => x.parameter_code === 'pak_16') ?? {}).wert_art === '', 'F7 nicht bestimmt -> leer');
// F8 interne volle Zeile bleibt unverändert (csv_voll mit eigenen Werten)
ok(out.find(o => o.json.art === 'projekt').json.csv_voll.includes(',positiv,'), 'F8 csv_voll behält wert_art positiv');

// F9 (15.12., Flos Muster): keine Zeilen „ausstehend“ in der Datei. Flo bildet offene Proben selbst aus seinen Aufträgen.
out = lauf([bericht({ messungen: [m('P-030', 'Asbest', 'nachgewiesen (Chrysotil)', 'positiv')] })]);
const pj = out.find(o => o.json.art === 'projekt').json;
ok(!lies(pj.csv).some(x => x.status === 'ausstehend'), 'F9 Datei ohne ausstehend-Zeilen:\n' + pj.csv);
ok(pj.ausstehend === 2 && pj.csv_voll.includes(',ausstehend,'), 'F9 Zähler und csv_voll behalten ausstehend: ' + pj.ausstehend);
// F10 (Muster 2026-0047, P-072): Asbest als Zahl mit Faserart, KI sagt nachgewiesen -> nachgewiesen, vollstaendig
const zahl = o => m('P-030', 'Asbest', '250', 'zahl', { einheit: 'mg/kg', wert_zahl: 250, faserart: 'Chrysotil', befund_ki: 'nachgewiesen', ...o });
z = lies(datei(lauf([bericht({ messungen: [zahl()] })])));
ok(asb('P-030').asbest_befund === 'nachgewiesen' && asb('P-030').status === 'vollstaendig' && asb('P-030').wert_art === 'quantitativ'
  && asb('P-030').wert_zahl === '250' && asb('P-030').einheit === 'mg/kg', 'F10 Zahl + Faser + KI: ' + JSON.stringify(asb('P-030')));
// F11 Gegenproben: ohne KI-Zustimmung, ohne Faserart oder bei 0 bleibt es Klärung
for (const [name, o] of [['ohne KI', { befund_ki: null }], ['KI unklar', { befund_ki: 'unklar' }], ['ohne Faser', { faserart: null }],
  ['Null', { wert_roh: '0', wert_zahl: 0 }], ['KI verneint', { befund_ki: 'nicht_nachgewiesen' }]]) {
  z = lies(datei(lauf([bericht({ messungen: [zahl(o)] })])));
  ok(asb('P-030').status === 'klaerung' && asb('P-030').asbest_befund !== 'nachgewiesen', 'F11 ' + name + ' bleibt Klärung: ' + asb('P-030').status + '/' + asb('P-030').asbest_befund);
}

// F12 (15.12., Vorgabe Ole): Die Ausgabe heißt wie Flos Datei „laborwerte.csv“, damit in laborberichte nur eine CSV liegt.
ok(lauf([bericht()]).find(o => o.json.art === 'projekt').json.datei_name === 'laborwerte.csv', 'F12 Dateiname laborwerte.csv');
// F13 Flos vorhandene Datei (echte F00-SIM laborwerte.csv, mit BOM wie aus OneDrive) wird fortgeschrieben, seine Zeilen bleiben Zeichen für Zeichen gleich
const FLO_DATEI = "projekt_id,labor_auftragsnummer,probe,pruefbericht_nr,labor,labornummer,parameter_code,wert_roh,wert_art,wert_zahl,einheit,asbest_befund,faserart,gehaltsklasse,medium_labor,bezug,bg,verfahren_labor,seite,pruefbericht_datum,eingang,datei,version,ersetzt_pruefbericht_nr,bericht_status,status,klaerung_grund\nF00-SIM,EXT-F00-A,P-030,PB-F00-A,Prüflabor Schule (Simulation),L-F00-1,asbest,nicht nachgewiesen,qualitativ,,,nicht_nachgewiesen,,,feststoff,,,REM/EDX,2,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,\nF00-SIM,EXT-F00-A,P-031,PB-F00-A,Prüflabor Schule (Simulation),L-F00-2,asbest,nachgewiesen (Chrysotil),qualitativ,,,nachgewiesen,Chrysotil,ca. 1–5 Ma.-%,feststoff,,,REM/EDX,2,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,\nF00-SIM,EXT-F00-A,P-032,PB-F00-A,Prüflabor Schule (Simulation),L-F00-3,asbest,nicht nachgewiesen,qualitativ,,,nicht_nachgewiesen,,,feststoff,,,REM/EDX,2,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,\nF00-SIM,EXT-F00-A,P-113,PB-F00-A,Prüflabor Schule (Simulation),L-F00-4,asbest,nachgewiesen (Chrysotil),qualitativ,,,nachgewiesen,Chrysotil,ca. 1–5 Ma.-%,feststoff,,,REM/EDX,2,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,\nF00-SIM,EXT-F00-A,P-110,PB-F00-A,Prüflabor Schule (Simulation),L-F00-5,asbest,positiv – Aktinolit,qualitativ,,,nachgewiesen,Aktinolit,,feststoff,,,REM/EDX,3,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,\nF00-SIM,EXT-F00-A,P-035,PB-F00-A,Prüflabor Schule (Simulation),L-F00-6,asbest,nicht nachgewiesen,qualitativ,,,nicht_nachgewiesen,,,feststoff,,,REM/EDX,3,2026-12-09,2026-12-10,SIM_F00_A.pdf,1,,gueltig,vollstaendig,";
const floZeilen = lies(FLO_DATEI + '\n').map(o => Object.fromEntries(Object.entries(o).map(([k, v], i) => [i ? k : '\uFEFF' + k, v])));
const neuDatei = datei(lauf([bericht({ messungen: [m('P-034', 'PAK (EPA 16)', '3,1', 'zahl', { einheit: 'mg/kg', wert_zahl: 3.1 })] })], floZeilen));
const neuText = neuDatei.split('\n');
ok(FLO_DATEI.split('\n').every(l => neuText.includes(l)), 'F13 Flos Zeilen unverändert:\n' + neuDatei);
ok(neuText.filter(l => l.includes('P-034')).length === 1 && neuText.filter(Boolean).length === 8, 'F13 genau eine neue Zeile dazu (Kopf + 6 + 1): ' + neuText.filter(Boolean).length);

console.log(`FEHLER: ${fehler}`);
process.exitCode = fehler ? 1 : 0;
