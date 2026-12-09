// OCR-Text übernehmen: der Text aus Mistral OCR (Tabellen als Markdown) wird zum Lesetext für die KI.
return $input.all().map((item, i) => {
  const o = item.json;
  const text = o.extractedText ?? (o.pages ?? []).map(p => p.markdown ?? '').join('\n');
  return { json: { text }, pairedItem: i };
});
