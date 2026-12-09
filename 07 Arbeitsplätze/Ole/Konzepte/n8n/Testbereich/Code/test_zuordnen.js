// Test für zuordnen.js: node test_zuordnen.js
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

const m = (probe, parameter, wert_roh) => ({ probe, parameter, wert_roh, einheit: 'mg/kg', wert_art: 'zahl', wert_zahl: 1, labornummer: 'L1', seite: 2 });
const bericht = (o) => ({ json: { status: 'gelesen', probleme: [], ki: 'claude', labor_auftragsnummer: '2026-0417', pruefbericht_nr: 'LB-0417', labor: 'Muster', datei: 'F00.pdf', absender: 'a@b.de', eingang: 'x', projekt_ordner: null, messungen: [m('P-030', 'Asbest', 'nicht nachgewiesen'), m('P-034', 'PAK (EPA 16)', '3,1')], ...o } });

function lauf(berichte, bisher = []) {
  const quellen = {
    'CSV lesen': [...rows, ...bisher].map(json => ({ json })),
    'Unterordner merken': [{ json: { art: 'laborberichte', projekt: 'F00-SIM', id: 'ORD-F00' } }, { json: { art: 'laborberichte', projekt: 'F01-SIM', id: 'ORD-F01' } }, { json: { art: 'bauAV', projekt: 'F00-SIM', id: 'X' } }],
    'Werte prüfen': berichte,
    'Eingang': [{ json: { dateiname: 'manuell.pdf', projekt_ordner: 'F01-SIM' } }, { json: { dateiname: 'F00.pdf' } }],
  };
  const $ = n => ({ all: () => quellen[n] });
  return new Function('$', code)($);
}
let fehler = 0;
const ok = (c, t) => { if (!c) { fehler++; console.log('FEHLER:', t); } };

// 1 Mail-Bericht wird über Proben F00-SIM zugeordnet
let out = lauf([bericht()]);
ok(out.length === 1 && out[0].json.art === 'projekt' && out[0].json.projektnummer === 'F00-SIM', 'Zuordnung F00 über Proben');
ok(out[0].json.ordner_id === 'ORD-F00' && out[0].json.datei_name === 'F00-SIM_laborwerte.csv', 'Ablageordner und Dateiname');
const csvZeilen = out[0].json.csv.trim().split('\n');
ok(csvZeilen.length === 3, 'Kopf + 2 Zeilen');
ok(csvZeilen[2].includes('"3,1"') && csvZeilen[2].includes('SIM-LA-B') && csvZeilen[2].includes('pak_16'), 'Komma im Wert gequotet, Laborauftrag und Code aus bauAV: ' + csvZeilen[2]);
ok(csvZeilen[1].includes('SIM-LA-A') && csvZeilen[1].includes(',ja,'), 'Asbest P-030 -> SIM-LA-A');

// 2 Parameter nicht beauftragt -> im_laborauftrag nein, trotzdem eingetragen
out = lauf([bericht({ messungen: [m('P-031', 'PCB (Summe 6)', '86')] })]);
ok(out[0].json.csv.includes(',nein,'), 'nicht beauftragter Parameter markiert');

// 3 Keine Probe passt -> Problem
out = lauf([bericht({ messungen: [m('P-999', 'Asbest', 'nachgewiesen')] })]);
ok(out.length === 1 && out[0].json.art === 'problem' && /Keine Probe/.test(out[0].json.probleme[0]), 'unbekannte Probe -> Problem');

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
const c = out[0].json.csv;
ok(!c.includes(',alt,') && c.includes('bleibt') && !c.includes('fremd') && out[0].json.zeilen === 3, 'Fortschreiben: ' + c);

// 6 Problemfall aus Werte prüfen läuft durch
// 4b Manuell, Projekt nur über Eingang bekannt
out = lauf([bericht({ datei: 'manuell.pdf' })]);
ok(out[0].json.projektnummer === 'F01-SIM' && out[0].json.csv.includes(',ordner,'), 'Projekt über Eingang');

out = lauf([bericht({ status: 'problem', probleme: ['x'] })]);
ok(out[0].json.art === 'problem', 'Problem bleibt Problem');

// 7 Gleichstand zwischen zwei Projekten -> Problem
rows.push({ projekt_id: 'F01-SIM', probe_id: 'SIM-P-030', parameter_code: 'asbest', laborauftrag_id: 'SIM-LA-C' });
out = lauf([bericht({ messungen: [m('P-030', 'Asbest', 'nachgewiesen')] })]);
ok(out[0].json.art === 'problem' && /mehreren Projekten/.test(out[0].json.probleme[0]), 'Gleichstand -> Problem');

console.log('FEHLER:', fehler);
