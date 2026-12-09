// Anhänge aufteilen: je Anhang ein Item. Problem-Mails des Flows selbst werden übersprungen (keine Schleife).
const BETREFF_PROBLEM = '[Labor-Eingang] Problem';
const out = [];
for (const item of $input.all()) {
  const mail = item.json;
  const betreff = mail.subject ?? '';
  if (betreff.startsWith(BETREFF_PROBLEM)) continue;
  const absender = mail.from?.emailAddress?.address ?? mail.from ?? '';
  const eingang = mail.receivedDateTime ?? new Date().toISOString();
  for (const [key, bin] of Object.entries(item.binary ?? {})) {
    const dateiname = bin.fileName ?? key;
    const endung = (dateiname.split('.').pop() ?? '').toLowerCase();
    const dateityp = endung === 'pdf' ? 'pdf'
      : ['csv', 'txt'].includes(endung) ? 'text'
      : ['xlsx', 'xls'].includes(endung) ? 'excel'
      : 'unbekannt';
    out.push({
      json: { dateiname, dateityp, absender, betreff, eingang },
      binary: { data: bin },
    });
  }
}
return out;
