// Problemfall aufbereiten: aus allen drei Problemwegen ein einheitlicher Problemfall.
return $input.all().map(item => {
  const j = item.json;
  // Hinweis (status „hinweis“): der Bericht ist schon eingetragen, die Mail soll nur auf Auffälligkeiten zeigen.
  const vorab = j.status === 'hinweis' ? ['Bericht wurde eingetragen. Bitte nur diese Hinweise prüfen:'] : [];
  const probleme = j.probleme?.length ? [...vorab, ...j.probleme]
    : j.scan ? ['Eingescanntes PDF ohne Textebene – Bild-Lesen ist noch nicht eingebaut']
    : [`Dateityp nicht unterstützt: ${j.dateiname}`];
  // K6: An die Bewertung gehen nur die Messungen der Proben, die in einem Problem genannt sind (ganzer Name, P-1 nicht in P-10).
  const messungen = j.messungen ?? [];
  const text = probleme.join('\n');
  const genannt = p => !!p && new RegExp(`(?<![\\w-])${String(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(text);
  return {
    json: {
      datei: j.datei ?? j.dateiname,
      projektnummer: j.projektnummer ?? j.projekt_referenz ?? 'nicht zugeordnet',
      labor_auftragsnummer: j.labor_auftragsnummer || null,
      absender: j.absender,
      eingang: j.eingang,
      probleme,
      eingetragen: j.eingetragen === true,
      messungen,
      messungen_gesamt: messungen.length,
      messungen_problem: messungen.filter(m => genannt(m.probe)),
      // K1: Verbrauch des KI-Aufrufs, damit auch Problemfälle in die Kosten eingehen
      tokens_ein: j.tokens_ein ?? null,
      tokens_aus: j.tokens_aus ?? null,
      modell: j.modell ?? null,
    },
    binary: item.binary,
  };
});
