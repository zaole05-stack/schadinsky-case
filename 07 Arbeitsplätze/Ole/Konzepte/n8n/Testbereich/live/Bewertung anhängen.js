// Bewertung anhängen: die Einschätzung der KI kommt in die Problem-Mail.
// Die KI entscheidet nichts. Jeder Problemfall geht weiter an die Sammeladresse, ein Mensch prüft.
const STUFE = { hoch: 3, mittel: 2, niedrig: 1 };
return $input.all().map((item, i) => {
  const fall = $('Problemfall aufbereiten').itemMatching(i);
  const b = item.json.output;
  let text, dringlichkeit;
  if (b && Array.isArray(b.bewertungen)) {
    dringlichkeit = STUFE[b.dringlichkeit] ? b.dringlichkeit : 'unklar';
    const zeilen = [...b.bewertungen]
      .sort((x, y) => (STUFE[y.schwere] ?? 0) - (STUFE[x.schwere] ?? 0))
      .map(e => `- [${e.schwere ?? '?'}] ${e.einstufung ?? '?'}: ${e.problem ?? ''}\n  Begründung: ${e.begruendung ?? ''}\n  Vorschlag: ${e.empfehlung ?? ''}`);
    text = `Einschätzung der KI (ungeprüft, entscheidet nichts)\nDringlichkeit: ${dringlichkeit}\n${b.zusammenfassung ?? ''}\n\n${zeilen.join('\n')}`;
  } else {
    dringlichkeit = 'unklar';
    text = 'Einschätzung der KI nicht verfügbar. Bitte die Probleme oben selbst bewerten.';
  }
  return { json: { ...fall.json, dringlichkeit, ki_bewertung: text }, binary: fall.binary, pairedItem: i };
});
