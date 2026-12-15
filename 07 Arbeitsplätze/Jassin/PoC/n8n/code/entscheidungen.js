// Knoten "Entscheidungen umsetzen": Antworten von Blanco in Regeln (gw_regeln) und Status (gw_kandidaten) übersetzen.
// Korrektur -> Fallregel mit Härte H5 (Erfahrung): hebt höchstens auf "Prüfung erforderlich", senkt nie, gibt den Grund als Hinweis aus.
// Agent-Vorschlag -> Grenzwertregel mit Quelle (+ Parameter, falls er neu ist). "Nur für dieses Projekt" gilt nur im Projekt.
// Bestätigte Agent-Werte laufen nach 3 Monaten ab (siehe kern.js, AGENT_ABLAUF_TAGE).
const auswahl = $('Kandidaten auswählen').first().json;
const antworten = $input.first().json;
let wer = antworten['Name'];
try { wer = $('Blanco öffnet das Formular').first().json['Name'] ?? wer; } catch (e) { /* Testlauf ohne Formular */ }
wer = String(wer ?? 'unbekannt');
const heute = new Date().toISOString().slice(0, 10);
const regeln = [], status = [];
for (const g of auswahl.gruppen) {
  const a = antworten[g.label];
  if (!a || a === 'später') continue;
  const z = g.haupt; const d = JSON.parse(z.daten || '{}');
  const neuerStatus = a === 'verwerfen' ? 'verworfen' : a === 'nur für dieses Projekt' ? 'projekt' : 'bestaetigt';
  for (const id of g.ids) status.push({ kandidat_id: id, status: neuerStatus, entschieden_von: wer, entschieden_am: heute });
  if (neuerStatus === 'verworfen') continue;
  const basis = { regel_id: `E-${z.kandidat_id}`, status: 'aktiv', bestaetigt_von: wer, bestaetigt_am: heute, kandidat_id: z.kandidat_id };
  if (z.quelle === 'agent' && d.vorschlag) {
    const v = d.vorschlag; const sch = d.luecke?.parameter ?? z.parameter;
    const key = 'X_' + String(sch).replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
    regeln.push({ ...basis, regel_id: `P-${z.kandidat_id}`, art: 'parameter', haerte: '',
      daten: JSON.stringify({ schluessel: key, name: sch, synonyme: [sch] }) });
    regeln.push({ ...basis, art: 'grenzwert', haerte: 'H2',
      daten: JSON.stringify({ zweck: 'abfall', parameter: key, material: 'alle', grenzwert: v.grenzwert_mg_kg ?? v.grenzwert, einheit: 'mg/kg',
        bezug: ['OS', 'TS'].includes(v.bezug) ? v.bezug : null, wirkung: v.zweck_der_quelle, fundstelle: `${v.rechtsgrundlage} (${v.url})`, quelle: 'Agent, bestätigt',
        ...(neuerStatus === 'projekt' ? { laender: [z.bundesland], projekte: [z.projekt_id] } : {}) }) });
    continue;
  }
  const wenn = { parameter: null, materialklasse: [z.materialklasse], land: [z.bundesland] };
  if (Object.keys(d.merkmale ?? {}).length) wenn.merkmale = d.merkmale;
  if (neuerStatus === 'projekt') wenn.projekt_id = [z.projekt_id];
  regeln.push({ ...basis, art: 'fallregel', haerte: 'H5', daten: JSON.stringify({
    fall: 'Erfahrung', titel: `Korrektur ${z.parameter}`, quelle: 'Erfahrung', fundstelle: `Korrektur ${z.kandidat_id}, bestätigt von ${wer} am ${heute}`,
    wenn: { ...wenn, parameter_name: z.parameter },
    dann: { bewertung: z.bewertung_neu === 'Kein Befund' ? null : z.bewertung_neu,
      hinweis: `ERFAHRUNG: In einem vergleichbaren Fall (${g.ids.length}× korrigiert) war die Bewertung „${z.bewertung_neu}“. Grund: ${z.grund}` } }) });
}
return [{ json: { regeln, status, anzahl: { regeln: regeln.length, entschieden: status.length } } }];
