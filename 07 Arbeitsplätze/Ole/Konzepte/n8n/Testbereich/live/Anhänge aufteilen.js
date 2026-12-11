// Anhänge aufteilen: je Anhang ein Item.
// Mails, die der Flow selbst verschickt, und Rückläufer davon werden übersprungen (keine Schleife).
// Rückläufer („Unzustellbar“) hängen die Originalmail an; die ist kein Laborbericht.
const SYSTEM = [/\[Labor-Eingang\] Problem/i, /\[Ablauf gestoppt\]/i, /^(undeliverable|unzustellbar|nicht zustellbar|delivery status notification)/i];
const out = [];
for (const item of $input.all()) {
  const mail = item.json;
  const betreff = mail.subject ?? '';
  if (SYSTEM.some(r => r.test(betreff))) continue;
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
