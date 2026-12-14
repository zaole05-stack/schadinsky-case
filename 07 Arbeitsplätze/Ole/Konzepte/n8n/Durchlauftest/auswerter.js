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
const asbestUrteil = w => {
  const t = String(w ?? '').toLowerCase();
  if (/nicht\s*nachgewiesen|n\.\s*n\.|negativ|kein/.test(t)) return 'nein';
  if (/nachgewiesen|positiv/.test(t)) return 'ja';
  return '?';
};
// 14.12.: Die Ergebnis-Datei hat nur 8 Spalten. Ohne Spalte parameter gilt parameter_code, ohne status heißt
// ein leerer Wert „ausstehend“, ohne Spalte einheit wird die Einheit nicht geprüft.
const istPar = z => z.parameter ?? z.parameter_code;
const istAus = z => (z.status !== undefined ? z.status === 'ausstehend' : String(z.wert_roh ?? '') === '');
const probenIn = text => (String(text ?? '').match(/[A-Za-z]+-?\d+/g) || []).map(normProbe);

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
    asbest_falsch: 0, dubletten: 0, still: 0, fehlalarm: 0, routing_falsch: 0, details: [] };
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

  e.routing_ist = zeilen.length ? 'eingetragen' : mail ? 'problem' : 'nichts';
  if (e.routing_ist !== f.soll_routing) e.routing_falsch = 1;

  // Soll-Ist aus bauAV: erwartete „ausstehend“-Zeilen
  const erwartet = String(f.erwartet_ausstehend ?? '').split('|').map(s => s.trim()).filter(Boolean);
  const aus = ist.filter(z => z.projekt_id === f.projekt && istAus(z));
  e.ausstehend_erwartet = erwartet.length;
  e.ausstehend_gefunden = erwartet.filter(x => {
    const [p, c] = x.split('/');
    return aus.some(z => normProbe(z.probe || z.probe_id) === normProbe(p) && String(z.parameter_code).toLowerCase() === String(c).toLowerCase());
  }).length;
  // Erwarteter Hinweis (z. B. nicht beauftragter Wert)
  const hinweisProbe = String(f.erwartet_hinweis ?? '').trim();
  e.hinweis_erwartet = !!hinweisProbe;
  e.hinweis_ok = hinweisProbe ? mail && probenIn(prot?.gruende).includes(normProbe(hinweisProbe)) : null;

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
      const soll = asbestUrteil(s.wert_roh), ist = z ? asbestUrteil(z.wert_roh) : 'fehlt';
      asbest = `${soll}→${ist}`;
      if (soll !== '?' && ist !== soll) e.asbest_falsch++;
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
  if (mail && fehlerZahl === 0 && !(e.hinweis_erwartet && e.hinweis_ok)) e.fehlalarm = 1;
  return e;
}

