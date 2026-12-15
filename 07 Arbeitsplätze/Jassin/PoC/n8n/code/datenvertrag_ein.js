// Knoten "Flos JSON übersetzen (Datenvertrag)": feste Merkmale der Variante ergänzen.
// Feldnamen und Zweck übersetzt danach "Messungen sammeln" (gilt für beide Workflows).
// Widerspricht ein geliefertes Merkmal der Variante, gibt es eine Warnung. Flos Hülle (messungen: [...]) geht auch.
const FEST = __FEST__;
const BODEN = { 'kinderspielflaeche': 'Kinderspielfläche', 'kinderspielfläche': 'Kinderspielfläche', 'wohngebiet': 'Wohngebiet',
  'park_freizeit': 'Park/Freizeit', 'park/freizeit': 'Park/Freizeit', 'industrie_gewerbe': 'Industrie/Gewerbe', 'industrie/gewerbe': 'Industrie/Gewerbe' };
const ergaenze = (roh, projektMerkmale) => {
  const m = { ...roh };
  const merk = { ...(projektMerkmale ?? {}), ...(m.merkmale ?? {}) };
  const abweichung = [];
  for (const [k, v] of Object.entries(FEST)) {
    const ist = merk[k];
    if (ist !== undefined && ist !== null && ist !== '' && String(ist).toLowerCase() !== String(v).toLowerCase()) abweichung.push(`${k} = ${ist}`);
    else merk[k] = v;
  }
  const fn = m.flaechennutzung ?? merk.flaechennutzung_boden;
  if (fn) { const n = BODEN[String(fn).toLowerCase()] ?? fn; m.flaechennutzung = n; merk.flaechennutzung_boden = n; }
  m.merkmale = merk;
  if (abweichung.length) m._variante_abweichung = abweichung;
  return m;
};
return $input.all().map(i => {
  const j = i.json;
  if (Array.isArray(j.messungen)) return { json: { ...j, messungen: j.messungen.map(m => ergaenze(m, j.merkmale)) } };
  return { json: ergaenze(j) };
});
