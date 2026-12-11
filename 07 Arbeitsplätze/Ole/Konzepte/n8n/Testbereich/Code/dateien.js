// Dateien wählen: aus bauAV die Laborauftragsliste, aus laborberichte unsere bisherige Ergebnis-CSV des Projekts.
const ordner = new Map($('Unterordner merken').all().filter(i => i.json.id).map(i => [i.json.id, i.json]));
const out = [];
$input.all().forEach((item, i) => {
  const j = item.json;
  // Runde 4 (R4-03): bauAV oder laborberichte ließ sich nicht auflisten -> Sperr-Eintrag für das Projekt.
  // Sperren aus „Unterordner merken“ (art „fehler“) liest „Zuordnen und eintragen“ selbst, hier nicht doppelt.
  if (j.error) {
    const u = $('Unterordner merken').itemMatching(i)?.json;
    if (u?.projekt && u.art !== 'fehler')
      out.push({ json: { projekt: u.projekt, typ: 'fehler', art: u.art, grund: `Ordner „${u.art}“ von ${u.projekt} nicht lesbar (${j.error?.message ?? j.error})` } });
    return;
  }
  if (j.folder || !j.id || !j.name) return;
  const o = ordner.get(j.parentReference?.id) ?? $('Unterordner merken').itemMatching(i)?.json;
  if (!o) return;
  const name = j.name.toLowerCase();
  if (o.art === 'bauAV' && name === 'bauav_laborauftraege.csv') out.push({ json: { projekt: o.projekt, typ: 'auftraege', id: j.id } });
  if (o.art === 'laborberichte' && name === (o.projekt + '_laborwerte.csv').toLowerCase()) out.push({ json: { projekt: o.projekt, typ: 'werte', id: j.id, groesse: j.size ?? null } });
});
return out.length ? out : [{ json: { leer: true } }];
