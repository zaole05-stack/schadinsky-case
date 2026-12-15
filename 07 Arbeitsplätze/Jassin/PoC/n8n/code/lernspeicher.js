// Knoten "Für den Lernspeicher": neue Fall-Signaturen und offene Lücken als Zeilen für die Datentabellen.
// Im Testlauf (Items mit _soll_bewertung) wird nichts gespeichert.
const messungen = $('Ergebnis').first().json.messungen;
if (messungen.some(m => m._soll_bewertung)) return [];
const ZIEL = '__ZIEL__';
const jetzt = new Date().toISOString();
if (ZIEL === 'faelle') {
  const gesehen = new Set($('Fälle laden').all().map(i => i.json.signatur).filter(Boolean));
  const neu = new Map();
  for (const m of messungen) if (m._signatur && !gesehen.has(m._signatur)) neu.set(m._signatur, { signatur: m._signatur, projekt_id: m.projekt_id ?? '' });
  return [...neu.values()].map(json => ({ json }));
}
// Kandidaten: Agent-Vorschläge und fehlende Grenzwerte, je Lücke und Projekt einmal
const kandidaten = new Map();
for (const m of messungen) {
  if (!['vorschlag', 'fehlt'].includes(m.grenzwert_status) || !m.grenzwert_luecke) continue;
  const k = `${m.grenzwert_luecke.schluessel}|${m.projekt_id ?? ''}`;
  if (kandidaten.has(k)) continue;
  kandidaten.set(k, {
    kandidat_id: `K-${jetzt.slice(0, 10).replace(/-/g, '')}-${kandidaten.size + 1}-${Math.random().toString(36).slice(2, 6)}`,
    quelle: m.grenzwert_status === 'vorschlag' ? 'agent' : 'luecke', status: 'offen', projekt_id: m.projekt_id ?? '',
    parameter: String(m.parameter), materialklasse: m.grenzwert_fall?.materialklasse ?? '', bundesland: m.grenzwert_fall?.bundesland ?? '',
    bewertung_alt: m.bewertung, bewertung_neu: '', grund: m.grenzwert_hinweis ?? '', geltung: '', person: 'Grenzwert-Pfad',
    daten: JSON.stringify({ luecke: m.grenzwert_luecke, vorschlag: m.grenzwert_vorschlag ?? null, material: m.Material ?? m.material ?? '' }),
    entschieden_von: '', entschieden_am: '',
  });
}
return [...kandidaten.values()].map(json => ({ json }));
