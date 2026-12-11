// OCR-Text übernehmen: Mistral OCR liest das PDF mit Layout (Tabellen als Markdown).
// Dieser Text geht an die KI. Geprüft wird danach trotzdem gegen die Textebene des PDFs.
return $input.all().map((item, i) => {
  const o = item.json;
  const text = o.extractedText ?? (o.pages ?? []).map(p => p.markdown ?? '').join('\n');
  return { json: { text }, pairedItem: i };
});
