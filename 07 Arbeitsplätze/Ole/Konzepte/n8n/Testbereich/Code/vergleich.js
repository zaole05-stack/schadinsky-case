// Leser vergleichen: Claude (PDF direkt) und Mistral (OCR mit Layout) lesen denselben Bericht unabhängig.
// Weicht ein Wert ab oder fehlt er bei einem der beiden, wird der Bericht ein Problemfall.
// Weiter geht Claudes Ergebnis, die Abweichungen hängen als Liste dran.
const schluessel = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9äöüß]/g, '');  // „PAK (EPA 16)“ = „PAK EPA 16“
const wert = s => String(s ?? '').replace(/\s+/g, '');                                  // „< 0,5“ = „<0,5“

const claude = [], mistral = new Map();
$input.all().forEach((item, i) => {
  const datei = $('Text vereinheitlichen').itemMatching(i).json.dateiname;
  if (item.json.quelle === 'claude') claude.push({ item, i, datei });
  else mistral.set(datei, item.json.output ?? {});
});

return claude.map(({ item, i, datei }) => {
  const a = item.json.output ?? {};
  const b = mistral.get(datei);
  const abweichungen = [];
  if (!b) abweichungen.push('Zweitleser Mistral hat kein Ergebnis geliefert');
  else if (!item.json.ki_fehler) {
    if (wert(a.labor_auftragsnummer) !== wert(b.labor_auftragsnummer))
      abweichungen.push(`Labor-Auftragsnummer: Claude „${a.labor_auftragsnummer ?? ''}“, Mistral „${b.labor_auftragsnummer ?? ''}“`);
    const key = m => schluessel(m.probe) + '|' + schluessel(m.parameter);
    const mb = new Map((b.messungen ?? []).map(m => [key(m), m]));
    const gesehen = new Set();
    for (const m of a.messungen ?? []) {
      const k = key(m);
      gesehen.add(k);
      const n = mb.get(k);
      if (!n) abweichungen.push(`${m.probe}/${m.parameter}: nur Claude liest ${m.wert_roh}`);
      else if (wert(m.wert_roh) !== wert(n.wert_roh))
        abweichungen.push(`${m.probe}/${m.parameter}: Claude ${m.wert_roh}, Mistral ${n.wert_roh}`);
    }
    for (const [k, n] of mb) if (!gesehen.has(k)) abweichungen.push(`${n.probe}/${n.parameter}: nur Mistral liest ${n.wert_roh}`);
  }
  return { json: { output: a, ki_fehler: item.json.ki_fehler, abweichungen }, pairedItem: i };
});
