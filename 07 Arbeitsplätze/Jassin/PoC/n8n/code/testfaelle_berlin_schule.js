// Knoten "Testfälle" der Variante Berlin Schule: erfundene Messungen im Format des Datenvertrags Team-PoC, mit Soll-Ergebnis.
// S01–S09 sind die neun Messungen aus F00 (Grundschule am Lindenhof, Ole/Flo), danach die Schulfälle.
const SCHULE = { baubeginn_vor_1993: 'ja', massnahme: 'sanierung', vornutzung: ['keine'], asbest_erkundung: 'ja_geordnet',
  sichtbare_asbestteile: 'nein', entsorgungsweg: 'deponie', entsorgung_datum: '2026-12-10',
  gebaeude_in_nutzung: 'ja', kleinkinder_regelmaessig: 'nein', menge_t: 5, menge_m3: 20, vorgaben_schultraeger: 'nein' };
const mit = (aenderung, weg = []) => { const m = { ...SCHULE, ...aenderung }; for (const k of weg) delete m[k]; return m; };
const t = (fall, probe_id, material, bauteil, parameter, wert_roh, einheit, soll, extra = {}) => ({
  _fall: fall, _soll_bewertung: soll,
  projekt_id: 'F00-SIM', auftragsnummer: '2026-0417', objekt_name: 'Grundschule am Lindenhof, Haus B', objekt_adresse: 'Lindenhofweg 12, Berlin',
  probe_id, probe: probe_id, zweck: 'deklaration', probenart: 'material', material, bauteil, raum: '1.0x', lage: '',
  labor: 'Prüflabor Muster (erfunden)', labornummer: `L-${fall}`, parameter, wert_roh, einheit, bezug: '', medium_labor: 'feststoff',
  seite: 2, merkmale: SCHULE, ...extra,
});
const luft = (fall, parameter, wert_roh, einheit, soll, extra = {}) =>
  t(fall, `L-${fall}`, 'Raumluft', 'Klassenraum', parameter, wert_roh, einheit, soll, { probenart: 'raumluft', zweck: 'status_quo', medium_labor: 'luft', ...extra });
const staub = (fall, wert_roh, soll, extra = {}) =>
  t(fall, `H-${fall}`, 'Hausstaub', 'Klassenraum', 'Benzo(a)pyren', wert_roh, 'mg/kg', soll, { probenart: 'staub', zweck: 'status_quo', ...extra });

