// Nur manuelle Ablage: der Trigger meldet jede geänderte Datei unter „Projekte“.
// Weiter geht nur, was in Projekte/<projekt>/manuell_eingetragene_laborberichte/ liegt.
// Unsere eigenen CSVs in „laborberichte“ und Flos Dateien in „bauAV“/„mobiplan“ fallen hier raus (keine Schleife).
const out = [];
for (const item of $input.all()) {
  const f = item.json;
  if (f.folder || !f.name) continue;
  const pfad = decodeURIComponent(f.parentReference?.path ?? f.path ?? '');
  const t = pfad.match(/\/Projekte\/([^/]+)\/manuell_eingetragene_laborberichte(\/|$)/i);
  if (!t) continue;
  out.push({ json: { ...f, projekt_ordner: t[1] } });
}
return out;
