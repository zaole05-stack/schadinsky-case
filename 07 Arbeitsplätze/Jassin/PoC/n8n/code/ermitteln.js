// Knoten "Grenzwerte ermitteln und vergleichen": Regeltabelle anwenden, Lücken sammeln.
const messungen = $input.all().map(i => i.json);
const ergebnis = messungen.map(m => ({ ...m, ...(m.modus === 'test' ? bewerteTest(m) : bewerteEcht(m)) }));

const luecken = new Map();
for (const m of ergebnis) {
  const l = m.grenzwert_luecke;
  if (!l) continue;
  const k = [norm(l.parameter), l.materialklasse, l.bundesland, l.zweck].join('|');
  l.schluessel = k;
  if (!luecken.has(k)) luecken.set(k, { ...l });
}
return [{ json: { messungen: ergebnis, luecken: [...luecken.values()] } }];
