// Knoten "Grenzwerte ermitteln und vergleichen": Regeltabelle + gelernte Regeln anwenden, Lücken sammeln.
// Eingang: "Messungen sammeln" (JSON von Flo), "Regeln laden" (gw_regeln), "Fälle laden" (gw_faelle).
const messungen = $('Messungen sammeln').first().json.messungen;
const tabellenRegeln = $('Regeln laden').all().map(i => i.json).filter(z => z.regel_id);
const gesehen = new Set($('Fälle laden').all().map(i => i.json.signatur).filter(Boolean));
const bewerte = m => ({ ...m, ...(m.modus === 'test' ? bewerteTest(m) : bewerteVoll(m, gesehen)) });
// Testlauf: Die normalen Testfälle laufen nur mit der eingebauten Regeltabelle (wiederholbar).
// Gelernte Regeln gelten für echte Läufe und für Testfälle mit _lernen.
const testlauf = messungen.some(m => m._soll_bewertung);
const vorher = new Map();
if (testlauf) messungen.forEach((m, i) => { if (!m._lernen) vorher.set(i, bewerte(m)); });
const geladen = regelnAusTabelle(tabellenRegeln);
const ergebnis = messungen.map((m, i) => vorher.get(i) ?? bewerte(m));

const luecken = new Map();
for (const m of ergebnis) {
  const l = m.grenzwert_luecke;
  if (!l) continue;
  const k = [norm(l.parameter), l.materialklasse, l.bundesland, l.zweck].join('|');
  l.schluessel = k;
  if (!luecken.has(k)) luecken.set(k, { ...l });
}
return [{ json: { messungen: ergebnis, luecken: [...luecken.values()], regeln_geladen: geladen } }];
