// Knoten "Testfälle": erfundene Eingaben mit Soll-Ergebnis. Ein Klick auf "Testlauf starten" prüft, ob alles läuft.
// TEST = 'alles' schickt alle Arten von Eingaben auf einmal los, damit jeder Knoten einmal läuft (außer dem Formular, siehe Notiz):
//   A Einzelmessungen (Fälle 01-60)          -> Abschnitt 1 und 3
//   B Flos Hülle (schema_version flo-1.0)     -> Abschnitt 1 und 3, Hülle geht wieder zurück
//   C eine Lücke für den Recherche-Agenten    -> Abschnitt 2 (braucht Gemini und Tavily, sonst "fehlt")
//   D Korrektur gültig und Korrektur ungültig -> Abschnitt 4
//   E Kandidaten bestätigen ohne Formular     -> Abschnitt 5
// Andere Werte für TEST: 'grenzwerte' (nur A), 'flo' (nur B), 'korrektur' (nur D), 'bestaetigen' (nur E).
const TEST = 'alles';
// Agent-Fälle: 'keine' · 'einer' (nur PCP, schont das Gemini-Limit) · 'alle' (4 Fälle, kostenloser Plan: höchstens 20 Anfragen am Tag)
const MIT_AGENT = 'einer';

const KORREKTUR_OK = { aktion: 'korrektur', _test: 'D1 Korrektur gültig',
  projekt_id: 'TEST-123456',
  person: 'PL Test',
  messung: { probe: 'P-07', parameter: 'PAK (EPA 16)', ergebnis_roh: '12,4', einheit: 'mg/kg', Material: 'Putz', Bauteil: 'Wand',
    bewertung: 'Kein Befund', grenzwert_fall: { bundesland: 'BE', zweck: 'abfall', materialklasse: 'mineralisch', abfallart: 'Bauschutt' },
    merkmale: { vornutzung: ['keine'], massnahme: 'abbruch' } },
  bewertung_neu: 'Befund',
  grund: 'Putz lag direkt an teerhaltiger Abdichtung, Analyse der Kontaktschicht fehlt. In solchen Fällen immer nachbeproben.',
  quelle: 'Erfahrung',
  geltung: 'allgemein',
  merkmale_relevant: [],
};
// Ungültig: Person fehlt, Bewertung falsch geschrieben, Grund zu kurz, Geltung fehlt -> 4 Fehler zurück an Elouan
const KORREKTUR_FALSCH = { aktion: 'korrektur', _test: 'D2 Korrektur ungültig',
  messung: { parameter: 'Asbest', ergebnis_roh: 'nicht nachgewiesen' }, bewertung_neu: 'befund', grund: 'falsch' };
const BESTAETIGEN = { aktion: 'bestaetigen_test', _test: 'E Kandidaten bestätigen' };

