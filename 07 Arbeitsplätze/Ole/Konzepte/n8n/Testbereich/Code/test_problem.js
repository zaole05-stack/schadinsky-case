// Tests für problem.js (Knoten „Problemfall aufbereiten“), Runde 4 (K1).
const fs = require('fs'), path = require('path');
const f = new Function('$input', '$', fs.readFileSync(path.join(__dirname, 'problem.js'), 'utf8'));
let fehler = 0;
const ok = (b, m) => { console.log((b ? 'ok   ' : 'FEHL ') + m); if (!b) fehler++; };
const lauf = j => f({ all: () => [{ json: j, binary: { data: 'B' } }] })[0];

let r = lauf({ datei: 'a.pdf', probleme: ['x'], tokens_ein: 1200, tokens_aus: 800, modell: 'claude-sonnet-5' });
ok(r.json.tokens_ein === 1200 && r.json.tokens_aus === 800 && r.json.modell === 'claude-sonnet-5', 'K1 Token und Modell im Problemfall');
r = lauf({ dateiname: 'b.xlsx' });
ok(r.json.tokens_ein === null && r.json.tokens_aus === null && r.json.modell === null, 'K1 ohne KI-Aufruf: Token leer');
ok(r.json.probleme[0].startsWith('Dateityp nicht unterstützt') && r.binary.data === 'B', 'bisheriges Verhalten bleibt');

// K6: an „KI bewertet Problem“ gehen nur die Messungen der Proben, die in den Problemen vorkommen
const mess = [{ probe: 'P-1', parameter: 'Blei', wert_roh: '12' }, { probe: 'P-10', parameter: 'Zink', wert_roh: '40' },
  { probe: 'P-2', parameter: 'Blei', wert_roh: '7' }];
r = lauf({ datei: 'c.pdf', probleme: ['Wert 12 zu P-1/Blei steht so nicht bei dieser Probe im Dokument'], messungen: mess });
ok(r.json.messungen_problem?.length === 1 && r.json.messungen_problem[0].probe === 'P-1', 'K6 nur P-1, nicht P-10 (ganzer Name): ' + JSON.stringify(r.json.messungen_problem));
ok(r.json.messungen.length === 3 && r.json.messungen_gesamt === 3, 'K6 alle Messungen bleiben im Fall, Anzahl mitgegeben');
r = lauf({ datei: 'd.pdf', probleme: ['Bericht nennt keine Projektnummer'], messungen: mess });
ok(Array.isArray(r.json.messungen_problem) && r.json.messungen_problem.length === 0, 'K6 Problem ohne Probe: keine Messungen an die KI');

console.log(`FEHLER: ${fehler}`);
