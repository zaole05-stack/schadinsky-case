// Knoten "Vorschläge einsetzen": Agent-Ergebnis an die Messungen hängen. Ein Vorschlag ist nie endgültig:
// Grenzwert bleibt leer, Bewertung bleibt "Prüfung erforderlich", bis die Projektleitung bestätigt.
const messungen = $('Grenzwerte ermitteln und vergleichen').first().json.messungen;
const ergebnisse = new Map($input.all().map(i => [i.json.schluessel, i.json]));

const neu = messungen.map(m => {
  if (!m.grenzwert_luecke) return m;
  const e = ergebnisse.get(m.grenzwert_luecke.schluessel);
  if (!e || e.status !== 'vorschlag') {
    return { ...m, grenzwert_status: 'fehlt',
      grenzwert_hinweis: `GRENZWERT_FEHLT: ${e?.grund ?? 'Agent nicht gelaufen.'} Bitte Grenzwert ergänzen.`,
      grenzwert_vorschlag: e ? { protokoll: e.protokoll } : null };
  }
  const v = e.vorschlag;
  const vorlaeufig = bewerteMitRegel(leseWert(m.ergebnis_roh, m.einheit), laborBezug(m),
    { grenzwert: v.grenzwert_mg_kg, bezug: v.bezug === 'unbekannt' ? null : v.bezug });
  return { ...m, grenzwert_status: 'vorschlag', bewertung: 'Prüfung erforderlich',
    grenzwert_hinweis: `GRENZWERT_VORSCHLAG: ${zahlDe(v.grenzwert)} ${v.einheit} (${v.bezug}) laut ${v.rechtsgrundlage}. Gilt für: ${v.zweck_der_quelle}. Bitte prüfen und bestätigen.`,
    grenzwert_vorschlag: { ...v, vorlaeufige_bewertung: vorlaeufig.ergebnis, protokoll: e.protokoll } };
});
return [{ json: { messungen: neu } }];
