// Datei aus dem Ordner aufbereiten: gleiche Felder wie bei einem Mail-Anhang, dazu das Projekt aus dem Ordnerpfad.
return $input.all().map((item, i) => {
  const f = $('Nur manuelle Ablage').itemMatching(i).json;
  const dateiname = f.name ?? 'unbekannt';
  const endung = (dateiname.split('.').pop() ?? '').toLowerCase();
  const dateityp = endung === 'pdf' ? 'pdf'
    : ['csv', 'txt'].includes(endung) ? 'text'
    : ['xlsx', 'xls'].includes(endung) ? 'excel'
    : 'unbekannt';
  const person = f.lastModifiedBy?.user ?? f.createdBy?.user ?? {};
  return {
    json: {
      dateiname, dateityp,
      absender: person.email ?? person.displayName ?? 'manuelle Ablage',
      betreff: '(manuell abgelegt in ' + f.projekt_ordner + ')',
      eingang: f.lastModifiedDateTime ?? f.createdDateTime ?? new Date().toISOString(),
      projekt_ordner: f.projekt_ordner,
      datei_id: f.id ?? dateiname,
    },
    binary: item.binary,
  };
});
