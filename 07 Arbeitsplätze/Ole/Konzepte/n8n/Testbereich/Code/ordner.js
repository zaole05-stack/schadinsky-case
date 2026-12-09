// Datei aus dem Ordner aufbereiten: gleiche Felder wie bei einem Mail-Anhang.
return $input.all().map(item => {
  const f = item.json;
  const dateiname = f.name ?? 'unbekannt';
  const endung = (dateiname.split('.').pop() ?? '').toLowerCase();
  const dateityp = endung === 'pdf' ? 'pdf'
    : ['csv', 'txt'].includes(endung) ? 'text'
    : ['xlsx', 'xls'].includes(endung) ? 'excel'
    : 'unbekannt';
  const person = f.createdBy?.user ?? {};
  return {
    json: {
      dateiname, dateityp,
      absender: person.email ?? person.displayName ?? 'Ordner Labor-Eingang',
      betreff: '(manuell im Ordner abgelegt)',
      eingang: f.createdDateTime ?? new Date().toISOString(),
    },
    binary: item.binary,
  };
});
