// Fehler aufbereiten: was n8n beim Abbruch meldet, plus welcher Arbeitsschritt das ist.
// Die Liste unten übersetzt Knotennamen in Arbeitsschritte. Wenn Flos und Jassins Teile dazukommen, hier ergänzen.
const SCHRITTE = {
  'Outlook: neue Mail': 'Neue Mails mit Laborberichten abholen',
  'Ordner: neue Datei': 'Neue Laborberichte in den Projektordnern finden',
  'Nur manuelle Ablage': 'Manuell abgelegte Laborberichte erkennen',
  'Anhänge aufteilen': 'Anhänge aus der Mail holen',
  'KI wählen': 'Gewählte KI (Claude oder Mistral) festlegen',
  'Datei laden': 'Laborbericht aus OneDrive herunterladen',
  'PDF lesen': 'Text aus dem PDF lesen',
  'CSV/Text lesen': 'CSV-Datei lesen',
  'Excel lesen': 'Excel-Datei lesen',
  'Claude liest PDF': 'Claude liest den Bericht',
  'Mistral OCR': 'Mistral erkennt den Text im PDF',
  'OCR-Text übernehmen': 'Erkannten Text übernehmen',
  'Claude-Antwort lesen': 'Antwort von Claude auswerten',
  'Text vereinheitlichen': 'Gelesenen Text zusammenführen',
  'KI liest Bericht': 'KI liest die Werte aus dem Bericht',
  'Werte prüfen': 'Gelesene Werte gegen das Dokument prüfen',
  'Zuordnen und eintragen': 'Bericht dem Projekt zuordnen',
  'Projekte-Ordner lesen': 'Ordner „Projekte“ öffnen',
  'Projektordner': 'Projektordner finden',
  'Projektordner öffnen': 'Projektordner öffnen',
  'Unterordner merken': 'Ordner „bauAV“ und „laborberichte“ finden',
  'Unterordner öffnen': 'Ordner „bauAV“ und „laborberichte“ öffnen',
  'Dateien wählen': 'Laboraufträge und bisherige Ergebnisse finden',
  'Listen laden': 'Laboraufträge und bisherige Ergebnisse herunterladen',
  'CSV lesen': 'Laboraufträge und bisherige Ergebnisse lesen',
  'Ergebnis-CSV speichern': 'Ergebnis im Ordner „laborberichte“ speichern',
  'KI bewertet Problem': 'KI bewertet einen Problemfall',
  'Mail an Sammeladresse': 'Problem-Mail verschicken',
};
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
const nichtTechnisch = msg => {
  const t = String(msg ?? '').toLowerCase();
  if (/401|403|unauthori[sz]ed|forbidden|credential|invalid api key|authentication/.test(t)) return 'zugang';
  if (/timeout|timed out|econnreset|enotfound|etimedout|503|502|504|unavailable/.test(t)) return 'nicht_erreichbar';
  if (/429|rate limit|quota|credit/.test(t)) return 'limit';
  if (/404|not found|itemnotfound/.test(t)) return 'nicht_gefunden';
  return 'sonstiges';
};
return $input.all().map(item => {
  const e = item.json.execution ?? {};
  const wf = item.json.workflow ?? {};
  const knoten = e.error?.node?.name ?? e.lastNodeExecuted ?? 'unbekannt';
  const meldung = [e.error?.message, e.error?.description].filter(Boolean).join(' – ') || 'keine Meldung';
  return {
    json: {
      workflow: wf.name ?? 'unbekannt',
      knoten,
      arbeitsschritt: SCHRITTE[knoten] ?? `Schritt „${knoten}“`,
      art: nichtTechnisch(meldung),          // Art aus der vollen Meldung, erst danach schwärzen
      meldung: kuerzen(schwaerzen(meldung)),
      zeit: $now.setZone('Europe/Berlin').toFormat('dd.MM.yyyy HH:mm'),
      link: e.url ?? null,
      lauf_id: e.id ?? null,
    },
  };
});
