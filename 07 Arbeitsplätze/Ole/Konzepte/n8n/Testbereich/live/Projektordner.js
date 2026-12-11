// Projektordner: nur Ordner unter „Projekte“ (z. B. F00-SIM). Kein Ordner gefunden: Leer-Item, damit Berichte nicht verloren gehen.
const ordner = $input.all().map(i => i.json).filter(j => j.folder && j.id && j.name);
return ordner.length ? ordner.map(j => ({ json: { projekt: j.name, id: j.id } })) : [{ json: { leer: true } }];
