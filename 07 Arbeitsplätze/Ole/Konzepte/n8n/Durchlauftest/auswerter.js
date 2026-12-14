// Auswerter für den Durchlauftest Labor-Eingang (Ole).
// Vergleicht die Projekt-CSVs aus dem Workflow mit dem Soll, das Ole von Hand aus den PDFs abgetippt hat.
// Aufruf: node auswerter.js   (im Ordner Durchlauftest)
// Liest:  faelle.csv, soll/*.csv, ergebnis/*.csv (heruntergeladene <projekt>_laborwerte.csv), protokoll.csv
// Schreibt: auswertung/auswertung.md, auswertung/details.csv
const fs = require('fs'), path = require('path');

// ---------- CSV ----------
function leseCsv(text) {
  text = String(text ?? '').replace(/^﻿/, '');
  const ersteZeile = text.split(/\r?\n/)[0] ?? '';
  const trenner = (ersteZeile.match(/;/g) || []).length > (ersteZeile.match(/,/g) || []).length ? ';' : ',';
  const zeilen = []; let feld = '', zeile = [], inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { feld += '"'; i++; }
      else if (c === '"') inQ = false;
      else feld += c;
    } else if (c === '"') inQ = true;
    else if (c === trenner) { zeile.push(feld); feld = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      zeile.push(feld); zeilen.push(zeile); zeile = []; feld = '';
    } else feld += c;
  }
  if (feld !== '' || zeile.length) { zeile.push(feld); zeilen.push(zeile); }
  const [kopf, ...rest] = zeilen.filter(z => z.some(f => f.trim() !== ''));
  if (!kopf) return [];
  const k = kopf.map(x => x.replace(/^﻿/, '').trim());
  return rest.map(z => Object.fromEntries(k.map((name, i) => [name, (z[i] ?? '').trim()])));
}
const csvFeld = v => { const s = v == null ? '' : String(v); return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

// ---------- Vergleich ----------
// Probe wie im Workflow: P-030 == SIM-P-030 == P30, K-01 == K-1
const normProbe = s => {
  const t = String(s ?? '').toUpperCase().replace(/\s+/g, '').replace(/^SIM-/, '');
  const m = t.match(/([A-Z]+)-?0*(\d+)$/);
  return m ? m[1] + m[2] : t;
};
const umlaute = s => String(s ?? '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const tokens = s => umlaute(s).split(/[^a-z0-9]+/).filter(Boolean);
const normPar = s => tokens(s).join('');
// „PAK“ passt auf „PAK (EPA 16)“, „PAK (EPA 16)“ auf „PAK (Summe EPA 16)“: die Wörter des einen stecken alle im anderen.
const teilmenge = (a, b) => { const B = new Set(tokens(b)); const A = tokens(a); return A.length > 0 && A.every(x => B.has(x)); };
const parPasst = (a, b) => normPar(a) === normPar(b) || teilmenge(a, b) || teilmenge(b, a);
const normWert = s => String(s ?? '').toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, '').replace(/\*+$/, '');
const normEinheit = s => { const t = normWert(s); return ['-', 'qualitativ'].includes(t) ? '' : t; };
const istAsbest = p => /asbest/i.test(String(p ?? ''));
// Eine genannte Faserart heißt Asbest ja („Spuren (Chrysotil)“), außer der Text sagt ausdrücklich „nicht nachgewiesen“.
const asbestUrteil = w => {
  const t = String(w ?? '').toLowerCase();
  if (/nicht\s*nachgewiesen|n\.\s*n\.|negativ|kein/.test(t)) return 'nein';
  if (/nachgewiesen|positiv|chrysotil|amosit|krokydolith|tremolit|aktinolith|anthophyllit/.test(t)) return 'ja';
  return '?';
};
// 14.12. abends: Die Spalte asbest_befund wird geprüft, nicht nur der Text in wert_roh. Ohne die Spalte: null.
const befundSpalte = z => (z.asbest_befund === undefined ? null
  : ({ nachgewiesen: 'ja', nicht_nachgewiesen: 'nein', unklar: 'unklar' })[String(z.asbest_befund).trim()] ?? 'leer');
// 14.12.: Die Ergebnis-Datei hat wenige Spalten. Ohne Spalte parameter gilt parameter_code, ohne status heißt
// ein leerer Wert „ausstehend“, ohne Spalte einheit wird die Einheit nicht geprüft.
const istPar = z => z.parameter ?? z.parameter_code;
const istAus = z => (z.status ? z.status === 'ausstehend' : String(z.wert_roh ?? '') === '');
const probenIn = text => (String(text ?? '').match(/[A-Za-z]+-?\d+/g) || []).map(normProbe);
// „K-3/pcb_6|K-4/blei“ -> [['K-3', 'pcb_6'], ['K-4', 'blei']]
const paarListe = s => String(s ?? '').split('|').map(x => x.trim()).filter(Boolean).map(x => x.split('/'));

// 14.12.: Der Workflow schreibt eine Zeile je beauftragtem Parameter. Asbest-Zusatzzeilen (Faserart, Gehaltsklasse)
// stehen dort im Wert: „positiv (Chrysotil, ca. 5–20 Ma.-%)“. Das Soll wird hier genauso gebündelt.
const ohneEinh = e => !e || /^(qualitativ|[-–])$/i.test(String(e).trim());
const mitEinh = s => (ohneEinh(s.einheit) || String(s.wert_roh).endsWith(s.einheit) ? s.wert_roh : `${s.wert_roh} ${s.einheit}`);
function buendeln(sollZeilen) {
  const aus = [], gruppen = new Map();
  for (const s of sollZeilen) {
    if (!istAsbest(s.parameter)) { aus.push(s); continue; }
    const k = normProbe(s.probe);
    if (!gruppen.has(k)) { gruppen.set(k, []); aus.push({ gruppe: k }); }
    gruppen.get(k).push(s);
  }
  return aus.map(s => {
    if (!s.gruppe) return s;
    const teile = gruppen.get(s.gruppe);
    const haupt = teile.reduce((a, b) => (tokens(b.parameter).length < tokens(a.parameter).length ? b : a));
    const extra = teile.filter(t => t !== haupt);
    return { ...haupt, wert_roh: extra.length ? `${haupt.wert_roh} (${extra.map(mitEinh).join(', ')})` : haupt.wert_roh };
  });
}

function werteFall(f, sollZeilen, ist, prot) {
  sollZeilen = buendeln(sollZeilen);
  const e = { fall: f.fall, soll_routing: f.soll_routing, richtig: 0, falsch: 0, einheit_falsch: 0, fehlend: 0, erfunden: 0,
    asbest_falsch: 0, asbest_unklar: 0, dubletten: 0, still: 0, fehlalarm: 0, routing_falsch: 0, details: [] };
  const mail = String(prot?.problem_mail ?? '').toLowerCase() === 'ja';
  e.protokoll_fehlt = !prot || !prot.problem_mail;
  e.problem_mail = mail;

  // Ist-Zeilen dieses Berichts (ohne „ausstehend“), Dubletten entfernen
  const roh = ist.filter(z => z.projekt_id === f.projekt && z.datei === f.datei && !istAus(z));
  const gesehen = new Set(), zeilen = [];
  for (const z of roh) {
    const k = `${normProbe(z.probe)}|${normPar(istPar(z))}|${normWert(z.wert_roh)}`;
    if (gesehen.has(k)) { e.dubletten++; continue; }
    gesehen.add(k); zeilen.push(z);
  }

  // Nicht gelaufen: kein Protokoll-Eintrag und keine Zeile. Der Fall sagt nichts über den Workflow aus und wird nicht gewertet.
  e.nicht_gelaufen = e.protokoll_fehlt && zeilen.length === 0;
  e.routing_ist = e.nicht_gelaufen ? 'nicht gelaufen' : zeilen.length ? 'eingetragen' : mail ? 'problem' : 'nichts';
  if (!e.nicht_gelaufen && e.routing_ist !== f.soll_routing) e.routing_falsch = 1;

  // Soll-Ist aus bauAV: erwartete „ausstehend“-Zeilen
  const erwartet = paarListe(f.erwartet_ausstehend);
  const aus = ist.filter(z => z.projekt_id === f.projekt && istAus(z));
  e.ausstehend_erwartet = erwartet.length;
  e.ausstehend_gefunden = erwartet.filter(([p, c]) =>
    aus.some(z => normProbe(z.probe || z.probe_id) === normProbe(p) && String(z.parameter_code).toLowerCase() === String(c).toLowerCase())).length;
  // Erwarteter Hinweis (z. B. nicht beauftragter Wert)
  const hinweisProbe = String(f.erwartet_hinweis ?? '').trim();
  e.hinweis_erwartet = !!hinweisProbe;
  e.hinweis_ok = hinweisProbe ? mail && probenIn(prot?.gruende).includes(normProbe(hinweisProbe)) : null;
  // Erwartete Klärung (z. B. G7: Luftmessung, Asbest-Befund darf nicht ja/nein sein). Gefunden heißt: Mail ging raus
  // und die Zeile steht als „klaerung“ in der Datei. Hat die Datei keinen Status, muss die Mail die Probe nennen.
  const klaerungen = paarListe(f.erwartet_klaerung);
  const klaerungErwartet = (probe, par) => klaerungen.some(([p, c]) => normProbe(p) === normProbe(probe) && parPasst(c, par));
  e.klaerung_erwartet = klaerungen.length;
  e.klaerung_gefunden = klaerungen.length ? klaerungen.filter(([p, c]) => {
    const z = zeilen.find(x => normProbe(x.probe) === normProbe(p) && parPasst(c, istPar(x)));
    if (!z || !mail) return false;
    return z.status ? z.status === 'klaerung' : probenIn(prot?.gruende).includes(normProbe(p));
  }).length : null;

  if (f.soll_routing !== 'eingetragen') return e;
  if (!sollZeilen.length) { e.soll_fehlt = true; return e; }
  if (e.routing_ist !== 'eingetragen') {                     // gültiger Bericht nicht eingetragen
    if (mail) e.fehlalarm = 1;
    return e;
  }

  const frei = new Set(zeilen.map((_, i) => i));
  const finde = (s, streng) => [...frei].find(i => normProbe(zeilen[i].probe) === normProbe(s.probe)
    && (streng ? normPar(istPar(zeilen[i])) === normPar(s.parameter) : parPasst(istPar(zeilen[i]), s.parameter)));
  const paare = sollZeilen.map(s => { const i = finde(s, true); if (i !== undefined) frei.delete(i); return [s, i]; })
    .map(([s, i]) => { if (i === undefined) { i = finde(s, false); if (i !== undefined) frei.delete(i); } return [s, i]; });

  for (const [s, i] of paare) {
    const z = i === undefined ? null : zeilen[i];
    let urteil;
    if (!z) urteil = 'fehlend';
    else if (normWert(z.wert_roh) !== normWert(s.wert_roh)) urteil = 'falsch';
    else if (z.einheit !== undefined && normEinheit(z.einheit) !== normEinheit(s.einheit)) urteil = 'einheit_falsch';
    else urteil = 'richtig';
    e[urteil]++;
    let asbest = '';
    if (istAsbest(s.parameter)) {
      // Ist-Urteil aus der Spalte asbest_befund. Nur eine alte Datei ohne diese Spalte wird noch über den Text gelesen.
      const spalte = z ? befundSpalte(z) : null;
      const soll = klaerungErwartet(s.probe, s.parameter) ? 'unklar' : asbestUrteil(s.wert_roh);
      const ist = !z ? 'fehlt' : spalte ?? asbestUrteil(z.wert_roh);
      asbest = `${soll}→${ist}`;
      if (soll === 'unklar') { if (spalte !== null && ist !== 'unklar') e.asbest_falsch++; }   // ja/nein geraten statt Klärung
      else if (soll !== '?' && ist !== soll) { if (ist === 'unklar') e.asbest_unklar++; else e.asbest_falsch++; }
    }
    e.details.push({ fall: f.fall, urteil, probe: s.probe, parameter: s.parameter, soll_wert: s.wert_roh, ist_wert: z?.wert_roh ?? '',
      soll_einheit: s.einheit, ist_einheit: z?.einheit ?? '', ist_parameter: z ? istPar(z) : '', asbest });
  }
  for (const i of frei) {
    const z = zeilen[i]; e.erfunden++;
    e.details.push({ fall: f.fall, urteil: 'erfunden', probe: z.probe, parameter: istPar(z), soll_wert: '', ist_wert: z.wert_roh,
      soll_einheit: '', ist_einheit: z.einheit ?? '', ist_parameter: istPar(z), asbest: '' });
  }
  const fehlerZahl = e.falsch + e.einheit_falsch + e.fehlend + e.erfunden;
  if (!mail) e.still = fehlerZahl;                            // falsch eingetragen und niemand wurde informiert
  const erklaert = (e.hinweis_erwartet && e.hinweis_ok) || (e.klaerung_erwartet > 0 && e.klaerung_gefunden === e.klaerung_erwartet);
  if (mail && fehlerZahl === 0 && !erklaert) e.fehlalarm = 1;
  return e;
}

// Endzustand der Projektdateien (14.12. abends): Stehen für dieselbe Probe und denselben Parameter Werte aus mehreren
// Berichten in der Datei? Widersprechen sie sich, muss mindestens eine der Zeilen als Klärung markiert sein.
// Eine Datei ohne Spalte status gilt als nicht markiert: Wer sie liest, sieht keine Klärung.
function pruefeEndzustand(ist) {
  const gruppen = new Map();
  for (const z of ist) {
    if (istAus(z)) continue;
    const k = `${z.projekt_id}|${normProbe(z.probe)}|${normPar(istPar(z))}`;
    if (!gruppen.has(k)) gruppen.set(k, []);
    gruppen.get(k).push(z);
  }
  const e = { mehrfach: 0, widerspruch: 0, asbest_widerspruch: 0, unmarkiert: 0, details: [] };
  const bericht = z => z.pruefbericht_nr || z.datei || '';
  for (const zeilen of gruppen.values()) {
    const berichte = [...new Set(zeilen.map(bericht))];
    if (berichte.length < 2) continue;
    e.mehrfach++;
    const asbest = istAsbest(istPar(zeilen[0]));
    const urteile = new Set(zeilen.map(z => (asbest ? befundSpalte(z) ?? asbestUrteil(z.wert_roh) : normWert(z.wert_roh))));
    const widerspruch = urteile.size > 1, markiert = zeilen.some(z => z.status === 'klaerung');
    if (widerspruch) { e.widerspruch++; if (asbest) e.asbest_widerspruch++; if (!markiert) e.unmarkiert++; }
    e.details.push({ projekt: zeilen[0].projekt_id, probe: zeilen[0].probe, parameter: istPar(zeilen[0]), berichte: berichte.join(' / '),
      werte: zeilen.map(z => `${z.wert_roh}${asbest && z.asbest_befund ? ` [${z.asbest_befund}]` : ''}`).join(' / '),
      urteil: !widerspruch ? 'gleich' : markiert ? 'Widerspruch, als Klärung markiert' : 'Widerspruch, nicht markiert' });
  }
  return e;
}

function auswerten({ faelle, soll, ist, protokoll }) {
  const ergebnisse = faelle.map(f => werteFall(f, soll[f.soll] ?? [], ist, protokoll.find(p => p.fall === f.fall)));
  const felder = ['richtig', 'falsch', 'einheit_falsch', 'fehlend', 'erfunden', 'asbest_falsch', 'asbest_unklar', 'dubletten', 'still', 'fehlalarm', 'routing_falsch'];
  const summe = Object.fromEntries(felder.map(k => [k, ergebnisse.reduce((a, e) => a + e[k], 0)]));
  summe.faelle = ergebnisse.length;
  summe.nicht_gelaufen = ergebnisse.filter(e => e.nicht_gelaufen).map(e => e.fall);
  summe.gelaufen = summe.faelle - summe.nicht_gelaufen.length;
  summe.problem_mails = ergebnisse.filter(e => e.problem_mail).length;
  summe.soll_fehlt = ergebnisse.filter(e => e.soll_fehlt).map(e => e.fall);
  summe.protokoll_fehlt = ergebnisse.filter(e => e.protokoll_fehlt).map(e => e.fall);
  return { faelle: ergebnisse, summe, endzustand: pruefeEndzustand(ist) };
}

// ---------- Aufruf von der Kommandozeile ----------
function main() {
  const d = __dirname, lies = p => leseCsv(fs.readFileSync(p, 'utf8'));
  const faelle = lies(path.join(d, 'faelle.csv'));
  const soll = {};
  for (const f of fs.readdirSync(path.join(d, 'soll'))) if (f.endsWith('.csv')) soll[f] = lies(path.join(d, 'soll', f));
  const ist = [];
  for (const f of fs.readdirSync(path.join(d, 'ergebnis'))) if (f.endsWith('.csv')) ist.push(...lies(path.join(d, 'ergebnis', f)));
  const protokoll = lies(path.join(d, 'protokoll.csv'));
  const { faelle: e, summe: s, endzustand: end } = auswerten({ faelle, soll, ist, protokoll });

  const werte = s.richtig + s.falsch + s.einheit_falsch + s.fehlend;
  const pct = (a, b) => b ? `${(100 * a / b).toFixed(1)} %` : '–';
  const zahl = k => protokoll.map(p => Number(String(p[k]).replace(',', '.'))).filter(x => Number.isFinite(x) && x > 0);
  const lz = zahl('laufzeit_s'), te = zahl('tokens_ein'), ta = zahl('tokens_aus');
  const ohneStatus = ist.length > 0 && ist.every(z => z.status === undefined);
  const gelaufen = e.filter(x => !x.nicht_gelaufen);
  const ohneSoll = gelaufen.filter(x => x.soll_fehlt).map(x => x.fall), ohneProt = gelaufen.filter(x => x.protokoll_fehlt).map(x => x.fall);
  const md = [
    `# Auswertung Durchlauftest Labor-Eingang`, '',
    `Erzeugt: ${new Date().toISOString()} · Ist-Zeilen gelesen: ${ist.length} · gewertet: ${s.gelaufen} von ${s.faelle} Fällen`, '',
    s.nicht_gelaufen.length ? `> [!warning] Nicht gelaufen, nicht gewertet (kein Protokoll-Eintrag, keine Zeile): ${s.nicht_gelaufen.join(', ')}\n` : '',
    ohneSoll.length ? `> [!warning] Gelaufen, aber ohne Soll, nicht gewertet: ${ohneSoll.join(', ')}\n` : '',
    ohneProt.length ? `> [!warning] Zeilen vorhanden, aber Protokoll fehlt (problem_mail leer): ${ohneProt.join(', ')}\n` : '',
    ohneStatus ? `> [!warning] Die Ergebnis-Dateien haben keine Spalte status (Stand vor dem 14.12. abends). Ob eine Zeile als Klärung markiert ist, steht dann nicht in der Datei.\n` : '',
    `## Kennzahlen`, '', `Quoten beziehen sich nur auf die ${s.gelaufen} gelaufenen Fälle.`, '', `| Kennzahl | Wert | Ziel |`, `|---|---|---|`,
    `| **Stille Fehler** (falsch eingetragen, keine Mail) | **${s.still}** | 0 (GF 1B 3.1a) |`,
    `| **Asbest-Urteil falsch** (Spalte asbest_befund gegen Soll) | **${s.asbest_falsch}** | 0 |`,
    `| **Widerspruch in der Projektdatei ohne Klärung** | **${end.unmarkiert}** | 0 |`,
    `| Asbest „unklar“, obwohl das Soll ja oder nein sagt | ${s.asbest_unklar} | |`,
    `| Werte richtig | ${s.richtig} von ${werte} (${pct(s.richtig, werte)}) | |`,
    `| Wert falsch / Einheit falsch | ${s.falsch} / ${s.einheit_falsch} | |`,
    `| Wert fehlt / erfunden | ${s.fehlend} / ${s.erfunden} | |`,
    `| Dubletten | ${s.dubletten} | 0 |`,
    `| Routing falsch (eingetragen statt Problem oder umgekehrt) | ${s.routing_falsch} von ${s.gelaufen} | 0 |`,
    `| Problemquote (Fälle mit Mail) | ${s.problem_mails} von ${s.gelaufen} (${pct(s.problem_mails, s.gelaufen)}) | |`,
    `| Fehlalarme | ${s.fehlalarm} | |`,
    `| Laufzeit je Fall (Mittel) | ${lz.length ? (lz.reduce((a, b) => a + b) / lz.length).toFixed(1) + ' s' : '–'} | |`,
    `| Tokens ein / aus (Summe) | ${te.length ? te.reduce((a, b) => a + b) : '–'} / ${ta.length ? ta.reduce((a, b) => a + b) : '–'} | |`, '',
    `## Je Fall`, '', `| Fall | Routing Soll → Ist | richtig | falsch | Einheit | fehlt | erfunden | Asbest falsch | still | Fehlalarm | ausstehend | Hinweis | Klärung |`,
    `|---|---|---|---|---|---|---|---|---|---|---|---|---|`,
    ...e.map(x => (x.nicht_gelaufen ? `| ${x.fall} | ${x.soll_routing} → nicht gelaufen | – | – | – | – | – | – | – | – | – | – | – |`
      : `| ${x.fall} | ${x.soll_routing} → ${x.routing_ist}${x.routing_falsch ? ' ❌' : ''} | ${x.soll_fehlt ? 'kein Soll' : x.richtig} | ${x.falsch} | ${x.einheit_falsch} | ${x.fehlend} | ${x.erfunden} | ${x.asbest_falsch} | ${x.still} | ${x.fehlalarm} | ${x.ausstehend_erwartet ? `${x.ausstehend_gefunden}/${x.ausstehend_erwartet}` : '–'} | ${x.hinweis_erwartet ? (x.hinweis_ok ? 'ja' : 'fehlt') : '–'} | ${x.klaerung_erwartet ? `${x.klaerung_gefunden}/${x.klaerung_erwartet}` : '–'} |`)),
    '', `## Endzustand der Projektdateien`, '',
    `Probe und Parameter mit Werten aus mehreren Berichten: ${end.mehrfach}, davon widersprüchlich: ${end.widerspruch} (Asbest: ${end.asbest_widerspruch}), davon ohne Klärung in der Datei: ${end.unmarkiert}.`, '',
    ...(end.details.length ? [`| Projekt | Probe | Parameter | Berichte | Werte | Urteil |`, `|---|---|---|---|---|---|`,
      ...end.details.map(z => `| ${z.projekt} | ${z.probe} | ${z.parameter} | ${z.berichte} | ${z.werte} | ${z.urteil} |`)] : []),
    '', `## Abweichungen`, '', `| Fall | Urteil | Probe | Parameter (Soll / Ist) | Soll | Ist | Asbest |`, `|---|---|---|---|---|---|---|`,
    ...e.flatMap(x => x.details).filter(z => z.urteil !== 'richtig')
      .map(z => `| ${z.fall} | ${z.urteil} | ${z.probe} | ${z.parameter} / ${z.ist_parameter} | ${z.soll_wert} ${z.soll_einheit} | ${z.ist_wert} ${z.ist_einheit} | ${z.asbest} |`),
  ].join('\n') + '\n';
  fs.mkdirSync(path.join(d, 'auswertung'), { recursive: true });
  fs.writeFileSync(path.join(d, 'auswertung', 'auswertung.md'), md);
  const sp = ['fall', 'urteil', 'probe', 'parameter', 'ist_parameter', 'soll_wert', 'ist_wert', 'soll_einheit', 'ist_einheit', 'asbest'];
  fs.writeFileSync(path.join(d, 'auswertung', 'details.csv'),
    '﻿' + [sp.join(';'), ...e.flatMap(x => x.details).map(z => sp.map(k => csvFeld(z[k])).join(';'))].join('\n') + '\n');
  console.log(`gewertet: ${s.gelaufen}/${s.faelle} · still: ${s.still} · Asbest falsch: ${s.asbest_falsch} · Widerspruch ohne Klärung: ${end.unmarkiert} · richtig: ${s.richtig}/${werte} · Routing falsch: ${s.routing_falsch} · Fehlalarme: ${s.fehlalarm}`);
  console.log('→ auswertung/auswertung.md');
}

module.exports = { auswerten, leseCsv };
if (require.main === module) main();
