// Knoten "Kandidaten auswählen": offene Kandidaten bündeln, ordnen, höchstens 10 als Formular für Blanco.
// Reihenfolge: Korrekturen (je öfter gleich korrigiert, desto weiter oben), dann Agent-Vorschläge. Reine Lücken nur als Zählung.
const zeilen = $input.all().map(i => i.json).filter(z => z.kandidat_id && z.status === 'offen');
const gruppen = new Map();
for (const z of zeilen) {
  if (z.quelle === 'luecke') continue;
  const d = JSON.parse(z.daten || '{}');
  const k = [z.quelle, z.parameter, z.materialklasse, z.bundesland, z.bewertung_neu, JSON.stringify(d.merkmale ?? {}), d.grenzwert_neu ?? ''].join('|');
  if (!gruppen.has(k)) gruppen.set(k, { haupt: z, alle: [] });
  gruppen.get(k).alle.push(z);
}
const liste = [...gruppen.values()].sort((a, b) =>
  (a.haupt.quelle === 'korrektur' ? 0 : 1) - (b.haupt.quelle === 'korrektur' ? 0 : 1) || b.alle.length - a.alle.length).slice(0, 10);
const luecken = zeilen.filter(z => z.quelle === 'luecke').length;
const text = (g) => {
  const z = g.haupt; const d = JSON.parse(z.daten || '{}');
  if (z.quelle === 'agent') {
    const v = d.vorschlag ?? {};
    return `${z.kandidat_id} · Agent-Vorschlag: ${z.parameter} (${z.materialklasse}, ${z.bundesland}) = ${v.grenzwert ?? '?'} ${v.einheit ?? ''} ${v.bezug ?? ''} laut ${v.rechtsgrundlage ?? '?'} · ${v.url ?? ''}`;
  }
  return `${z.kandidat_id} · ${g.alle.length}× korrigiert: ${z.parameter} in ${d.material || z.materialklasse} (${z.bundesland}) von „${z.bewertung_alt}“ zu „${z.bewertung_neu}“. Grund: ${z.grund} (${z.person}, Geltung: ${z.geltung})`;
};
const felder = liste.map(g => ({ fieldLabel: text(g), fieldType: 'dropdown', requiredField: true,
  fieldOptions: { values: [{ option: 'später' }, { option: 'bestätigen (allgemein)' }, { option: 'nur für dieses Projekt' }, { option: 'verwerfen' }] } }));
if (!felder.length) felder.push({ fieldLabel: 'Keine offenen Kandidaten. Absenden beendet.', fieldType: 'dropdown', requiredField: false, fieldOptions: { values: [{ option: 'ok' }] } });
return [{ json: { felder, gruppen: liste.map(g => ({ label: text(g), ids: g.alle.map(z => z.kandidat_id), haupt: g.haupt })), luecken_offen: luecken } }];
