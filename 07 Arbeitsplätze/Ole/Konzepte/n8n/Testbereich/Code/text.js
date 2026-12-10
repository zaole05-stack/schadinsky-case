// Text vereinheitlichen: aus jedem Eingangsweg wird { ...Maildaten, text, scan } – ein Item je Datei.
// Die Maildaten holen wir über die Item-Verknüpfung vom Knoten „Eingang“ zurück.
const dateien = new Map();
$input.all().forEach((item, i) => {
  const quelle = $('Eingang').itemMatching(i);
  const meta = quelle.json;
  const id = meta.datei_id ?? meta.dateiname;               // Mail-ID + Anhang, sonst Dateiname (D4)
  if (!dateien.has(id)) {
    dateien.set(id, { json: { ...meta, zeilen: [] }, binary: quelle.binary });
  }
  const d = dateien.get(id).json;
  if (typeof item.json.text === 'string') {
    d.zeilen.push(item.json.text);                       // PDF oder Text/CSV
  } else {
    d.zeilen.push(Object.entries(item.json).map(([k, v]) => `${k}: ${v}`).join(' | ')); // Excel: eine Zeile je Tabellenzeile, mit Spaltenname
  }
});
return [...dateien.values()].map(({ json, binary }) => {
  const text = json.zeilen.join('\n');
  delete json.zeilen;
  // Eingescanntes PDF: kaum Text. Bis der Bild-Weg steht, geht es als Problem an die Sammeladresse.
  const scan = json.dateityp === 'pdf' && text.replace(/\s/g, '').length < 30;
  return { json: { ...json, text, scan }, binary };
});
