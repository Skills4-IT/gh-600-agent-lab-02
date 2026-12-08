## Doel

Voor issue #2 (US-102) bepalen wie een declaratie goedkeurt: `manager` bij een uit te keren bedrag boven €250, anders `teamleider`. Een developer keurt dit plan goed vóór de implementatie.

## Analyse

- `src/vergoeding/bereken.js` heeft aparte resultaatpaden voor kilometers en de overige categorieën. Beide leveren `uitTeKeren` en `opbouw`, maar nog geen goedkeuringsniveau.
- Bij bedragen wordt eerst het categorie-maximum toegepast en daarna afgerond; bij kilometers wordt de vergoeding eveneens afgerond. De beslissing moet op dat afgeronde `uitTeKeren` worden gebaseerd, niet op het ingediende bedrag.
- `src/vergoeding/tarieven.js` bevat de bestaande tarieven en maxima. Een hotelnota van €300 wordt daar beperkt tot €250.
- `POST /vergoeding` retourneert het resultaat van `berekenVergoeding` rechtstreeks, zodat de nieuwe eigenschap ook in de API-respons verschijnt.

## Stappen

1. Voeg na goedkeuring eerst gerichte, aanvankelijk falende tests toe in `test/vergoeding.test.js`.
2. Voeg in `src/vergoeding/tarieven.js` een benoemde constante voor de goedkeuringsdrempel van €250 toe.
3. Bereken in beide resultaatpaden van `berekenVergoeding` eerst het bestaande afgeronde `uitTeKeren`; voeg vervolgens `opbouw.goedkeuring` toe met `manager` uitsluitend als dit bedrag strikt groter is dan de constante, en anders `teamleider`. Behoud de bestaande resultaatvelden en berekeningen.
4. Controleer de wijziging en laat een developer de implementatie en pull request reviewen.

## Aanvullingen naar aanleiding van review

1. Werk de branch bij door `main` erin te mergen en los eventuele conflicten op voordat je tests of berekeningen aanpast.
2. Controleer na de merge de kilometervergoeding die in BUG-101 is gecorrigeerd. Werk eventuele verouderde kilometerbedragen in tests bij volgens de berekening op `main`; leid de verwachte bedragen af van de actuele regels en controleer ook `uitTeKeren`.
3. Voeg naast de bestaande ov-grenstest een test toe voor exact €250,00 in een andere categorie zonder maximum van €250, bijvoorbeeld `opleiding`. Verwacht `teamleider`.
4. Voer na de wijzigingen `npm run check` uit en werk de PR-beschrijving bij met de nieuwe uitvoer en resultaten.

## Tests

- Controleer met `node --test test/vergoeding.test.js` dat de nieuwe tests vóór de implementatie falen en daarna slagen.
- Test een niet-afgetopte categorie met €250,00 (`teamleider`) en €250,01 (`manager`), inclusief de waarde van `uitTeKeren`.
- Test exact €250,00 in een andere categorie dan ov, bijvoorbeeld `opleiding`; verwacht `teamleider`.
- Test een hotelnota van €300: `uitTeKeren` is €250, `afgetopt` is `true` en `goedkeuring` is `teamleider`.
- Test ook een kilometerdeclaratie met de actuele kilometervergoeding na BUG-101, inclusief de verwachte `uitTeKeren` en `opbouw.goedkeuring`, en een bedrag dat bij afronding op de drempel uitkomt.
- Voer na implementatie `npm run check` uit voor lint en de volledige testsuite; vermeld de nieuwe uitvoer en resultaten in de PR-beschrijving.

## Buiten scope

- Een daadwerkelijke goedkeuringsworkflow, wijziging van validatie of andere vergoedingsregels.
- Aanpassingen aan workflows, `package.json` of dependencies.
- Code of tests wijzigen voordat een developer het plan heeft goedgekeurd.

## Risico's en open vragen

- Vergelijk met het afgeronde uit te keren bedrag om een ander niveau dan het getoonde bedrag te voorkomen; pas de bestaande afronding niet aan.
- Het nieuwe veld is een uitbreiding van de API-respons. Controleer bij de implementatie dat bestaande velden en foutafhandeling ongewijzigd blijven.
- Geen open vragen voor de voorgestelde implementatie; menselijke goedkeuring blijft vereist.
