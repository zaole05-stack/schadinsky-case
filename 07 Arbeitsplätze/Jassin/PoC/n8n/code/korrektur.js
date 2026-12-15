// Knoten "Korrektur prüfen": Korrektur der PL (JSON) prüfen und als Kandidat für gw_kandidaten vorbereiten.
// Eine Korrektur wird nie direkt zur Regel. Erst Blanco bestätigt (Workflow "Grenzwert-Kandidaten bestätigen").
const BEWERTUNGEN = ['Befund', 'Kein Befund', 'Prüfung erforderlich'];
const heute = new Date().toISOString();
return $input.all().map((item, i) => {
  const k = item.json;
  const m = k.messung ?? {};
  const fehler = [];
  if (!k.person) fehler.push('person fehlt');
  if (!m.parameter) fehler.push('messung.parameter fehlt');
  if (!BEWERTUNGEN.includes(k.bewertung_neu)) fehler.push(`bewertung_neu muss ${BEWERTUNGEN.join(' / ')} sein`);
  if (!k.grund || String(k.grund).trim().length < 10) fehler.push('grund fehlt oder ist zu kurz (mind. 10 Zeichen)');
  if (!['projekt', 'allgemein'].includes(k.geltung)) fehler.push('geltung muss "projekt" oder "allgemein" sein');
  if (k.grenzwert_neu != null && !(Number(k.grenzwert_neu) > 0)) fehler.push('grenzwert_neu muss eine Zahl > 0 sein');
  if (k.grenzwert_neu != null && (!k.quelle || k.quelle === 'Erfahrung')) fehler.push('Ein neuer Grenzwert braucht eine Fundstelle (quelle)');
  if (fehler.length) return { json: { ok: false, fehler, eingang: k } };
  const fall = m.grenzwert_fall ?? {};
  const merkmale = {};
  for (const id of [].concat(k.merkmale_relevant ?? [])) if (m.merkmale?.[id] !== undefined) merkmale[id] = m.merkmale[id];
  return { json: { ok: true, zeile: {
    kandidat_id: `K-${heute.slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 8)}`,
    quelle: 'korrektur', status: 'offen', projekt_id: String(k.projekt_id ?? m.projekt_id ?? ''),
    parameter: String(m.parameter), materialklasse: fall.materialklasse ?? '', bundesland: fall.bundesland ?? '',
    bewertung_alt: m.bewertung ?? '', bewertung_neu: k.bewertung_neu, grund: String(k.grund), geltung: k.geltung, person: String(k.person),
    daten: JSON.stringify({ material: m.Material ?? m.material ?? '', bauteil: m.Bauteil ?? '', ergebnis_roh: m.ergebnis_roh ?? '', einheit: m.einheit ?? '',
      merkmale, grenzwert_neu: k.grenzwert_neu ?? null, einheit_neu: k.einheit_neu ?? null, bezug_neu: k.bezug_neu ?? null, quelle: k.quelle ?? 'Erfahrung' }),
    entschieden_von: '', entschieden_am: '' } } };
});
