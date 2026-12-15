// Knoten "Antwort an die PL": Rückmeldung auf die Korrektur, je Korrektur ein Item.
// Titel und Text erscheinen als Abschlussseite im Formular "PL meldet Korrektur".
return $('Korrektur prüfen').all().map(i => ({ json: i.json.ok
  ? { ok: true, kandidat_id: i.json.zeile.kandidat_id, status: 'offen', titel: 'Korrektur gespeichert',
      text: `Danke. Ihre Korrektur (${i.json.zeile.kandidat_id}) liegt jetzt bei Herrn Blanco. Sie gilt erst, wenn er sie bestätigt.` }
  : { ok: false, fehler: i.json.fehler, titel: 'Nicht gespeichert',
      text: `Bitte das Formular noch einmal ausfüllen. ${i.json.fehler.join('. ')}.` } }));
