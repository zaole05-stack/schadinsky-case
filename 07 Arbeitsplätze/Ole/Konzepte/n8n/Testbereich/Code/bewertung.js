// Bewertung anhängen: die Einschätzung der KI kommt in die Problem-Mail.
// Die KI entscheidet nichts. Jeder Problemfall geht weiter an die Sammeladresse, ein Mensch prüft.
// Runde 4 (K7): Diese Problemarten sind immer mindestens „hoch“, egal was die KI sagt oder ob sie ausfällt.
// Hier kann ein falscher oder fehlender Wert unbemerkt in die Ergebnisliste kommen.
const STUFE = { hoch: 3, mittel: 2, niedrig: 1 };
const MINDESTENS_HOCH = [
  [/steht so nicht\b.*\bim Dokument/, 'ein gelesener Wert steht so nicht im Dokument'],
  [/fehlt aber in den gelesenen Werten/, 'eine Probe aus dem Dokument fehlt in den gelesenen Werten'],
  [/^Antwort .*(abgeschnitten|nicht lesbar)/, 'die Antwort der KI war abgeschnitten oder nicht lesbar'],
];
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
  const probleme = (fall.json.probleme ?? []).map(String);
  const gruende = MINDESTENS_HOCH.filter(([re]) => probleme.some(p => re.test(p))).map(([, g]) => g);
  if (gruende.length && dringlichkeit !== 'hoch') {
    dringlichkeit = 'hoch';
    text = `Dringlichkeit mindestens hoch, weil ${gruende.join(' und ')}.\n\n${text}`;
  }
  return { json: { ...fall.json, dringlichkeit, ki_bewertung: text }, binary: fall.binary, pairedItem: i };
});
