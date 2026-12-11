// Unterordner merken: je Projekt die Ordner „bauAV“ (lesen) und „laborberichte“ (Ablage unseres Ergebnisses).
const projekte = new Map($('Projektordner').all().map(i => [i.json.id, i.json.projekt]));
const out = [];
$input.all().forEach((item, i) => {
  const j = item.json;
  // Runde 4 (R4-03): Projektordner ließ sich nicht öffnen -> Sperr-Eintrag, damit für dieses Projekt nichts geschrieben wird.
  if (j.error) {
    const projekt = $('Projektordner').itemMatching(i)?.json?.projekt;
    if (projekt) out.push({ json: { projekt, art: 'fehler', grund: `Projektordner „${projekt}“ nicht lesbar (${j.error?.message ?? j.error})` } });
    return;
  }
  if (!j.folder || !j.id) return;
  const projekt = projekte.get(j.parentReference?.id) ?? $('Projektordner').itemMatching(i)?.json?.projekt;
  const art = ['bauAV', 'laborberichte'].find(n => n.toLowerCase() === String(j.name).toLowerCase());
  if (projekt && art) out.push({ json: { projekt, art, id: j.id } });
});
return out.length ? out : [{ json: { leer: true } }];
