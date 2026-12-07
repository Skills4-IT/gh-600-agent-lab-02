# Copilot-instructies

## Stack
- Gebruik Node.js 22 of hoger, JavaScript met ES-modules en de ingebouwde Node.js-modules.
- Voeg geen dependencies toe.
- De HTTP-API staat in `src/server.js`; declaraties en vergoedingen staan in `src/declaraties/` en `src/vergoeding/`.
- Unit- en API-tests staan in `test/` en gebruiken `node:test` en `node:assert/strict`.

## Werkwijze
- Begin iedere bugfix met een test die de bug reproduceert en faalt; verifieer dat de test na de fix slaagt.
- Voer `npm run check` uit voor lint en tests; vermeld eventuele failures.
- Zet plannen in `docs/plannen/<issuenummer>-plan.md`.
- Vermeld in de PR-beschrijving het gekoppelde issue, wat en waarom is gewijzigd, de uitgevoerde checks en hun resultaten, en eventuele risico's of aandachtspunten.

## Code
- Domeintermen in het Nederlands (`declaratie`, `vergoeding`, `categorie`), zoals de bestaande code.
- Tarieven, percentages en grenzen staan als constante in `src/vergoeding/tarieven.js`, nooit los in de rekencode.
- Fouten van de gebruiker gooi je als `VergoedingFout` of `DeclaratieFout`; de server maakt daar een 4xx van.

## Grenzen
- Wijzig `.github/workflows/`, `.github/hooks/`, `.github/agents/` of `package.json` alleen als de taak daar expliciet om vraagt.
- Push nooit naar `main`.
- Log nooit een IBAN, ook niet als onderdeel van een object of foutmelding.
- vergoeding-instructies: tarieven.js niet aanpassen om een test groen te krijgen