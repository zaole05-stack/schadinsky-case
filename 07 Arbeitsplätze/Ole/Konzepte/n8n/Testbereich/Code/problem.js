// Problemfall aufbereiten: aus allen drei Problemwegen ein einheitlicher Problemfall.
return $input.all().map(item => {
  const j = item.json;
  // Hinweis (status „hinweis“): der Bericht ist schon eingetragen, die Mail soll nur auf Auffälligkeiten zeigen.
  const vorab = j.status === 'hinweis' ? ['Bericht wurde eingetragen. Bitte nur diese Hinweise prüfen:'] : [];
  const probleme = j.probleme?.length ? [...vorab, ...j.probleme]
    : j.scan ? ['Eingescanntes PDF ohne Textebene – Bild-Lesen ist noch nicht eingebaut']
    : [`Dateityp nicht unterstützt: ${j.dateiname}`];
  return {
    json: {
      datei: j.datei ?? j.dateiname,
      projektnummer: j.projektnummer ?? j.projekt_referenz ?? 'nicht zugeordnet',
      labor_auftragsnummer: j.labor_auftragsnummer || null,
      absender: j.absender,
      eingang: j.eingang,
      probleme,
      eingetragen: j.eingetragen === true,
      messungen: j.messungen ?? [],
    },
    binary: item.binary,
  };
});
