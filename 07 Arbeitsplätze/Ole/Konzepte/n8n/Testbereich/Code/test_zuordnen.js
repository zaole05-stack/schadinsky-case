// Test für zuordnen.js: node test_zuordnen.js
// 14.12.: Die Datei im Projektordner hat nur 11 Spalten (test_umbau.js A1–A14). Diese Tests prüfen die volle Zeile in csv_voll.
const fs = require('fs');
const code = fs.readFileSync(__dirname + '/zuordnen.js', 'utf8');
const bauav = `datenstatus,projekt_id,auftrag_id,laborauftrag_id,untersuchung_id,probe_id,labor_id,parameter_code,einheit_soll,bezugsbasis_soll,beauftragt_am
simuliert,F00-SIM,SIM-A-001,SIM-LA-A,SIM-U-001,SIM-P-030,SIM-LAB-A,asbest,qualitativ,probe,2026-11-19
simuliert,F00-SIM,SIM-A-001,SIM-LA-B,SIM-U-002,SIM-P-030,SIM-LAB-B,pak_16,mg/kg,trockenmasse,2026-11-19
simuliert,F00-SIM,SIM-A-001,SIM-LA-A,SIM-U-003,SIM-P-031,SIM-LAB-A,asbest,qualitativ,probe,2026-11-19
simuliert,F00-SIM,SIM-A-001,SIM-LA-B,SIM-U-008,SIM-P-034,SIM-LAB-B,pak_16,mg/kg,trockenmasse,2026-11-19
simuliert,F01-SIM,SIM-A-002,SIM-LA-C,SIM-U-101,SIM-P-101,SIM-LAB-A,asbest,qualitativ,probe,2026-11-19`;
const [kopf, ...rest] = bauav.split('\n');
const rows = rest.map(l => Object.fromEntries(kopf.split(',').map((k, i) => [k, l.split(',')[i]])));

// wert_art wie aus „Werte prüfen“ (seit 14.12. leitet „Zuordnen“ den Asbest-Befund daraus ab)
const artVon = w => (/nicht nachgewiesen/.test(w) ? 'negativ' : /nachgewiesen|positiv/.test(w) ? 'positiv' : 'zahl');
const m = (probe, parameter, wert_roh) => ({ probe, parameter, wert_roh, einheit: 'mg/kg', wert_art: artVon(wert_roh), wert_zahl: 1, labornummer: 'L1', seite: 2 });
const bericht = (o) => ({ json: { status: 'gelesen', probleme: [], ki: 'claude', labor_auftragsnummer: '2026-0417', pruefbericht_nr: 'LB-0417', labor: 'Muster', datei: 'F00.pdf', absender: 'a@b.de', eingang: 'x', projekt_ordner: null, projekt_referenz: 'F00-SIM', messungen: [m('P-030', 'Asbest', 'nicht nachgewiesen'), m('P-034', 'PAK (EPA 16)', '3,1')], ...o } });

function lauf(berichte, bisher = [], dateien = [], herkunft = () => null, ordnerExtra = []) {
  const quellen = {
    'Dateien wählen': dateien.map(json => ({ json })),
    'CSV lesen': [...rows, ...bisher].map(json => ({ json })),
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: 'F00-SIM', id: 'ORD-F00' } }, { json: { art: 'laborberichte', projekt: 'F01-SIM', id: 'ORD-F01' } }, { json: { art: 'laborberichte', projekt: 'F07-SIM', id: 'ORD-F07' } }, { json: { art: 'bauAV', projekt: 'F00-SIM', id: 'X' } },
      { json: { art: 'laborberichte', projekt: '25-0412', id: 'ORD-0412' } }, { json: { art: 'laborberichte', projekt: '25-0413', id: 'ORD-0413' } },
      ...ordnerExtra.map(json => ({ json }))],
    'Werte prüfen': berichte,
    'Eingang': [{ json: { dateiname: 'manuell.pdf', projekt_ordner: 'F01-SIM' } }, { json: { dateiname: 'F00.pdf' } }],
  };
  const $ = n => ({ all: () => quellen[n], itemMatching: k => (n === 'Dateien wählen' ? { json: herkunft(k) } : null) });
  return new Function('$', code)($);
}
let fehler = 0;
const ok = (c, t) => { if (!c) { fehler++; console.log('FEHLER:', t); } };

