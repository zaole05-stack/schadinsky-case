// Mail-Text bauen: verständliche Erklärung oben, technische Angaben unten.
// Fällt die KI aus, steht ein fester Standardtext da. Die Meldung geht nie verloren.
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
      text: `${teil}\n\n———\nFür die technische Betreuung:\nAblauf: ${f.workflow}\nKnoten: ${f.knoten}\nZeit: ${f.zeit}\nMeldung: ${f.meldung}\nLauf: ${f.link ?? f.lauf_id ?? 'unbekannt'}`,
    },
    pairedItem: i,
  };
});
