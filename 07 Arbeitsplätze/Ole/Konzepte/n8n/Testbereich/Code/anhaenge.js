// Anhänge aufteilen: je Anhang ein Item.
// Mails, die der Flow selbst verschickt, und Rückläufer davon werden übersprungen (keine Schleife).
// Rückläufer („Unzustellbar“) hängen die Originalmail an; die ist kein Laborbericht.
// Beifang (Signaturbilder, AGB, Rechnungen) geht nicht an die KI und erzeugt keine Problem-Mail.
// Runde 4 (Si1, Si2): Anhänge von Absendern außerhalb der Liste und zu große Anhänge gehen nicht an die KI.
// Sie laufen als Problemfall (dateityp „gesperrt“) direkt an die Sammeladresse.
const BEIFANG_NAME = /^(image\d*|logo|signatur|signature|agb|rechnung|invoice|outlook-)/i;
// 15.12.: auch „[Labor-Eingang] Hinweis“. Die Hinweis-Mail geht an dieses Postfach, mit Bericht im Anhang (Schleife, Lauf 62/66).
const SYSTEM = [/\[Labor-Eingang\]/i, /\[Ablauf gestoppt\]/i, /^(undeliverable|unzustellbar|nicht zustellbar|delivery status notification)/i];
// Erlaubte Absender: ganze Adresse („befund@labor.de“) oder Domain mit @ davor („@labor.de“).
// Leer = alle Absender erlaubt. Ole füllt die Liste, sobald die Labore feststehen.
const ERLAUBTE_ABSENDER = [];
const MAX_MB = 10; // Grenze je Anhang in MB
const EINHEIT = { b: 1, kb: 1e3, mb: 1e6, gb: 1e9 };
// Größe in Byte: aus „bytes“, aus „fileSize“ („830 kB“, „25.3 MB“) oder aus der Länge der Base64-Daten.
function groesse(bin) {
  if (Number.isFinite(Number(bin.bytes)) && bin.bytes !== null && bin.bytes !== '') return Number(bin.bytes);
  const m = String(bin.fileSize ?? '').trim().match(/^([\d.,]+)\s*(b|kb|mb|gb)$/i);
  if (m) return Number(m[1].replace(',', '.')) * EINHEIT[m[2].toLowerCase()];
  if (typeof bin.data === 'string' && /^[A-Za-z0-9+/=\s]+$/.test(bin.data)) return Math.floor(bin.data.length * 3 / 4);
  return null;
}
const erlaubt = adresse => {
  const a = String(adresse).trim().toLowerCase();
  return !ERLAUBTE_ABSENDER.length || ERLAUBTE_ABSENDER.some(e => {
    const x = e.trim().toLowerCase();
    return x.startsWith('@') ? a.endsWith(x) : a === x;
  });
};
const out = [];
for (const item of $input.all()) {
  const mail = item.json;
  const betreff = mail.subject ?? '';
  if (SYSTEM.some(r => r.test(betreff))) continue;
  const absender = mail.from?.emailAddress?.address ?? mail.from ?? '';
  const eingang = mail.receivedDateTime ?? new Date().toISOString();
  for (const [key, bin] of Object.entries(item.binary ?? {})) {
    const dateiname = bin.fileName ?? key;
    if (String(bin.mimeType ?? '').startsWith('image/') || BEIFANG_NAME.test(dateiname)) continue;
    const endung = (dateiname.split('.').pop() ?? '').toLowerCase();
    let dateityp = endung === 'pdf' ? 'pdf'
      : ['csv', 'txt'].includes(endung) ? 'text'
      : ['xlsx', 'xls'].includes(endung) ? 'excel'
      : 'unbekannt';
    const probleme = [];
    if (!erlaubt(absender)) probleme.push(`Absender ${absender || 'unbekannt'} steht nicht in der Liste erlaubter Absender. Anhang wurde nicht gelesen`);
    const bytes = groesse(bin);
    if (bytes !== null && bytes > MAX_MB * 1e6)
      probleme.push(`Anhang ist zu groß (${bin.fileSize ?? (bytes / 1e6).toFixed(1) + ' MB'}, Grenze ${MAX_MB} MB). Anhang wurde nicht gelesen`);
    if (probleme.length) dateityp = 'gesperrt'; // „Nach Dateityp“ schickt alles außer pdf/text/excel an „Problemfall aufbereiten“
    out.push({
      // datei_id trennt gleichnamige Anhänge aus verschiedenen Mails (D4).
      json: { dateiname, dateityp, absender, betreff, eingang, datei_id: `${mail.id ?? eingang}/${key}`, ...(probleme.length ? { probleme } : {}) },
      binary: { data: bin },
    });
  }
}
return out;
