// Problemfall aufbereiten: aus allen drei Problemwegen eine einheitliche Problem-Mail.
return $input.all().map(item => {
  const j = item.json;
  const probleme = j.probleme?.length ? j.probleme
    : j.scan ? ['Eingescanntes PDF ohne Textebene – Bild-Lesen ist noch nicht eingebaut']
    : [`Dateityp nicht unterstützt: ${j.dateiname}`];
  return {
    json: {
      datei: j.datei ?? j.dateiname,
      projektnummer: j.projektnummer ?? j.projekt_referenz ?? 'nicht zugeordnet',
      absender: j.absender,
      eingang: j.eingang,
      probleme,
    },
    binary: item.binary,
  };
});
