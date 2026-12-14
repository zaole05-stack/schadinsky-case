// Abschluss prüfen (14.12., Vorgabe Ole): Nach dem Speichern bekommt jedes Projekt, bei dem kein beauftragter Parameter
// mehr aussteht, die Merkdatei „_abgeschlossen_<projekt>.txt“ im Ordner Projekte. „Projektordner“ überspringt es danach.
// Läuft nach „Ergebnis-CSV speichern“, also nur, wenn das Speichern geklappt hat.
// 14.12. abends: Solange eine Zeile in der Klärung ist, wird nicht abgeschlossen (Lauf 46: Merkdatei trotz 6 Klärungen).
const jetzt = new Date().toISOString();
const name = p => String(p).replace(/[\\/:*?"<>|]/g, '-');
return $('Zuordnen und eintragen').all().map(i => i.json)
  .filter(j => j.art === 'projekt' && Number(j.zeilen) > 0 && Number(j.ausstehend) === 0 && !(Number(j.klaerung) > 0))
  .map(j => ({ json: { projektnummer: j.projektnummer, datei_name: `_abgeschlossen_${name(j.projektnummer)}.txt`,
    inhalt: `Projekt ${j.projektnummer} abgeschlossen am ${jetzt}: alle beauftragten Parameter haben einen Wert, keine Klärung offen.\r\n`
      + `Der Labor-Eingang durchsucht dieses Projekt nicht mehr, außer ein Bericht nennt es (Korrektur).\r\n`
      + `Datei löschen, damit das Projekt wieder durchsucht wird (z. B. nach einer Nachbeauftragung).\r\n` } }));