// Flos Hülle, gekürzt aus seinem Export vom 14.12.2026 (Projekt 2026-0043, simuliert). Ein Item je Projekt.
const FLO_PROBEN = [
  // probe, probe_id, material, bauteil, raum, wert_roh, faserart, gehaltsklasse, labornummer, parallelprobe_zu
  ['P-030', 'SIM-P-030', 'Kalkzementputz', 'Wand', '0.12', 'nicht nachgewiesen', '', '', 'L26001', ''],
  ['P-031', 'SIM-P-031', 'Vinylplatte', 'Boden', '0.15', 'nachgewiesen (Chrysotil)', 'Chrysotil', 'ca. 1–5 Ma.-%', 'L26002', ''],
  ['P-032', 'SIM-P-032', 'Schwarzer Kleber', 'Boden', '0.15', 'nicht nachgewiesen', '', '', 'L26003', ''],
  ['P-033', 'SIM-P-033', 'Dichtschnur', 'Rohr', 'U.04', 'nachgewiesen (Chrysotil)', 'Chrysotil', 'ca. 1–5 Ma.-%', 'L26004', ''],
  ['P-034', 'SIM-P-034', 'Fugendichtstoff', 'Fensterfuge', '1.08', 'nicht nachgewiesen', '', '', 'L26005', ''],
  ['P-035', 'SIM-P-035', 'Fugendichtstoff', 'Fensterfuge', '1.08', 'nicht nachgewiesen', '', '', 'L26007', 'SIM-P-034'],
];
const flo = (name, zweck, merkmale, soll, aenderung = {}) => ({
  schema_version: 'flo-1.0', projekt_id: '2026-0043', auftrag_id: 'UA-201', parameter_code: 'asbest', aktion: 'entwurf',
  datenstatus: 'simuliert', _test: name, _soll_parallel: 'P-034',
  auftrag: { projekt_id: '2026-0043', auftrag_id: 'UA-201', objekt_name: 'Bürogebäude West', objekt_adresse: 'Musterweg 43, Berlin', bundesland: 'BE' },
  status: { titel: 'Laborbefunde vollständig zugeordnet', erwartet: 6, eingegangen: 6, ausstehend: 0, klaerung: 0 },
  weitere_parameter: ['pcb_6'], ergebnisordner: '04_Ergebnisse/Asbest/UA-201', bereit_fuer_pruefung_2: true,
  ...(merkmale ? { merkmale } : {}),
  messungen: FLO_PROBEN.map(([probe, probe_id, material, bauteil, raum, wert_roh, faserart, gehaltsklasse, labornummer, parallelprobe_zu], i) => ({
    datenstatus: 'simuliert', projekt_id: '2026-0043', auftrag_id: 'UA-201', objekt_name: 'Bürogebäude West',
    objekt_adresse: 'Musterweg 43, Berlin', bundesland: 'BE', probe_id, zweck, probenart: 'material', probentyp: 'einzel',
    material, bauteil, raum, lage: 'Entnahme vor Rückbau', parallelprobe_zu, parameter_code: 'asbest', probe, labornummer,
    parameter: 'Asbest', wert_roh, einheit: '-', seite: 2, status: 'vollstaendig', medium_labor: 'feststoff', bezug: '',
    faserart, gehaltsklasse, klaerung_grund: '', ergebnis_roh: wert_roh,
    ...(aenderung[probe] ?? {}),
    _fall: `${name.split(' ')[0]}-${probe}`, ...soll[i],
  })),
});
const PR = (klaerung) => ({ _soll_bewertung: 'Prüfung erforderlich', ...(klaerung ? { _soll_klaerung: klaerung } : {}) });
const BF = { _soll_bewertung: 'Befund', _soll_status: 'regel' };
const KB = { _soll_bewertung: 'Kein Befund', _soll_status: 'regel' };
const FLO_MERKMALE = { baubeginn_vor_1993: 'ja', massnahme: 'abbruch', vornutzung: ['keine'], asbest_erkundung: 'ja_geordnet',
  sichtbare_asbestteile: 'nein', zielanlage_land: 'BE', entsorgungsweg: 'deponie', bauwerksart: 'gebaeude', nutzung: 'buero_gewerbe',
  entsorgung_datum: '2026-12-10' };
const FLO = [
  // B1 genau wie Flo heute schickt: zweck "kataster", keine Merkmale. Datenvertrag: kataster = kein Vergleich nach Abfallrecht
  flo('B1 Flo heute (kataster)', 'kataster', null, FLO_PROBEN.map(() => ({ ...PR(), _soll_status: 'fehlt', _soll_grund: 'kein Grenzwert' }))),
  // B2 zweck "deklaration" mit Projektmerkmalen auf der Hülle: das erwartete Ergebnis für den PoC
  flo('B2 Flo deklaration + Merkmale', 'deklaration', FLO_MERKMALE, [KB, BF, KB, BF, KB, KB]),
  // B3 wie B2, aber die Parallelprobe P-035 ist positiv: P-034/P-035 widersprechen sich
  flo('B3 Parallelprobe widersprüchlich', 'deklaration', FLO_MERKMALE, [KB, BF, KB, BF, PR(), PR()],
    { 'P-035': { wert_roh: 'positiv – Aktinolit', ergebnis_roh: 'positiv – Aktinolit', _soll_grund: 'Parallelprobe widersprüchlich' },
      'P-034': { _soll_grund: 'Parallelprobe widersprüchlich' } }),
  // B4 deklaration ohne Merkmale: "nachgewiesen" bleibt Befund (fehlende Angaben machen nur strenger),
  // "nicht nachgewiesen" wird Prüfung erforderlich mit Frage an die PL
  flo('B4 Flo deklaration ohne Merkmale', 'deklaration', null, [PR(), BF, PR(), BF, PR(), PR()]),
];

if (TEST === 'korrektur') return [{ json: KORREKTUR_OK }, { json: KORREKTUR_FALSCH }];
if (TEST === 'bestaetigen') return [{ json: BESTAETIGEN }];
if (TEST === 'flo') return FLO.map(json => ({ json }));