// 1 Mail-Bericht wird über die Projektnummer im Bericht F00-SIM zugeordnet, Proben als Gegenprobe
let out = lauf([bericht()]);
ok(out.length === 1 && out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F00-SIM', 'Zuordnung F00 über Projektnummer');
ok(out[0].json.ausstehend === 2, 'Soll-Ist: P-030 PAK und P-031 Asbest ausstehend');
ok(out[0].json.ordner_id === 'ORD-F00' && out[0].json.datei_name === 'F00-SIM_laborwerte.csv', 'Ablageordner und Dateiname');
const csvZeilen = out[0].json.csv_voll.trim().split('\n');
ok(csvZeilen.length === 5 && csvZeilen.filter(z => z.includes(',ausstehend,')).length === 2, 'Kopf + 2 Werte + 2 ausstehend');
ok(csvZeilen[2].includes('"3,1"') && csvZeilen[2].includes('SIM-LA-B') && csvZeilen[2].includes('pak_16'), 'Komma im Wert gequotet, Laborauftrag und Code aus bauAV: ' + csvZeilen[2]);
ok(csvZeilen[1].includes('SIM-LA-A') && csvZeilen[1].includes(',ja,'), 'Asbest P-030 -> SIM-LA-A');

// 2 Parameter nicht beauftragt -> im_laborauftrag nein, trotzdem eingetragen
out = lauf([bericht({ messungen: [m('P-031', 'PCB (Summe 6)', '86')] })]);
ok(out[0].json.csv_voll.includes(',nein,'), 'nicht beauftragter Parameter markiert');
ok(out[1]?.json.art === 'problem' && out[1].json.eingetragen && /Nicht beauftragt: P-031/.test(out[1].json.probleme[0]), 'S7 nicht beauftragt -> Hinweis-Mail');

// 3 Probe steht nicht im genannten Projekt -> Problem
out = lauf([bericht({ messungen: [m('P-999', 'Asbest', 'nachgewiesen')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /nicht alle Proben/.test(out[0].json.probleme[0]), 'unbekannte Probe -> Problem');

// 4 Manuell abgelegt: Projekt aus Ordner, auch ohne passende Probe
out = lauf([bericht({ projekt_ordner: 'F01-SIM' })]);
ok(out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F01-SIM' && out[0].json.ordner_id === 'ORD-F01', 'Ordnerpfad gewinnt');

// 5 Fortschreiben: alte Zeilen desselben Berichts ersetzt, andere Berichte bleiben
const alt = [
  { projekt_id: 'F00-SIM', pruefbericht_nr: 'LB-0417', wert_roh: 'alt', probe: 'P-030' },
  { projekt_id: 'F00-SIM', pruefbericht_nr: 'LB-0100', wert_roh: 'bleibt', probe: 'P-031', parameter: 'Asbest' },
  { '﻿projekt_id': 'F01-SIM', pruefbericht_nr: 'LB-9', wert_roh: 'fremd' },
];
out = lauf([bericht()], alt);
const c = out[0].json.csv_voll;
ok(!c.includes(',alt,') && c.includes('bleibt') && !c.includes('fremd') && out[0].json.zeilen === 4, 'Fortschreiben: ' + c);

// 6 Problemfall aus Werte prüfen läuft durch
// 4b Manuell: „Werte prüfen“ reicht projekt_ordner aus dem Eingang durch
out = lauf([bericht({ datei: 'manuell.pdf', projekt_ordner: 'F01-SIM' })]);
ok(out[0].json.projektnummer === 'F01-SIM' && out[0].json.csv_voll.includes(',ordner,'), 'Projekt über Ordner der manuellen Ablage');
// 5b Runde 4 (BOM): Excel schreibt ein unsichtbares Zeichen vor die erste Spalte. Die alte Zeile muss trotzdem bleiben.
out = lauf([bericht()], [{ '\uFEFFprojekt_id': 'F00-SIM', pruefbericht_nr: 'LB-0100', wert_roh: 'bleibt-bom', probe: 'P-031', parameter: 'Asbest' }]);
ok(out[0].json.art === 'projekt' && out[0].json.csv_voll.includes('bleibt-bom'), 'BOM vor projekt_id: alte Zeile bleibt erhalten');

// 4c Runde 4 (Aufräumen ordnerVon): Mail-Anhang mit demselben Namen wie eine manuell abgelegte Datei
// darf nicht über den Dateinamen in deren Projekt rutschen (projekt_ordner ist bei Mails null).
out = lauf([bericht({ datei: 'manuell.pdf', projekt_ordner: null, projekt_referenz: 'F00-SIM' })]);
ok(out[0].json.projektnummer === 'F00-SIM' && out[0].json.csv_voll.includes(',mail,') && !out[0].json.csv_voll.includes(',ordner,'), 'gleicher Dateiname aus Mail -> Projekt aus dem Bericht, Quelle mail');

out = lauf([bericht({ status: 'problem', probleme: ['x'] })]);
ok(out[0].json.art === 'problem', 'Problem bleibt Problem');

// 7 Keine Projektnummer im Bericht -> Problem mit Kandidaten, auch wenn Proben passen
rows.push({ projekt_id: 'F01-SIM', probe_id: 'SIM-P-030', parameter_code: 'asbest', laborauftrag_id: 'SIM-LA-C' });
out = lauf([bericht({ projekt_referenz: '', messungen: [m('P-030', 'Asbest', 'nachgewiesen')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /keine Projektnummer/.test(out[0].json.probleme[0]) && /F00-SIM/.test(out[0].json.probleme[0]) && /F01-SIM/.test(out[0].json.probleme[0]) && /2026-0417/.test(out[0].json.probleme[0]), 'ohne Projektnummer -> Problem mit Kandidaten: ' + out[0].json.probleme?.[0]);

// 8 Probennamen-Varianten: 25-0412-P07, P7, P-007 sind gleich; P-3 ist nicht P-30
rows.push({ projekt_id: 'F07-SIM', probe_id: 'SIM-P-007', parameter_code: 'pcb_6', laborauftrag_id: 'LA-7', einheit_soll: 'mg/kg' });
const b7 = o => bericht({ projekt_referenz: 'F07-SIM', ...o });
out = lauf([b7({ messungen: [m('P07', 'PCB (Summe 6)', '1,2')] })]);
ok(out[0].json.projektnummer === 'F07-SIM' && out[0].json.csv_voll.includes('LA-7'), 'P07 == SIM-P-007');
// 9 PCB 7 passt nicht auf Auftrag pcb_6
out = lauf([b7({ messungen: [m('P7', 'PCB (Summe 7)', '1,2')] })]);
ok(out[0].json.csv_voll.includes(',nein,') && /Nicht beauftragt/.test(out[1].json.probleme[0]), 'PCB Summe 7 ≠ pcb_6');
// 10 Einheit gegen Soll
out = lauf([b7({ messungen: [{ ...m('P7', 'PCB (Summe 6)', '1,2'), einheit: 'µg/kg' }] })]);
ok(/Einheit µg\/kg/.test(out[1]?.json.probleme[0]), 'Einheit weicht vom Auftrag ab');
// 11 Korrekturbericht ersetzt alten Bericht
const altK = [{ projekt_id: 'F07-SIM', pruefbericht_nr: 'K-1', wert_roh: '9,9', probe: 'P-007', parameter: 'PCB (Summe 6)', status: 'eingetragen' }];
out = lauf([b7({ pruefbericht_nr: 'K-1a', ersetzt_bericht: 'K-1', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], altK);
ok(!out[0].json.csv_voll.includes('9,9') && out.length === 1, 'Korrekturbericht ersetzt K-1');
// 12 Neuer Bericht mit gleicher Probe/Parameter ohne Verweis -> Hinweis auf Dublette
out = lauf([b7({ pruefbericht_nr: 'K-2', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], altK);
ok(out[0].json.csv_voll.includes('9,9') && /steht schon aus Bericht K-1/.test(out[1].json.probleme[0]), 'S8 Dublette gemeldet');
// 13 D1: bestehende Ergebnis-Datei nicht lesbar -> nicht überschreiben
const fehlerItem = { error: { message: 'download failed' } };
out = lauf([bericht()], [fehlerItem], [{ projekt: 'F00-SIM', typ: 'werte', id: 'W1', groesse: 5000 }],
  k => (k === rows.length ? { projekt: 'F00-SIM', typ: 'werte' } : { projekt: 'F00-SIM', typ: 'auftraege' }));
ok(out.length === 1 && out[0].json.art === 'problem' && /nicht lesbar/.test(out[0].json.probleme[0]), 'D1 Lesefehler sperrt Projekt');
// 14 D1: große Datei ohne Zeilen -> sperren
out = lauf([bericht()], [], [{ projekt: 'F00-SIM', typ: 'werte', id: 'W1', groesse: 5000 }]);
ok(out[0].json.art === 'problem' && /keine Zeilen/.test(out[0].json.probleme[0]), 'D1 leere große Datei sperrt');
// 15 D3: mit Semikolon gespeichert -> sperren
out = lauf([bericht()], [{ 'projekt_id;pruefbericht_nr;wert_roh': 'F00-SIM;LB-1;3' }], [],
  k => (k === rows.length ? { projekt: 'F00-SIM', typ: 'werte' } : null));
ok(out[0].json.art === 'problem' && /Semikolon/.test(out[0].json.probleme[0]), 'D3 Semikolon erkannt');

// Nachtrag 10.12. (zweite Analyse): Projektzuordnung strenger
// 16 Nicht alle Proben im Projekt -> Problem statt Eintrag (vorher: Mehrheit gewinnt)
out = lauf([bericht({ messungen: [m('P-031', 'Asbest', 'nachgewiesen'), m('P-999', 'Asbest', 'nachgewiesen')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /alle Proben/.test(out[0].json.probleme[0]) && /F00-SIM \(1 von 2/.test(out[0].json.probleme[0]), 'Teil-Treffer -> Problem mit Kandidaten: ' + out[0].json.probleme?.[0]);
// 17 projekt_referenz aus dem Bericht entscheidet, auch wenn die Probe in zwei Projekten steht
out = lauf([bericht({ projekt_referenz: 'F01-SIM', messungen: [m('P-030', 'Asbest', 'nachgewiesen')] })]);
ok(out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F01-SIM', 'projekt_referenz entscheidet');
// 18 Ohne Projektnummer entscheiden auch die Parameter nicht mehr -> Problem
rows.push({ projekt_id: 'F01-SIM', probe_id: 'SIM-P-034', parameter_code: 'asbest', laborauftrag_id: 'SIM-LA-C' });
out = lauf([bericht({ projekt_referenz: '', messungen: [m('P-034', 'PAK (EPA 16)', '3,1')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /keine Projektnummer/.test(out[0].json.probleme[0]), 'gleiche Probe in zwei Projekten, keine Projektnummer -> Problem');
// 19 Projektnummer vor der Probe zählt wie die Projektnummer im Bericht: 25-0413-P07 ist nicht 25-0412-P07
rows.push({ projekt_id: '25-0412', probe_id: '25-0412-P07', parameter_code: 'pcb_6', laborauftrag_id: 'LA-12', einheit_soll: 'mg/kg' });
rows.push({ projekt_id: '25-0413', probe_id: '25-0413-P07', parameter_code: 'pcb_6', laborauftrag_id: 'LA-13', einheit_soll: 'mg/kg' });
out = lauf([bericht({ projekt_referenz: '', messungen: [m('25-0413-P07', 'PCB (Summe 6)', '1,2')] })]);
ok(out[0].json.art === 'projekt' && out[0].json.projektnummer === '25-0413' && out[0].json.csv_voll.includes('LA-13') && !out[0].json.csv_voll.includes('LA-12'), 'Projektnummer in der Probe entscheidet');
// 20 Labor C: Kurzform P7 ohne Projektnummer -> Problem mit Kandidaten
out = lauf([bericht({ projekt_referenz: '', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /keine Projektnummer/.test(out[0].json.probleme[0]) && /25-0412/.test(out[0].json.probleme[0]), 'P7 mehrdeutig -> Problem');
// 21 Material als eigene Spalte
out = lauf([bericht({ messungen: [{ ...m('P-031', 'Asbest', 'nachgewiesen'), material: 'Putz' }] })]);
ok(out[0].json.csv_voll.split('\n')[0].includes(',pruefbericht_datum,material,') && out[0].json.csv_voll.split('\n')[1].includes(',Putz,'), 'Spalte material hinter pruefbericht_datum');

// Nachtrag 10.12. (BL 1B 3.4b, Labor C): Projektnummer zuerst, dann offene Aufträge
// 22 Projektnummer im Bericht, die es in bauAV nicht gibt -> Problem, nicht still über Proben zuordnen
out = lauf([bericht({ projekt_referenz: '25-9999' })]);
ok(out[0].json.art === 'problem' && /25-9999/.test(out[0].json.probleme[0]) && /nicht in bauAV/.test(out[0].json.probleme[0]), 'unbekannte Projektnummer -> Problem: ' + out[0].json.probleme?.[0]);
// 23 Projektnummer im Bericht passt nicht zu den Proben -> Problem
out = lauf([bericht({ projekt_referenz: '25-0412', messungen: [m('P-101', 'Asbest', 'nachgewiesen')] })]);
ok(out[0].json.art === 'problem' && /25-0412/.test(out[0].json.probleme[0]) && /nicht alle Proben/.test(out[0].json.probleme[0]), 'Projektnummer passt nicht zu Proben -> Problem');
// 24 Labor C (BL 1B 3.4b): „P7“ ohne Projektnummer, nur 25-0413 wartet noch auf den Wert -> trotzdem Problem, kein Raten
const erledigt = [
  { projekt_id: '25-0412', pruefbericht_nr: 'C-1', wert_roh: '0,5', probe: '25-0412-P07', parameter: 'PCB (Summe 6)', parameter_code: 'pcb_6', status: 'eingetragen' },
  { projekt_id: 'F07-SIM', pruefbericht_nr: 'C-2', wert_roh: '0,4', probe: 'SIM-P-007', parameter: 'PCB (Summe 6)', parameter_code: 'pcb_6', status: 'eingetragen' },
];
out = lauf([bericht({ projekt_referenz: '', pruefbericht_nr: 'C-3', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], erledigt);
ok(out.length === 1 && out[0].json.art === 'problem' && /keine Projektnummer/.test(out[0].json.probleme[0]) && /25-0413/.test(out[0].json.probleme[0]), 'P7 ohne Projektnummer -> Mensch, auch wenn nur ein Projekt offen ist: ' + (out[0].json.projektnummer ?? out[0].json.probleme?.[0]));
// 25 Labor C kürzt die Probe, nennt aber die Projektnummer -> zugeordnet
out = lauf([bericht({ projekt_referenz: '25-0413', pruefbericht_nr: 'C-3', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], erledigt);
ok(out.length === 1 && out[0].json.art === 'projekt' && out[0].json.projektnummer === '25-0413' && out[0].json.csv_voll.includes('LA-13'), 'P7 mit Projektnummer 25-0413 -> zugeordnet');
// 26 Projektnummer im Bericht und vor der Probe zeigen auf verschiedene Projekte -> Problem
out = lauf([bericht({ projekt_referenz: '25-0412', messungen: [m('25-0413-P07', 'PCB (Summe 6)', '1,2')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /mehrere Projekte/.test(out[0].json.probleme[0]), 'Projektnummer und Probe widersprechen sich -> Problem');
// 27 Schreibweise der Projektnummer: Leerzeichen und Kleinschreibung egal
out = lauf([bericht({ projekt_referenz: ' f00-sim ' })]);
ok(out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F00-SIM', 'Projektnummer tolerant verglichen');

// Runde 4 (R4-03): Ordner nicht lesbar -> Projekt gesperrt, nichts geschrieben, klarer Grund
// 28 Projektordner ließ sich nicht öffnen (Sperre aus „Unterordner merken“)
out = lauf([bericht()], [], [], () => null, [{ projekt: 'F00-SIM', art: 'fehler', grund: 'Projektordner „F00-SIM“ nicht lesbar (404)' }]);
ok(out.length === 1 && out[0].json.art === 'problem' && /Projektordner „F00-SIM“ nicht lesbar/.test(out[0].json.probleme[0]), 'R4-03 Projektordner nicht lesbar sperrt: ' + out[0].json.probleme?.[0]);
// 29 Projekt, dessen Ordner nicht lesbar war, steht deshalb nicht in bauAV: Grund ist der Lesefehler, nicht „nicht in bauAV“
out = lauf([bericht({ projekt_referenz: 'F09-SIM' })], [], [], () => null, [{ projekt: 'F09-SIM', art: 'fehler', grund: 'Projektordner „F09-SIM“ nicht lesbar (404)' }]);
ok(out.length === 1 && /nicht lesbar/.test(out[0].json.probleme[0]) && !/nicht in bauAV/.test(out[0].json.probleme[0]), 'R4-03 Lesefehler statt „nicht in bauAV“: ' + out[0].json.probleme?.[0]);
// 30 bauAV nicht auflistbar, Bericht manuell abgelegt -> kein Schreiben mit lauter „nicht beauftragt“
out = lauf([bericht({ projekt_ordner: 'F01-SIM' })], [], [{ projekt: 'F01-SIM', typ: 'fehler', art: 'bauAV', grund: 'Ordner „bauAV“ von F01-SIM nicht lesbar (403)' }]);
ok(out.length === 1 && out[0].json.art === 'problem' && /bauAV/.test(out[0].json.probleme[0]) && /nicht lesbar/.test(out[0].json.probleme[0]), 'R4-03 bauAV nicht lesbar sperrt auch manuelle Ablage');
// 31 laborberichte nicht auflistbar -> bestehende Datei unbekannt, nicht überschreiben
out = lauf([bericht()], [], [{ projekt: 'F00-SIM', typ: 'fehler', art: 'laborberichte', grund: 'Ordner „laborberichte“ von F00-SIM nicht lesbar (503)' }]);
ok(out.length === 1 && out[0].json.art === 'problem' && /laborberichte/.test(out[0].json.probleme[0]), 'R4-03 laborberichte nicht lesbar sperrt');
// 32 bauAV-Liste ließ sich nicht laden -> sperren
out = lauf([bericht({ projekt_ordner: 'F00-SIM' })], [fehlerItem], [{ projekt: 'F00-SIM', typ: 'auftraege', id: 'A1' }],
  k => (k === rows.length ? { projekt: 'F00-SIM', typ: 'auftraege' } : null));
ok(out.length === 1 && out[0].json.art === 'problem' && /Laborauftragsliste/.test(out[0].json.probleme[0]), 'R4-03 bauAV-Liste nicht lesbar sperrt: ' + out[0].json.probleme?.[0]);
// 33 Sperre betrifft nur das eine Projekt
out = lauf([bericht({ projekt_ordner: 'F01-SIM' })], [], [{ projekt: 'F00-SIM', typ: 'fehler', art: 'bauAV', grund: 'x' }]);
ok(out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F01-SIM', 'R4-03 andere Projekte werden weiter geschrieben');

// Runde 4 (Si4): Felder, die Excel als Formel lesen würde, werden mit Hochkomma entschärft
// CSV wie „CSV lesen“ einlesen (Anführungszeichen, verdoppelte "")
const leseCsv = t => {
  const zeilen = []; let feld = '', zeile = [], q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"' && t[i + 1] === '"') { feld += '"'; i++; } else if (ch === '"') q = false; else feld += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { zeile.push(feld); feld = ''; }
    else if (ch === '\n') { zeile.push(feld); zeilen.push(zeile); zeile = []; feld = ''; } else feld += ch;
  }
  const [k, ...r] = zeilen; return r.map(z => Object.fromEntries(k.map((x, i) => [x, z[i]])));
};
const boese = { pruefbericht_nr: '=HYPERLINK("http://x","PB")', datei: '+SUM(1).pdf', labor: '@Labor', labor_auftragsnummer: '-L-1',
  messungen: [{ ...m('P-031', 'Asbest', '-0,5'), einheit: '\tmg/kg' }] };
out = lauf([bericht(boese)]);
const z1 = leseCsv(out[0].json.csv_voll).find(z => z.status !== 'ausstehend'); // Asbest mit Zahl ist seit 14.12. Klärung, hier geht es nur um das Hochkomma
ok(z1.pruefbericht_nr === `'=HYPERLINK("http://x","PB")` && z1.datei === "'+SUM(1).pdf" && z1.labor === "'@Labor", 'Si4 =, + und @ am Anfang bekommen ein Hochkomma');
ok(z1.labor_auftragsnummer === "'-L-1" && z1.wert_roh === '-0,5' && z1.einheit === "'\tmg/kg", 'Si4 „-“ vor Text entschärft, „-0,5“ bleibt Zahl, Tab entschärft');
out = lauf([bericht({ messungen: [{ ...m('P-031', 'Asbest', 'x'), einheit: '-' }] })]);
ok(leseCsv(out[0].json.csv_voll).find(z => z.status !== 'ausstehend').einheit === '-', 'Si4 einzelnes „-“ (keine Einheit) bleibt');
// Wiedereinlesen: dieselben Schlüssel, der Bericht ersetzt seine alten Zeilen, statt sie zu verdoppeln
const eins = lauf([bericht(boese)])[0].json;
const zwei = lauf([bericht(boese)], leseCsv(eins.csv_voll).filter(z => z.status !== 'ausstehend'))[0].json;
ok(zwei.zeilen === eins.zeilen, `Si4 zweiter Lauf ersetzt statt verdoppelt (${eins.zeilen} -> ${zwei.zeilen})`);
const ohneZeit = t => t.replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, 'ZEIT');
ok(ohneZeit(zwei.csv_voll) === ohneZeit(eins.csv_voll) && leseCsv(zwei.csv_voll).filter(z => z.pruefbericht_nr === `'=HYPERLINK("http://x","PB")`).length === 1,
  'Si4 Hochkomma wird beim Wiedereinlesen nicht verdoppelt');

// Datenvertrag Team-PoC (Stand 10.12.), Abschnitte D, F und H
const KOPF_ALT = 'projekt_id,pruefbericht_nr,labor,labor_auftragsnummer,laborauftrag_id,probe_id,probe,labornummer,parameter,parameter_code,wert_roh,einheit,wert_art,wert_zahl,seite,im_laborauftrag,quelle,datei,eingang,eingetragen_am,ki,status,';
const wert = o => leseCsv(o.json.csv_voll).filter(z => z.status !== 'ausstehend');
// DV1 Spalten: die ersten 22 bleiben an ihrem Platz, medium heißt medium_labor, neue Spalten hängen hinten an
out = lauf([bericht()]);
ok(out[0].json.csv_voll.split('\n')[0] === KOPF_ALT + 'medium_labor,bezug,bg,faserart,gehaltsklasse,pruefbericht_datum,material,version,asbest_befund,verfahren_labor,klaerung_grund',
  'DV1 Spalten laut Datenvertrag: ' + out[0].json.csv_voll.split('\n')[0]);
// DV2 Status: vollstaendig statt eingetragen, ausstehend bleibt, Version 1
let zz = leseCsv(out[0].json.csv_voll);
ok(zz.filter(z => z.status === 'vollstaendig').length === 2 && zz.filter(z => z.status === 'ausstehend').length === 2 && !zz.some(z => z.status === 'eingetragen'), 'DV2 Status vollstaendig und ausstehend');
ok(wert(out[0]).every(z => z.version === '1' && z.klaerung_grund === ''), 'DV2 erster Bericht hat Version 1, kein Klärungsgrund');
// DV3 Felder aus „Werte prüfen“ landen in den neuen Spalten
out = lauf([bericht({ pruefbericht_datum: '2026-12-02', messungen: [{ ...m('P-031', 'Asbest', 'nachgewiesen (Chrysotil)'), wert_art: 'positiv', medium_labor: 'feststoff',
  asbest_befund: 'nachgewiesen', verfahren_labor: 'REM/EDX', faserart: 'Chrysotil' }] })]);
zz = wert(out[0])[0];
ok(zz.medium_labor === 'feststoff' && zz.asbest_befund === 'nachgewiesen' && zz.verfahren_labor === 'REM/EDX' && zz.faserart === 'Chrysotil' && zz.pruefbericht_datum === '2026-12-02', 'DV3 medium_labor, asbest_befund, verfahren_labor, faserart, Datum in der CSV');
// DV4 Klärung: nicht beauftragt
out = lauf([bericht({ messungen: [m('P-031', 'PCB (Summe 6)', '86')] })]);
zz = wert(out[0])[0];
ok(zz.status === 'klaerung' && zz.klaerung_grund === 'nicht beauftragt' && zz.im_laborauftrag === 'nein', 'DV4 nicht beauftragt -> klaerung: ' + zz.status + '/' + zz.klaerung_grund);
// DV5 Klärung: Einheit weicht vom Auftrag ab
out = lauf([b7({ messungen: [{ ...m('P7', 'PCB (Summe 6)', '1,2'), einheit: 'µg/kg' }] })]);
zz = wert(out[0])[0];
ok(zz.status === 'klaerung' && /Einheit/.test(zz.klaerung_grund), 'DV5 Einheit weicht ab -> klaerung: ' + zz.klaerung_grund);
// DV6 Klärung: gleicher Wert aus zwei Berichten ohne Verweis
out = lauf([b7({ pruefbericht_nr: 'K-2', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], altK);
zz = wert(out[0]).find(z => z.pruefbericht_nr === 'K-2');
ok(zz.status === 'klaerung' && /doppelt/.test(zz.klaerung_grund) && /K-1/.test(zz.klaerung_grund), 'DV6 Dublette -> klaerung: ' + zz.klaerung_grund);
// DV7 Klärung: Asbest-Befund unklar, mit Hinweis an die Sammeladresse (kein stiller Fall)
out = lauf([bericht({ messungen: [{ ...m('P-031', 'Asbest', '< 0,1'), wert_art: 'kleiner_bg', asbest_befund: 'unklar' }] })]);
zz = wert(out[0])[0];
ok(zz.status === 'klaerung' && zz.klaerung_grund === 'Asbest-Befund unklar', 'DV7 Asbest-Befund unklar -> klaerung: ' + zz.klaerung_grund);
ok(out[1]?.json.eingetragen && /Asbest-Befund unklar/.test(out[1].json.probleme.join(' ')), 'DV7 Hinweis-Mail nennt den unklaren Befund');
// DV8 Klärung: Wert nicht bestimmt (n. b.)
out = lauf([bericht({ messungen: [{ ...m('P-034', 'PAK (EPA 16)', 'n. b.'), wert_art: 'nicht_bestimmt', wert_zahl: null }] })]);
zz = wert(out[0])[0];
ok(zz.status === 'klaerung' && zz.klaerung_grund === 'Wert fehlt' && /Wert fehlt/.test(out[1]?.json.probleme.join(' ') ?? ''), 'DV8 n. b. -> klaerung „Wert fehlt“ mit Hinweis');
// DV9 zwei Gründe stehen beide da
out = lauf([bericht({ messungen: [{ ...m('P-031', 'PCB (Summe 6)', 'n. b.'), wert_art: 'nicht_bestimmt' }] })]);
ok(wert(out[0])[0].klaerung_grund === 'nicht beauftragt; Wert fehlt', 'DV9 mehrere Gründe: ' + wert(out[0])[0].klaerung_grund);
// DV10 Version: Korrekturbericht ist Version 2, die Korrektur der Korrektur Version 3
out = lauf([b7({ pruefbericht_nr: 'K-1a', ersetzt_bericht: 'K-1', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], altK);
ok(wert(out[0]).length === 1 && wert(out[0])[0].version === '2', 'DV10 Korrekturbericht -> Version 2');
const v2 = wert(out[0]);
out = lauf([b7({ pruefbericht_nr: 'K-1b', ersetzt_bericht: 'K-1a', messungen: [m('P7', 'PCB (Summe 6)', '1,3')] })], v2);
ok(wert(out[0]).length === 1 && wert(out[0])[0].version === '3', 'DV10 zweite Korrektur -> Version 3: ' + wert(out[0])[0].version);
// DV11 derselbe Bericht noch einmal eingelesen behält seine Version
out = lauf([b7({ pruefbericht_nr: 'K-1a', ersetzt_bericht: 'K-1', messungen: [m('P7', 'PCB (Summe 6)', '1,2')] })], v2);
ok(wert(out[0]).length === 1 && wert(out[0])[0].version === '2', 'DV11 Korrekturbericht erneut eingelesen bleibt Version 2: ' + wert(out[0])[0].version);
// DV12 alte Ergebnis-Datei (Spalte medium, Status eingetragen) wird beim Fortschreiben umgestellt
const alteDatei = [{ projekt_id: 'F00-SIM', pruefbericht_nr: 'LB-0100', wert_roh: '7,5', probe: 'P-031', parameter: 'Asbest', status: 'eingetragen', medium: 'Feststoff' }];
out = lauf([bericht()], alteDatei);
zz = wert(out[0]).find(z => z.pruefbericht_nr === 'LB-0100');
ok(zz.status === 'vollstaendig' && zz.medium_labor === 'feststoff' && zz.version === '1', 'DV12 alte Zeile: eingetragen -> vollstaendig, medium -> medium_labor, Version 1: ' + JSON.stringify([zz.status, zz.medium_labor, zz.version]));
out = lauf([bericht()], [{ ...alteDatei[0], im_laborauftrag: 'nein' }]);
zz = wert(out[0]).find(z => z.pruefbericht_nr === 'LB-0100');
ok(zz.status === 'klaerung' && zz.klaerung_grund === 'nicht beauftragt', 'DV12 alte Zeile, nicht beauftragt -> klaerung: ' + zz.status + '/' + zz.klaerung_grund);
// DV13 Zähler für den Projektstatus (Abschnitt G)
out = lauf([bericht({ messungen: [m('P-030', 'Asbest', 'nicht nachgewiesen'), m('P-031', 'PCB (Summe 6)', '86')] })]);
ok(out[0].json.klaerung === 1 && out[0].json.ausstehend === 3, 'DV13 Zähler klaerung und ausstehend: ' + out[0].json.klaerung + '/' + out[0].json.ausstehend);

// H1 (Lauf 52, 14.12.): Hinweis aus „Werte prüfen“ (angekündigte Probe). Der Bericht wird eingetragen,
// die beauftragte Probe bleibt „ausstehend“, der Hinweis steht in der Hinweis-Mail.
const H1_HINWEIS = 'Probe P-031: laut Bericht folgen die Werte später';
out = lauf([bericht({ hinweise: [H1_HINWEIS] })]);
ok(out[0].json.art === 'projekt' && out[0].json.ausstehend === 2, 'H1 Bericht mit Hinweis wird eingetragen, P-031 bleibt ausstehend');
ok(out[1]?.json.status === 'hinweis' && out[1].json.eingetragen === true && out[1].json.probleme.includes(H1_HINWEIS), 'H1 Hinweis aus „Werte prüfen“ steht in der Hinweis-Mail: ' + JSON.stringify(out[1]?.json.probleme));

// H5 (Lauf 52, 14.12.): Bezug im Bericht gegen den Auftrag. Originalsubstanz statt Trockenmasse -> Klärung.
const mitBezug = (asbest, pak) => [{ ...m('P-030', 'Asbest', 'nicht nachgewiesen'), bezug: asbest }, { ...m('P-034', 'PAK (EPA 16)', '3,1'), bezug: pak }];
out = lauf([bericht({ messungen: mitBezug(null, 'OS') })]);
zz = wert(out[0]).find(z => z.parameter_code === 'pak_16');
ok(zz.status === 'klaerung' && zz.klaerung_grund === 'Bezug OS statt trockenmasse', 'H5 Bezug OS bei Soll Trockenmasse -> klaerung: ' + zz.status + '/' + zz.klaerung_grund);
ok(out[1]?.json.status === 'hinweis' && out[1].json.probleme.some(p => /Bezug OS/.test(p) && /P-034/.test(p)), 'H5 Hinweis-Mail nennt Bezug und Probe: ' + JSON.stringify(out[1]?.json.probleme));
ok(wert(out[0]).find(z => z.parameter_code === 'asbest').status === 'vollstaendig', 'H5 andere Zeile bleibt vollständig');
// TS im Bericht ist dasselbe wie Trockenmasse im Auftrag. Soll „probe“ (Asbest) wird nicht geprüft.
out = lauf([bericht({ messungen: mitBezug('OS', 'TS') })]);
ok(out.length === 1 && wert(out[0]).every(z => z.status === 'vollstaendig'), 'H5 TS passt zu Trockenmasse, Soll „probe“ wird nicht geprüft');
// Nennt der Bericht keinen Bezug, ist das kein Klärungsgrund.
out = lauf([bericht({ messungen: mitBezug(null, null) })]);
ok(out.length === 1 && wert(out[0]).every(z => z.status === 'vollstaendig'), 'H5 kein Bezug im Bericht -> keine Klärung');
// Einheit und Bezug falsch: beide Gründe stehen da.
out = lauf([bericht({ messungen: [m('P-030', 'Asbest', 'nicht nachgewiesen'), { ...m('P-034', 'PAK (EPA 16)', '3,1'), einheit: 'µg/kg', bezug: 'OS' }] })]);
zz = wert(out[0]).find(z => z.parameter_code === 'pak_16');
ok(zz.klaerung_grund === 'Einheit µg/kg statt mg/kg; Bezug OS statt trockenmasse', 'H5 Einheit und Bezug falsch -> beide Gründe: ' + zz.klaerung_grund);

console.log('FEHLER:', fehler);
