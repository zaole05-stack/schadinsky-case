// Knoten "Ausgabe für Flos Workflow": eine Messung je Item, wie "Messungen nach Testregeln bewerten" sie bisher lieferte.
return $input.first().json.messungen.map(m => {
  const { grenzwert_luecke, ...rest } = m;
  return { json: rest };
});
