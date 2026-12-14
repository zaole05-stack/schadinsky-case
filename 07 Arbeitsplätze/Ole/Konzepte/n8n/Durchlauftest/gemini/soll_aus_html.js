// Erzeugt das Soll für die Gemini-Fälle maschinell aus dem HTML-Quelltext der Berichte.
// Kein Sprachmodell liest dabei den Bericht: die Werte kommen aus den Tabellenzellen des HTML,
// aus dem auch das PDF gedruckt wird. So prüft der Durchlauftest nicht das Lesemodell gegen sich selbst (Regel 6).
// Aufruf: node soll_aus_html.js   (im Ordner gemini) → schreibt ../soll/soll_G*.csv
const fs = require('fs'), path = require('path');

const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
const zelle = s => ent(s.replace(/<sup>[\s\S]*?<\/sup>/gi, '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''))
  .replace(/\s+/g, ' ').trim();
const tabellen = html => [...html.matchAll(/<table[\s\S]*?<\/table>/gi)].map(t =>
  [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(r => [...r[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => zelle(c[1]))));

const LEER = new Set(['–', '-', '—', '']);
const PROBE = /^([A-Z]{1,4}-\d+)\b/;
// „4.120mg/kg“ → ["4.120", "mg/kg"]; „< 0,05mg/kg“ → ["< 0,05", "mg/kg"]; Text bleibt ganz
const trenne = w => { const m = w.match(/^([<>≤≥]?\s*[\d.,]+)\s*([A-Za-zµ%][^\d]*)$/); return m ? [m[1].trim(), m[2].trim()] : [w, '']; };

function soll(html) {
  const out = [];
  for (const t of tabellen(html)) {
    const kopf = t[0].map(x => x.toLowerCase());
    const iPar = kopf.findIndex(x => x.startsWith('parameter'));
    if (iPar < 0) continue;
    const iProbe = kopf.findIndex(x => x === 'probe');
    const iWert = kopf.findIndex(x => /^(ergebnis|messwert|wert)$/.test(x));
    const iEinh = kopf.findIndex(x => x === 'einheit');
    const matrix = t[0].map((x, i) => [x.match(PROBE)?.[1], i]).filter(([p]) => p);
    let letzte = '';
    for (const r of t.slice(1)) {
      if (iProbe >= 0 && iWert >= 0) {                       // Langformat: Probe | Parameter | Wert | Einheit
        const probe = r[iProbe] || letzte; letzte = probe;     // leere Probe = Probe der Zeile darüber
        if (LEER.has(r[iWert])) continue;                      // „–“ kommt nicht ins Soll
        const einh = iEinh >= 0 && !LEER.has(r[iEinh]) ? r[iEinh] : '';
        out.push([probe, r[iPar], r[iWert], einh]);
      } else if (matrix.length) {                              // Matrix: Parameter | Verfahren | MP-01 | MP-02
        for (const [probe, i] of matrix) {
          if (LEER.has(r[i])) continue;
          const [w, e] = trenne(r[i]);
          out.push([probe, r[iPar], w, e]);
        }
      }
    }
  }
  return out;
}

const html = path.join(__dirname, 'html'), ziel = path.join(__dirname, '..', 'soll');
for (const f of fs.readdirSync(html).filter(x => x.endsWith('.html'))) {
  const fall = f.split('_')[0];
  const zeilen = soll(fs.readFileSync(path.join(html, f), 'utf8'));
  const csv = ['probe;parameter;wert_roh;einheit;bemerkung', ...zeilen.map(z => [...z, 'aus HTML'].join(';'))].join('\n') + '\n';
  fs.writeFileSync(path.join(ziel, `soll_${fall}.csv`), '﻿' + csv);
  console.log(`${fall}: ${zeilen.length} Werte`);
}
