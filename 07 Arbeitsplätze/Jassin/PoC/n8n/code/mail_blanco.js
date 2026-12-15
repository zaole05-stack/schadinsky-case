// Knoten "Mail an Blanco vorbereiten": eine Mail für alle neuen Kandidaten dieses Laufs.
// Kandidaten kommen aus der Korrektur der PL (Abschnitt 4) oder aus dem Grenzwert-Pfad (Agent-Vorschlag, kein Grenzwert gefunden).
let zeilen = [];
for (const quelle of ['Zeile für gw_kandidaten', 'Lernspeicher: Kandidaten']) {
  try { if ($(quelle).isExecuted) zeilen = zeilen.concat($(quelle).all().map(i => i.json)); } catch (e) { /* Knoten gibt es in dieser Version nicht */ }
}
if (!zeilen.length) return [];
const ART = { korrektur: 'Korrektur der PL', agent: 'Vorschlag des Recherche-Agenten', luecke: 'Kein Grenzwert gefunden' };
const liste = zeilen.map(z => `- ${ART[z.quelle] ?? z.quelle}: ${z.parameter}, Projekt ${z.projekt_id || '–'}`
  + (z.quelle === 'korrektur' ? ` (${z.bewertung_alt || '?'} → ${z.bewertung_neu}, von ${z.person})` : ''));
return [{ json: {
  an: '__AN__',
  betreff: `Grenzwerte: ${zeilen.length} neue${zeilen.length === 1 ? 'r Kandidat' : ' Kandidaten'} zur Prüfung`,
  text: ['Guten Tag Herr Blanco,', '', 'im Grenzwert-Pfad liegen neue Einträge zur Prüfung:', ...liste, '',
    'Nichts davon gilt, bevor Sie es bestätigen. Prüfen im Formular „Grenzwert-Kandidaten prüfen“:', '__LINK__', '',
    'Automatische Nachricht aus dem Workflow „Grenzwerte ermitteln und vergleichen“.'].join('\n'),
} }];
