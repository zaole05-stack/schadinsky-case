// Alle Tests auf einmal: startet jede test_*.js im Ordner Code und den Test des Auswerters,
// danach prüft es, ob der Live-Stand in n8n noch zu den lokalen Dateien passt.
//
// Aufruf (im Ordner Code):
//   node alle_tests.js                 nur die Tests
//   node alle_tests.js <export.json>   Tests + Abgleich mit einer aus n8n heruntergeladenen Workflow-Datei
//   N8N_API_KEY setzen, dann           Tests + Abgleich direkt mit dem Live-Stand (n8n-API)
// Ende: Exit-Code 0 = alles grün, 1 = mindestens ein Test rot oder ein Knoten weicht ab.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');

const WORKFLOW_ID = 'X1GclAl0H6JjZSwG';
const N8N_URL = 'https://shadinsky.app.n8n.cloud';
// Tests, die schon vor dem Umbau kaputt waren und nichts mit dem Flow zu tun haben.
const AUSGENOMMEN = { 'test_b.js': 'sucht ../parser.js, die es nicht mehr gibt' };
// Knoten im Flow -> lokale Datei. Pfad im Knoten als Liste von Schlüsseln.
const ZUORDNUNG = [
  ['Anhänge aufteilen', ['jsCode'], 'anhaenge.js'],
  ['Eingang', ['jsCode'], 'eingang.js'],
  ['Ordner-Datei aufbereiten', ['jsCode'], 'ordner.js'],
  ['Nur manuelle Ablage', ['jsCode'], 'manuell.js'],
  ['Excel-Blätter finden', ['jsCode'], 'excel.js'],
  ['Text vereinheitlichen', ['jsCode'], 'text.js'],
  ['Claude liest PDF', ['text'], 'prompt_claude_pdf.txt'],
  ['Claude-Antwort lesen', ['jsCode'], 'claude_antwort.js'],
  ['OCR-Text übernehmen', ['jsCode'], 'ocr_text.js'],
  ['KI liest Bericht', ['options', 'systemPromptTemplate'], 'systemprompt_ki.txt'],
  ['KI liest Bericht', ['inputSchema'], 'schema_ki.json'],
  ['Werte prüfen', ['jsCode'], 'werte.js'],
  ['Projektordner', ['jsCode'], 'projektordner.js'],
  ['Unterordner merken', ['jsCode'], 'unterordner.js'],
  ['Dateien wählen', ['jsCode'], 'dateien.js'],
  ['Zuordnen und eintragen', ['jsCode'], 'zuordnen.js'],
  ['Abschluss prüfen', ['jsCode'], 'abschluss.js'],
  ['Problemfall aufbereiten', ['jsCode'], 'problem.js'],
  ['KI bewertet Problem', ['text'], 'text_bewertung.txt'],
  ['KI bewertet Problem', ['options', 'systemPromptTemplate'], 'systemprompt_bewertung.txt'],
  ['Bewertung anhängen', ['jsCode'], 'bewertung.js'],
  ['Fehler aufbereiten', ['jsCode'], 'fehler.js'],
  ['Mail-Text bauen', ['jsCode'], 'mailtext.js'],
];

const CODE = __dirname;
const norm = s => String(s ?? '').replace(/^=/, '').replace(/\r\n/g, '\n').replace(/\n+$/, '');
let rot = 0;

// ---------- 1. Tests ----------
function testLauf(datei, ordner) {
  const r = spawnSync(process.execPath, [datei], { cwd: ordner, encoding: 'utf8' });
  const ausgabe = (r.stdout || '') + (r.stderr || '');
  const m = ausgabe.match(/FEHLER:\s*(\d+)\s*$/m);
  const ok = r.status === 0 && m && Number(m[1]) === 0;
  return { ok, ausgabe, fehler: m ? Number(m[1]) : null };
}
const tests = fs.readdirSync(CODE).filter(f => /^test_.*\.js$/.test(f)).sort()
  .map(f => [f, CODE]).concat([['test_auswerter.js', path.join(CODE, '..', '..', 'Durchlauftest')]]);
console.log('== Tests ==');
for (const [datei, ordner] of tests) {
  if (AUSGENOMMEN[datei]) { console.log(`  übersprungen  ${datei} (${AUSGENOMMEN[datei]})`); continue; }
  if (!fs.existsSync(path.join(ordner, datei))) { console.log(`  FEHLT         ${datei}`); rot++; continue; }
  const r = testLauf(datei, ordner);
  if (r.ok) console.log(`  grün          ${datei}`);
  else {
    rot++;
    console.log(`  ROT           ${datei} (${r.fehler == null ? 'abgebrochen' : r.fehler + ' Fehler'})`);
    console.log(r.ausgabe.split('\n').filter(z => z.trim()).slice(0, 15).map(z => '                  ' + z).join('\n'));
  }
}

// ---------- 2. Abgleich mit dem Live-Stand ----------
function knotenAus(json) {
  const w = json.workflow ?? json.data ?? json;
  if (!Array.isArray(w.nodes)) throw new Error('keine Knotenliste in der Datei');
  return w.nodes;
}
function abgleich(knoten, quelle) {
  console.log(`\n== Abgleich mit ${quelle} ==`);
  let abw = 0;
  for (const [name, pfad, datei] of ZUORDNUNG) {
    const k = knoten.find(n => n.name === name);
    if (!k) { console.log(`  FEHLT LIVE    ${name} (${datei})`); abw++; continue; }
    const live = pfad.reduce((o, s) => (o == null ? o : o[s]), k.parameters);
    const lokal = fs.readFileSync(path.join(CODE, datei), 'utf8');
    if (norm(live) === norm(lokal)) { console.log(`  gleich        ${name} <-> ${datei}`); continue; }
    abw++;
    const a = norm(live).split('\n'), b = norm(lokal).split('\n');
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    console.log(`  ABWEICHUNG    ${name} <-> ${datei}, erste Abweichung in Zeile ${i + 1}`);
    console.log(`                  live:  ${(a[i] ?? '(Ende)').slice(0, 110)}`);
    console.log(`                  lokal: ${(b[i] ?? '(Ende)').slice(0, 110)}`);
  }
  const bekannt = new Set(ZUORDNUNG.map(z => z[0]));
  for (const k of knoten) if (k.type === 'n8n-nodes-base.code' && !bekannt.has(k.name))
    console.log(`  ohne Datei    ${k.name} (Code-Knoten, den es lokal nicht gibt)`);
  rot += abw;
}

(async () => {
  const datei = process.argv[2];
  try {
    if (datei) abgleich(knotenAus(JSON.parse(fs.readFileSync(datei, 'utf8'))), path.basename(datei));
    else if (process.env.N8N_API_KEY) {
      const r = await fetch(`${N8N_URL}/api/v1/workflows/${WORKFLOW_ID}`, { headers: { 'X-N8N-API-KEY': process.env.N8N_API_KEY } });
      if (!r.ok) throw new Error(`n8n-API antwortet ${r.status}`);
      abgleich(knotenAus(await r.json()), 'Live-Stand in n8n');
    } else console.log('\n== Abgleich übersprungen: weder Datei angegeben noch N8N_API_KEY gesetzt ==');
  } catch (e) { rot++; console.log(`\n  Abgleich gescheitert: ${e.message}`); }
  console.log(rot ? `\nERGEBNIS: ${rot} Problem(e)` : '\nERGEBNIS: alles grün');
  process.exitCode = rot ? 1 : 0;
})();
