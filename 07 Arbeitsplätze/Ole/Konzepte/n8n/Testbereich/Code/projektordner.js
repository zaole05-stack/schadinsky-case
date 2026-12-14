// Projektordner: nur Ordner unter „Projekte“ (z. B. F00-SIM). Kein Ordner gefunden: Leer-Item, damit Berichte nicht verloren gehen.
// 14.12. (Vorgabe Ole): Abgeschlossene Projekte werden nicht durchsucht, das spart je Projekt drei bis vier OneDrive-Aufrufe.
// Merkmal: Datei „_abgeschlossen_<projekt>.txt“ im Ordner Projekte (schreibt „Abschluss prüfen“, sobald nichts mehr aussteht).
// Ausnahme: Nennt ein Bericht dieses Laufs das Projekt (Kundenreferenz oder Ablageordner), wird es doch geöffnet,
// sonst ginge ein Korrekturbericht als „steht nicht in bauAV“ an die Sammeladresse.
// Wieder durchsuchen (z. B. Nachbeauftragung): Merkdatei löschen.
const kennung = s => String(s ?? '').toUpperCase().replace(/\s+/g, '');
const eintraege = $input.all().map(i => i.json);
const fertig = new Set(eintraege.filter(j => !j.folder && /^_abgeschlossen_.+\.txt$/i.test(j.name ?? ''))
  .map(j => kennung(j.name.slice('_abgeschlossen_'.length, -'.txt'.length))));
let berichte = [];
try { berichte = $('Werte prüfen').all().map(i => i.json); } catch (e) { berichte = []; }
const genannt = new Set(berichte.flatMap(r => [r.projekt_referenz, r.projekt_ordner]).filter(Boolean).map(kennung));
const ordner = eintraege.filter(j => j.folder && j.id && j.name)
  .filter(j => !fertig.has(kennung(j.name)) || genannt.has(kennung(j.name)));
return ordner.length ? ordner.map(j => ({ json: { projekt: j.name, id: j.id } })) : [{ json: { leer: true } }];