const BERLIN = 'Lindenhofweg 12, Berlin';
const POTSDAM = 'Am Kanal 5, 14467 Potsdam';
// Vollständige, unauffällige Merkmale: Die alten Fälle sollen sich durch die Fallregeln nicht ändern.
const NORMAL = { baubeginn_vor_1993: 'nein', massnahme: 'abbruch', vornutzung: ['keine'], asbest_erkundung: 'ja_geordnet',
  sichtbare_asbestteile: 'nein', zielanlage_land: 'BE', entsorgungsweg: 'deponie', bauwerksart: 'gebaeude',
  nutzung: 'buero_gewerbe', entsorgung_datum: '2026-12-10' };
const mit = (aenderung, weg = []) => { const m = { ...NORMAL, ...aenderung }; for (const k of weg) delete m[k]; return m; };
const f = (fall, material, parameter, ergebnis_roh, einheit, soll, sollStatus, extra = {}) => ({
  _fall: fall, _soll_bewertung: soll, _soll_status: sollStatus,
  probe: `T-${fall}`, labornummer: `LT${fall}`, parameter, ergebnis_roh, einheit, seite: 1,
  Raum: '0.01', Bauteil: 'Test', Material: material, Foto: null, Notiz: '', 'Parallelprobe zu': null,
  objekt_adresse: BERLIN, projekt_id: 'TEST', merkmale: NORMAL, ...extra,
});

