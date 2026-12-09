// Prüfen: Werte aus der KI normalisieren und 100-%-Check gegen den Originaltext (Textebene).
// Die Zuordnung zum Projekt passiert danach im Knoten „Zuordnen und eintragen“.

const zahl = s => Number(s.replace(/\./g, '').replace(',', '.')); // 4.800 -> 4800, 12,4 -> 12.4
function wertArt(roh) {
  const t = roh.toLowerCase();
  if (t === 'nachgewiesen') return ['positiv', null];
  if (t === 'nicht nachgewiesen') return ['negativ', null];
  if (/^n\.\s*n\.?$/.test(t)) return ['nn', null];
  if (/^<\s*\d{1,3}(\.\d{3})*(,\d+)?$/.test(roh) || /^<\s*\d+(,\d+)?$/.test(roh)) return ['kleiner_bg', zahl(roh.replace('<', '').trim())];
  if (/^\d{1,3}(\.\d{3})*(,\d+)?$/.test(roh) || /^\d+(,\d+)?$/.test(roh)) return ['zahl', zahl(roh)];
  return ['unklar', null];
}
const flach = s => String(s ?? '').replace(/\s+/g, ' ').trim();

return $input.all().map((item, i) => {
  const quelle = $('Text vereinheitlichen').itemMatching(i);
  const meta = quelle.json;
  const ki = item.json.output ?? {};
  // Vergleichstext: die Textebene des Dokuments, unabhängig davon, was die KI gelesen hat
  // (bei PDFs liest die KI die Datei selbst oder den OCR-Text, nicht diese Textebene).
  const vergleich = meta.text;
  const textZeilen = vergleich.split(/\r?\n/).map(flach);
  const probleme = [];
  if (item.json.ki_fehler) probleme.push(item.json.ki_fehler);
  probleme.push(...(item.json.abweichungen ?? []));            // Claude und Mistral uneinig (nur PDF)

  const messungen = (ki.messungen ?? []).map(m => {
    const wert_roh = flach(m.wert_roh);
    const [wert_art, wert_zahl] = wertArt(wert_roh);
    // Wert und Probe müssen wörtlich im Dokument stehen, in derselben Zeile.
    // Ausnahme Block-Layout: Probe steht in einer Kopfzeile darüber, der Wert in der Zeile mit dem Parameter.
    const imText = textZeilen.some(z => z.includes(flach(m.probe)) && z.includes(wert_roh))
      || textZeilen.some(z => z.includes(flach(m.parameter)) && z.includes(wert_roh)) && vergleich.includes(flach(m.probe));
    if (!imText) probleme.push(`Wert ${wert_roh} zu ${m.probe}/${m.parameter} steht so nicht im Dokument`);
    if (wert_art === 'unklar') probleme.push(`Wert ${wert_roh} zu ${m.probe}/${m.parameter} nicht lesbar`);
    return {
      probe: flach(m.probe), parameter: flach(m.parameter), wert_roh, wert_art, wert_zahl,
      einheit: flach(m.einheit) || '–', labornummer: m.labornummer ?? null, seite: m.seite ?? null,
    };
  });
  if (messungen.length === 0) probleme.push('Keine Messwerte erkannt');

  const labor_auftragsnummer = flach(ki.labor_auftragsnummer);
  const projekt_referenz = flach(ki.projekt_referenz) || null;

  return {
    json: {
      status: probleme.length ? 'problem' : 'gelesen',
      probleme,
      labor_auftragsnummer,
      projekt_referenz,
      pruefbericht_nr: flach(ki.pruefbericht_nr) || null,
      labor: flach(ki.labor) || null,
      datei: meta.dateiname,
      absender: meta.absender,
      eingang: meta.eingang,
      messungen,
    },
    binary: quelle.binary,
  };
});
