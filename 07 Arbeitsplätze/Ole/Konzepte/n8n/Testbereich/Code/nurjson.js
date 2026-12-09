// Nur Projekt-JSONs weitergeben. Ist der Ordner leer, geht ein Leer-Item weiter, damit die Berichte nicht verloren gehen.
const dateien = $input.all().filter(i => (i.json.name ?? '').toLowerCase().endsWith('.json') && i.json.id);
return dateien.length ? dateien.map(i => ({ json: { id: i.json.id, name: i.json.name } })) : [{ json: { leer: true } }];
