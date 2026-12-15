// Knoten "Formular in Korrektur umwandeln": Eingaben aus dem Formular "PL meldet Korrektur" in das Korrektur-JSON übersetzen,
// das "Korrektur prüfen" erwartet. Die PL trägt die Angaben aus dem Gutachtenentwurf ab.
const KLASSE = { 'mineralisch': 'mineralisch', 'nicht mineralisch': 'nicht_mineralisch', 'unklar': 'unklar' };
const LAND = { 'Berlin': 'BE', 'Brandenburg': 'BB' };
const leer = v => v === undefined || v === null || String(v).trim() === '';
return $input.all().map(item => {
  const f = item.json;
  const projekt = String(f['Projektnummer'] ?? '').trim();
  const grenzwert = leer(f['Neuer Grenzwert in mg/kg (optional)']) ? null : Number(String(f['Neuer Grenzwert in mg/kg (optional)']).replace(',', '.'));
  return { json: {
    aktion: 'korrektur', person: String(f['Ihr Name'] ?? '').trim(), projekt_id: projekt,
    messung: {
      probe: f['Probe'] ?? '', parameter: String(f['Parameter'] ?? '').trim(), Material: f['Material'] ?? '',
      ergebnis_roh: f['Messwert laut Labor'] ?? '', einheit: f['Einheit'] ?? '', bewertung: f['Bewertung im Entwurf'] ?? '',
      projekt_id: projekt,
      grenzwert_fall: { bundesland: LAND[f['Bundesland']] ?? '', materialklasse: KLASSE[f['Materialklasse']] ?? 'unklar' },
    },
    bewertung_neu: f['Richtige Bewertung'], grund: f['Begründung'] ?? '',
    geltung: f['Gilt für'] === 'Nur dieses Projekt' ? 'projekt' : 'allgemein',
    grenzwert_neu: grenzwert, einheit_neu: grenzwert ? 'mg/kg' : null,
    quelle: leer(f['Fundstelle (Pflicht bei neuem Grenzwert)']) ? 'Erfahrung' : f['Fundstelle (Pflicht bei neuem Grenzwert)'],
    merkmale_relevant: [],
  } };
});
