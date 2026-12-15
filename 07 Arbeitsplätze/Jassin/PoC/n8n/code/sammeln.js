// Knoten "Messungen sammeln": alle Messungen zu einem Item bündeln.
// Zwei Eingänge gehen: (1) eine Messung je Item (bisher) oder (2) Flos Hülle: ein Item je Projekt mit `messungen: [...]`
// (schema_version flo-1.0). Die Hülle ohne Messungen wird gemerkt, die Ausgabe baut sie wieder zusammen.
// Feldnamen nach Datenvertrag Team-PoC (wert_roh, material, bauteil, raum, lage, probe_id) und alte Namen gehen beide.
const ZWECK = { deklaration: 'abfall', abfall: 'abfall', boden: 'boden', kataster: 'kataster',
  status_quo: 'innenraum', quellensuche: 'innenraum', innenraum: 'innenraum' };
const leer = (v) => v === undefined || v === null || v === '';
const uebersetze = (roh, huelle) => {
  const m = { ...roh };
  if (leer(m.ergebnis_roh)) m.ergebnis_roh = m.wert_roh;
  if (leer(m.Material)) m.Material = m.material;
  if (leer(m.Bauteil)) m.Bauteil = m.bauteil;
  if (leer(m.Raum)) m.Raum = m.raum;
  if (leer(m.Notiz)) m.Notiz = m.lage ?? m.notiz ?? '';
  if (leer(m.probe)) m.probe = m.probe_id;
  if (leer(m['Parallelprobe zu'])) m['Parallelprobe zu'] = m.parallelprobe_zu || null;
  // Zweck: Raumluft und Staub sind immer Innenraum. Ohne Angabe: Abfall
  let z = String(m.zweck ?? '').toLowerCase();
  if (['raumluft', 'staub', 'wisch'].includes(String(m.probenart ?? '').toLowerCase()) || m.medium_labor === 'luft') z = 'innenraum';
  m.zweck = ZWECK[z] ?? (z || 'abfall');
  if (huelle !== null) m._huelle = huelle;
  return m;
};
const messungen = [];
const huellen = [];
for (const item of $input.all()) {
  const j = item.json;
  if (Array.isArray(j.messungen)) {
    const { messungen: liste, ...rest } = j;
    huellen.push(rest);
    for (const m of liste) if (m?.parameter !== undefined) messungen.push(uebersetze({ merkmale: j.merkmale, ...m }, huellen.length - 1));
  } else if (j.parameter !== undefined) {
    messungen.push(uebersetze(j, null));
  }
}
return [{ json: { messungen, huellen } }];
