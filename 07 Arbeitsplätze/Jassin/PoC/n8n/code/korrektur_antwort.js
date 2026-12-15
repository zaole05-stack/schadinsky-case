// Knoten "Antwort (JSON)": Rückmeldung an den Aufrufer (Elouans UI), je Korrektur ein Item.
return $('Korrektur prüfen').all().map(i => ({ json: i.json.ok
  ? { ok: true, kandidat_id: i.json.zeile.kandidat_id, status: 'offen', hinweis: 'Gespeichert. Wird Blanco zur Bestätigung vorgelegt.' }
  : { ok: false, fehler: i.json.fehler } }));
