// Mail-Text bauen: verständliche Erklärung oben, technische Angaben unten.
// Fällt die KI aus, steht ein fester Standardtext da. Die Meldung geht nie verloren.
// Runde 4 (Si5): Schlüssel, Adressen, Pfade und IDs schwärzen und die Meldung kürzen,
// bevor sie an die KI und in die Mail geht. Die volle Meldung steht weiter im Lauf in n8n (Link unten in der Mail).
const MAX_ZEICHEN = 300;
const schwaerzen = t => String(t ?? '')
  .replace(/\b(Bearer|Basic)\s+[\w.~+\/-]+=*/gi, '$1 [Schlüssel]')
  .replace(/\b(sk|pk|key|token|api)[-_][\w-]{10,}/gi, '[Schlüssel]')
  .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[Adresse]')
  .replace(/https?:\/\/[^\s'"<>)]+/gi, '[Pfad]')
  .replace(/\b[A-Za-z]:\\[^\s'",)]+/g, '[Pfad]')
  .replace(/(^|[\s'"(=])(\/[\w.%~-]+){2,}\/?/g, '$1[Pfad]')
  .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, '[ID]')
  .replace(/\b(?=[\w-]*\d)(?=[\w-]*[A-Za-z])[\w-]{16,}\b/g, '[ID]');
const kuerzen = t => (t.length > MAX_ZEICHEN ? t.slice(0, MAX_ZEICHEN - 1).trimEnd() + '…' : t);
const STANDARD = {
  zugang: 'Ein Programm konnte sich bei einem Dienst nicht anmelden. Der Zugang ist abgelaufen oder falsch eingetragen.',
  nicht_erreichbar: 'Ein Dienst war gerade nicht erreichbar. Meist ist das nach einigen Minuten von selbst behoben.',
  limit: 'Ein Dienst hat die Anfrage abgelehnt, weil ein Kontingent aufgebraucht ist.',
  nicht_gefunden: 'Eine Datei oder ein Ordner wurde nicht gefunden. Vielleicht wurde er verschoben oder umbenannt.',
  sonstiges: 'Im automatischen Ablauf ist ein unerwarteter Fehler aufgetreten.',
};
return $input.all().map((item, i) => {
  const f = $('Fehler aufbereiten').itemMatching(i).json;
  const k = item.json.output;
  const ok = k && k.was_passiert && k.was_tun;
  const teil = ok
    ? `Was ist passiert?\n${k.was_passiert}\n\nWas bedeutet das?\n${k.folgen ?? ''}\n\nWas ist zu tun?\n${k.was_tun}\n\nWer kümmert sich?\n${k.wer ?? 'Die Person, die den Ablauf betreut.'}`
    : `Was ist passiert?\n${STANDARD[f.art] ?? STANDARD.sonstiges}\nBetroffener Arbeitsschritt: ${f.arbeitsschritt}\n\nWas ist zu tun?\nBitte diese Mail an die Person weiterleiten, die den Ablauf betreut. Berichte, die gerade verarbeitet wurden, sind nicht verloren und können noch einmal abgelegt werden.\n\n(Eine verständliche Erklärung konnte nicht erstellt werden.)`;
  return {
    json: {
      betreff: `[Ablauf gestoppt] ${f.workflow}: ${f.arbeitsschritt}`,
      text: schwaerzen(`${teil}\n\n———\nFür die technische Betreuung:\nAblauf: ${f.workflow}\nKnoten: ${f.knoten}\nZeit: ${f.zeit}\nMeldung: ${kuerzen(String(f.meldung ?? ''))}\nLauf: [LINK]`).replace('[LINK]', f.link ?? f.lauf_id ?? 'unbekannt'),
    },
    pairedItem: i,
  };
});