function auswerten({ faelle, soll, ist, protokoll }) {
  const ergebnisse = faelle.map(f => werteFall(f, soll[f.soll] ?? [], ist, protokoll.find(p => p.fall === f.fall)));
  const felder = ['richtig', 'falsch', 'einheit_falsch', 'fehlend', 'erfunden', 'asbest_falsch', 'dubletten', 'still', 'fehlalarm', 'routing_falsch'];
  const summe = Object.fromEntries(felder.map(k => [k, ergebnisse.reduce((a, e) => a + e[k], 0)]));
  summe.faelle = ergebnisse.length;
  summe.problem_mails = ergebnisse.filter(e => e.problem_mail).length;
  summe.soll_fehlt = ergebnisse.filter(e => e.soll_fehlt).map(e => e.fall);
  summe.protokoll_fehlt = ergebnisse.filter(e => e.protokoll_fehlt).map(e => e.fall);
  return { faelle: ergebnisse, summe };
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
  const { faelle: e, summe: s } = auswerten({ faelle, soll, ist, protokoll });

  const werte = s.richtig + s.falsch + s.einheit_falsch + s.fehlend;
  const pct = (a, b) => b ? `${(100 * a / b).toFixed(1)} %` : '–';
  const zahl = k => protokoll.map(p => Number(String(p[k]).replace(',', '.'))).filter(x => Number.isFinite(x) && x > 0);
  const lz = zahl('laufzeit_s'), te = zahl('tokens_ein'), ta = zahl('tokens_aus');
  const md = [
    `# Auswertung Durchlauftest Labor-Eingang`, '', `Erzeugt: ${new Date().toISOString()} · Ist-Zeilen gelesen: ${ist.length}`, '',
    s.soll_fehlt.length ? `> [!warning] Ohne Soll, nicht gewertet: ${s.soll_fehlt.join(', ')}\n` : '',
    s.protokoll_fehlt.length ? `> [!warning] Protokoll fehlt (problem_mail leer): ${s.protokoll_fehlt.join(', ')}\n` : '',
    `## Kennzahlen`, '', `| Kennzahl | Wert | Ziel |`, `|---|---|---|`,
    `| **Stille Fehler** (falsch eingetragen, keine Mail) | **${s.still}** | 0 (GF 1B 3.1a) |`,
    `| **Asbest-Urteil falsch** | **${s.asbest_falsch}** | 0 |`,
    `| Werte richtig | ${s.richtig} von ${werte} (${pct(s.richtig, werte)}) | |`,
    `| Wert falsch / Einheit falsch | ${s.falsch} / ${s.einheit_falsch} | |`,
    `| Wert fehlt / erfunden | ${s.fehlend} / ${s.erfunden} | |`,
    `| Dubletten | ${s.dubletten} | 0 |`,
    `| Routing falsch (eingetragen statt Problem oder umgekehrt) | ${s.routing_falsch} von ${s.faelle} | 0 |`,
    `| Problemquote (Fälle mit Mail) | ${s.problem_mails} von ${s.faelle} (${pct(s.problem_mails, s.faelle)}) | |`,
    `| Fehlalarme | ${s.fehlalarm} | |`,
    `| Laufzeit je Fall (Mittel) | ${lz.length ? (lz.reduce((a, b) => a + b) / lz.length).toFixed(1) + ' s' : '–'} | |`,
    `| Tokens ein / aus (Summe) | ${te.length ? te.reduce((a, b) => a + b) : '–'} / ${ta.length ? ta.reduce((a, b) => a + b) : '–'} | |`, '',
    `## Je Fall`, '', `| Fall | Routing Soll → Ist | richtig | falsch | Einheit | fehlt | erfunden | Asbest falsch | still | Fehlalarm | ausstehend | Hinweis |`,
    `|---|---|---|---|---|---|---|---|---|---|---|---|`,
    ...e.map(x => `| ${x.fall} | ${x.soll_routing} → ${x.routing_ist}${x.routing_falsch ? ' ❌' : ''} | ${x.soll_fehlt ? 'kein Soll' : x.richtig} | ${x.falsch} | ${x.einheit_falsch} | ${x.fehlend} | ${x.erfunden} | ${x.asbest_falsch} | ${x.still} | ${x.fehlalarm} | ${x.ausstehend_erwartet ? `${x.ausstehend_gefunden}/${x.ausstehend_erwartet}` : '–'} | ${x.hinweis_erwartet ? (x.hinweis_ok ? 'ja' : 'fehlt') : '–'} |`),
    '', `## Abweichungen`, '', `| Fall | Urteil | Probe | Parameter (Soll / Ist) | Soll | Ist | Asbest |`, `|---|---|---|---|---|---|---|`,
    ...e.flatMap(x => x.details).filter(z => z.urteil !== 'richtig')
      .map(z => `| ${z.fall} | ${z.urteil} | ${z.probe} | ${z.parameter} / ${z.ist_parameter} | ${z.soll_wert} ${z.soll_einheit} | ${z.ist_wert} ${z.ist_einheit} | ${z.asbest} |`),
  ].join('\n') + '\n';
  fs.mkdirSync(path.join(d, 'auswertung'), { recursive: true });
  fs.writeFileSync(path.join(d, 'auswertung', 'auswertung.md'), md);
  const sp = ['fall', 'urteil', 'probe', 'parameter', 'ist_parameter', 'soll_wert', 'ist_wert', 'soll_einheit', 'ist_einheit', 'asbest'];
  fs.writeFileSync(path.join(d, 'auswertung', 'details.csv'),
    '﻿' + [sp.join(';'), ...e.flatMap(x => x.details).map(z => sp.map(k => csvFeld(z[k])).join(';'))].join('\n') + '\n');
  console.log(`still: ${s.still} · Asbest falsch: ${s.asbest_falsch} · richtig: ${s.richtig}/${werte} · Routing falsch: ${s.routing_falsch} · Fehlalarme: ${s.fehlalarm}`);
  console.log('→ auswertung/auswertung.md');
}

module.exports = { auswerten, leseCsv };
if (require.main === module) main();
