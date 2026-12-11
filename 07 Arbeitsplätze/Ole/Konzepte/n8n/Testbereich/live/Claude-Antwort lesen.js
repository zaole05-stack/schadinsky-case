// Claude-Antwort lesen: Claude liest das PDF direkt und antwortet mit JSON als Text.
// Daraus wird dasselbe Format wie beim KI-Knoten mit festem Schema: { output: {...} }.
return $input.all().map((item, i) => {
  const c = item.json.content;
  const roh = Array.isArray(c) ? c.map(t => t.text ?? '').join('\n')
    : typeof c === 'string' ? c : (item.json.text ?? '');
  const start = roh.indexOf('{'), ende = roh.lastIndexOf('}');
  try {
    if (start < 0 || ende <= start) throw new Error('kein JSON');
    const output = JSON.parse(roh.slice(start, ende + 1));
    if (!Array.isArray(output.messungen)) throw new Error('messungen fehlt');
    return { json: { output, quelle: 'claude' }, pairedItem: i };
  } catch (e) {
    return { json: { output: {}, quelle: 'claude', ki_fehler: `Antwort von Claude nicht lesbar (${e.message})` }, pairedItem: i };
  }
});
