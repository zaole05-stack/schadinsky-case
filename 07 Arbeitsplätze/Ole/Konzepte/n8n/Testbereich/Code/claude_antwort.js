// Claude-Antwort lesen: Claude liest das PDF direkt und antwortet mit JSON als Text.
// Daraus wird dasselbe Format wie beim KI-Knoten mit festem Schema: { output: {...} }.
// Runde 4: „Claude liest PDF“ gibt die volle Antwort (simplify: false). Daraus kommen stop_reason, Token und Modell.
//  - stop_reason ist nicht „end_turn“: Antwort abgeschnitten, nicht verwenden (R4-04).
//  - Form prüfen: messungen ist eine Liste, probe, parameter und wert_roh sind Text (R4-05). Eine Zahl als wert_roh
//    hätte die Schreibweise des Labors schon verloren („3.100“ -> 3.1).
//  - Nur Text-Blöcke zählen, Denk-Blöcke und Code-Zäune („```json“) werden übersprungen.
return $input.all().map((item, i) => {
  const j = item.json;
  const c = j.content;
  const roh = Array.isArray(c) ? c.filter(t => t.type === 'text' || (!t.type && t.text)).map(t => t.text ?? '').join('\n')
    : typeof c === 'string' ? c : (j.text ?? '');
  const ohneZaun = roh.replace(/^[\s\S]*?```(?:json)?\s*/i, m => (roh.includes('```') ? '' : m)).replace(/```[\s\S]*$/, '');
  const start = ohneZaun.indexOf('{'), ende = ohneZaun.lastIndexOf('}');
  // K1: Verbrauch je Bericht, für die Kosten im Business Case
  const verbrauch = { tokens_ein: j.usage?.input_tokens ?? null, tokens_aus: j.usage?.output_tokens ?? null, modell: j.model ?? null };
  try {
    if (j.stop_reason && j.stop_reason !== 'end_turn') throw Object.assign(new Error(j.stop_reason), { abgeschnitten: true });
    if (start < 0 || ende <= start) throw new Error('kein JSON');
    const output = JSON.parse(ohneZaun.slice(start, ende + 1));
    if (!Array.isArray(output.messungen)) throw new Error('messungen fehlt oder ist keine Liste');
    output.messungen.forEach((m, k) => {
      for (const feld of ['probe', 'parameter', 'wert_roh'])
        if (typeof m?.[feld] !== 'string' || !m[feld].trim()) throw new Error(`messungen[${k}].${feld} ist kein Text`);
    });
    return { json: { output, quelle: 'claude', ...verbrauch }, pairedItem: i };
  } catch (e) {
    const ki_fehler = e.abgeschnitten ? `Antwort von Claude abgeschnitten (${e.message}), Werte nicht verwendet`
      : `Antwort von Claude nicht lesbar (${e.message})`;
    return { json: { output: {}, quelle: 'claude', ki_fehler, ...verbrauch }, pairedItem: i };
  }
});