const faelle = [
  f('01', 'Putz', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund', 'regel'),
  f('02', 'Fliesenkleber', 'Asbest', 'nachgewiesen', '–', 'Befund', 'regel'),
  f('03', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Kein Befund', 'regel'),
  f('04', 'Putz', 'PAK (EPA 16)', '22', 'mg/kg', 'Befund', 'regel'),               // Tab. 4 Bauschutt 20 TS
  f('05', 'Putz', 'PAK (EPA 16)', '17,5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Bezugsbasis offen
  f('06', 'Parkettkleber', 'PAK (EPA 16)', '61', 'mg/kg', 'Kein Befund', 'regel'),
  f('07', 'Parkettkleber', 'PAK (EPA 16)', '4.800', 'mg/kg', 'Befund', 'regel'),     // Tausenderpunkt
  f('08', 'Fliesenkleber', 'PAK (EPA 16)', '38', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Material unklar
  f('09', 'Fugenmasse', 'PCB (Summe 6)', '86', 'mg/kg', 'Befund', 'regel'),          // PCB6 10 mg/kg
  f('10', 'Fugenmasse', 'PCB (Summe 6)', '< 0,5', 'mg/kg', 'Kein Befund', 'regel'),
  f('11', 'Putz', 'PCB (Summe 6)', '< 0,5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // Tab. 4 will PCB7
  f('12', 'Parkettkleber', 'PAK (EPA 16)', '1.5', 'mg/kg', 'Prüfung erforderlich', 'regel'), // unlesbar
  f('13', 'Parkettkleber', 'PAK (EPA 16)', '100', 'mg/kg', 'Kein Befund', 'regel', { bezug: 'OS' }), // gleich = kein Befund
  f('14', 'Parkettkleber', 'PAK (EPA 16)', '86', 'mg/l', 'Prüfung erforderlich', 'fehlt'), // Eluat-Einheit
  f('15', 'Parkettkleber', 'PAK (EPA 16)', '120', 'mg/kg', 'Prüfung erforderlich', 'fehlt', { objekt_adresse: 'Marienplatz 1, 80331 München' }),
  f('16', 'Parkettkleber', 'PAK (EPA 16)', '120', 'mg/kg', 'Befund', 'regel', { objekt_adresse: 'Am Kanal 5, 14467 Potsdam', bezug: 'OS' }),
  f('17', 'Fliesenkleber', 'Asbest', 'ca. 1–5 Ma.-%', '–', 'Befund', 'regel'),
  f('18', 'Fliesenkleber', 'Asbest', 'Spuren', '–', 'Prüfung erforderlich', 'regel'),
  f('19', 'Deckenplatte', 'PAK (EPA 16)', 'n. n.', 'mg/kg', 'Kein Befund', 'regel'),
  f('20', 'Parkettkleber', 'PAK (EPA 16)', '100', 'mg/kg', 'Kein Befund', 'test', { modus: 'test' }),
  f('21', 'Fugenmasse', 'PCB (Summe 6)', '86', 'mg/kg', 'Befund', 'test', { modus: 'test' }),
  f('22', 'Putz', 'Asbest', 'nachgewiesen', '–', 'Befund', 'test', { modus: 'test' }),
  f('23', 'Putz', 'Blei', '800', 'mg/kg', 'Befund', 'regel', { objekt_adresse: null, bundesland: 'BE' }), // Tab. 4: 700 TS
  f('24', 'Dachabdichtung', 'Benzo(a)pyren', '60', 'mg/kg', 'Prüfung erforderlich', 'regel'), // 48–60 um 50 OS
  f('25', 'Bodenbelag', 'Quecksilber', '4', 'mg/kg', 'Kein Befund', 'regel'),
  // Merkmale, Fallregeln, Klärung, Warnsignale, POP (10.12.2026)
  f('40', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Prüfung erforderlich', 'regel', { merkmale: {}, _soll_klaerung: ['vornutzung'] }), // Flo liefert keine Merkmale
  f('41', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Prüfung erforderlich', 'regel', { merkmale: mit({ vornutzung: ['tankstelle'] }), _soll_fallregel: 'F06' }),
  f('42', 'Putz', 'Asbest', 'Spuren', '–', 'Kein Befund', 'regel', { objekt_adresse: POTSDAM, _soll_fallregel: 'F02' }), // geordneter Rückbau, BB
  f('43', 'Putz', 'Asbest', 'Spuren', '–', 'Befund', 'regel', { objekt_adresse: POTSDAM, merkmale: mit({ sichtbare_asbestteile: 'ja' }), _soll_fallregel: 'F01' }),
  f('44', 'Putz', 'Asbest', 'Spuren', '–', 'Prüfung erforderlich', 'regel', { merkmale: mit({}, ['zielanlage_land']), _soll_klaerung: ['zielanlage_land'] }),
  f('45', 'Putz', 'Asbest', 'nicht nachgewiesen', '–', 'Prüfung erforderlich', 'regel', { objekt_adresse: POTSDAM, merkmale: mit({ baubeginn_vor_1993: 'ja', asbest_erkundung: 'nein' }), _soll_fallregel: 'F03' }),
  f('46', 'Holz', 'PAK (EPA 16)', '5', 'mg/kg', 'Prüfung erforderlich', 'regel', { Bauteil: 'Fensterrahmen', _soll_fallregel: 'F08' }),
  f('47', 'Dachpappe', 'PAK (EPA 16)', '50', 'mg/kg', 'Prüfung erforderlich', 'regel', { merkmale: mit({}, ['massnahme']), _soll_klaerung: ['massnahme'] }),
  f('48', 'EPS', 'HBCD', '800', 'mg/kg', 'Kein Befund', 'regel', { _soll_zusatz: 'Befund' }),  // nicht gefährlich, aber POP: zerstören
  f('49', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Kein Befund', 'regel', { Notiz: 'Brandspuren an der Wand', _soll_warnung: 'STICHWORT' }),
  f('50', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Kein Befund', 'regel', { analyse_datum: '2025-06-01', _soll_warnung: 'ANALYSE_ALT' }),
  f('51', 'Putz', 'Asbest', 'nicht nachgewiesen', '–', 'Kein Befund', 'regel', { merkmale: mit({ zielanlage_land: 'BB' }), _soll_fallregel: 'F14' }), // Berlin → BB-Anlage
  // Lernschleife: zählt nur, wenn eine bestätigte Korrektur zu PAK in mineralischem Material (BE) in gw_regeln steht (Beispiel-Korrektur)
  f('60', 'Putz', 'PAK (EPA 16)', '12,4', 'mg/kg', 'Prüfung erforderlich', 'regel', { _lernen: true, _soll_hinweis: 'ERFAHRUNG' }),
];
const agentFaelle = [
  f('30', 'Parkettkleber', 'Pentachlorphenol (PCP)', '12', 'mg/kg', 'Prüfung erforderlich', ['vorschlag', 'fehlt']),
  f('31', 'Fugenmasse', 'Kurzkettige Chlorparaffine (SCCP)', '2.000', 'mg/kg', 'Prüfung erforderlich', ['vorschlag', 'fehlt']),
  f('32', 'Putz', 'Xylomethan-Q', '5', 'mg/kg', 'Prüfung erforderlich', ['fehlt']),          // erfundener Stoff
  f('33', 'Kunststoff', 'PBDE', '250', 'mg/kg', 'Prüfung erforderlich', ['vorschlag', 'fehlt'], { _soll_warnung: 'STUFE_WECHSELT', _soll_zusatz: 'Kein Befund' }), // 350 bis 2027, dann 200
];
if (MIT_AGENT === 'alle') faelle.push(...agentFaelle);
if (MIT_AGENT === 'einer') faelle.push(agentFaelle[0]);
if (TEST === 'grenzwerte') return faelle.map(json => ({ json }));
// 'alles': Reihenfolge egal, der Schalter "Was soll passieren?" verteilt jedes Item auf seinen Abschnitt.
return [...faelle, ...FLO, KORREKTUR_OK, KORREKTUR_FALSCH, BESTAETIGEN].map(json => ({ json }));
