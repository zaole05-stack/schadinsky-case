// Knoten "Test-Antworten": Testlauf ohne Formular. Alle Kandidaten "bestätigen (allgemein)", Name "Test".
const a = { Name: 'Test (automatisch)' };
for (const g of $('Kandidaten auswählen').first().json.gruppen) a[g.label] = 'bestätigen (allgemein)';
return [{ json: a }];