const faelle = [
  // F00 wie in Flos Workflow (Werte aus laborbericht_F00.txt)
  t('S01', 'P-030', 'Putz', 'Wand', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund'),
  t('S02', 'P-031', 'Fliesenkleber', 'Wand', 'Asbest', 'nachgewiesen', '–', 'Prüfung erforderlich', { _soll_warnung: 'PARALLELPROBE' }),
  t('S03', 'P-032', 'Fliesenkleber', 'Wand', 'Asbest', 'nicht nachgewiesen', '–', 'Prüfung erforderlich', { parallelprobe_zu: 'P-031', _soll_warnung: 'PARALLELPROBE' }),
  t('S04', 'P-033', 'Parkettkleber', 'Boden', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Kein Befund', { _soll_fallregel: 'S06' }),
  t('S05', 'P-033', 'Parkettkleber', 'Boden', 'PCB (Summe 6)', '< 0,5', 'mg/kg', 'Kein Befund'),
  t('S06', 'P-034', 'Fugenmasse', 'Fuge', 'PCB (Summe 6)', '86', 'mg/kg', 'Befund', { _soll_fallregel: 'S03' }),
  t('S07', 'P-034', 'Fugenmasse', 'Fuge', 'PAK (EPA 16)', '3,1', 'mg/kg', 'Kein Befund'),
  t('S08', 'P-035', 'Bodenbelag', 'Boden', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund'),
  t('S09', 'P-035', 'Bodenbelag', 'Boden', 'PAK (EPA 16)', 'n. n.', 'mg/kg', 'Kein Befund'),
  // Schreibweisen des Asbest-Befunds (Datenvertrag Abschnitt H)
  t('S10', 'P-110', 'Spachtelmasse', 'Wand', 'Asbest', 'positiv – Aktinolit', '–', 'Befund'),
  t('S11', 'P-111', 'Putz', 'Decke', 'Asbest', 'n. n. – geprüft', '–', 'Kein Befund'),
  t('S12', 'P-112', 'Putz', 'Wand', 'Asbest', 'nicht\nnachgewiesen', '–', 'Kein Befund'),
  // Schwach gebundener Asbest in genutzter Schule (Asbest-Richtlinie)
  t('S13', 'P-113', 'Leichtbauplatte', 'Decke', 'Asbest', 'nachgewiesen (Chrysotil)', '–', 'Befund', { _soll_fallregel: 'S01' }),
  t('S14', 'P-114', 'Leichtbauplatte', 'Decke', 'Asbest', 'nachgewiesen', '–', 'Befund', { merkmale: mit({}, ['gebaeude_in_nutzung']), _soll_klaerung: 'gebaeude_in_nutzung' }),
  // Raumluft (PCB-, PCP-Richtlinie, Berlin eingeführt)
  luft('S15', 'PCB gesamt', '250', 'ng/m³', 'Kein Befund'),
  luft('S16', 'PCB gesamt', '1.200', 'ng/m³', 'Befund'),
  luft('S17', 'PCB gesamt', '3,5', 'µg/m³', 'Befund'),
  luft('S18', 'Pentachlorphenol', '0,4', 'µg/m³', 'Kein Befund'),
  luft('S19', 'Pentachlorphenol', '1,5', 'µg/m³', 'Befund', { _soll_hinweis: 'PCP_JAHRESMITTEL' }),
  luft('S20', 'PCB 118', '14', 'ng/m³', 'Befund'),
  // Hausstaub BaP: Schule 100, mit Kleinkindern 10 (PAK-Hinweise)
  staub('S21', '40', 'Kein Befund'),
  staub('S22', '40', 'Befund', { merkmale: mit({ kleinkinder_regelmaessig: 'ja' }) }),
  staub('S23', '40', 'Prüfung erforderlich', { merkmale: mit({}, ['kleinkinder_regelmaessig']), _soll_klaerung: 'kleinkinder_regelmaessig' }),
  staub('S24', '5', 'Kein Befund', { merkmale: mit({}, ['kleinkinder_regelmaessig']) }),
  // PCP im Holz (Turnhalle)
  t('S25', 'P-125', 'Holzverkleidung', 'Wand Turnhalle', 'Pentachlorphenol', '70', 'mg/kg', 'Kein Befund', { _soll_fallregel: 'S05', _soll_zusatz: 'Kein Befund' }),
  // Boden Schulhof (BBodSchV)
  t('S26', 'B-126', 'Boden', 'Schulhof', 'Benzo(a)pyren', '0,8', 'mg/kg TS', 'Befund', { zweck: 'boden', flaechennutzung: 'Kinderspielflaeche' }),
  t('S27', 'B-127', 'Boden', 'Schulhof', 'Benzo(a)pyren', '0,8', 'mg/kg TS', 'Prüfung erforderlich', { zweck: 'boden', _soll_klaerung: 'flaechennutzung_boden' }),
  // Menge (Berliner Merkblatt 4): Flachbau-Dach mit Teerpappe
  t('S28', 'P-128', 'Dachpappe', 'Dach Flachbau', 'PAK (EPA 16)', '4.800', 'mg/kg', 'Befund', { merkmale: mit({ menge_t: 40 }), _soll_fallregel: 'S12' }),
  // Grenzen der Variante
  t('S29', 'P-129', 'Putz', 'Wand', 'Asbest', 'nicht nachgewiesen', '–', 'Prüfung erforderlich', { objekt_adresse: 'Am Kanal 5, 14467 Potsdam', _soll_status: ['fehlt'] }),
  t('S30', 'P-130', 'Putz', 'Wand', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund', { merkmale: mit({ nutzung: 'wohnen' }), _soll_warnung: 'VARIANTE' }),
  t('S31', 'P-131', 'Fliesenkleber', 'Wand', 'Asbest', 'nachgewiesen', '–', 'Befund', { merkmale: mit({ vorgaben_schultraeger: 'ja' }), _soll_fallregel: 'S14' }),
];
return faelle.map(json => ({ json }));
