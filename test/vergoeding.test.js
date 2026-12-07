import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

for (const [kilometers, vergoed, bedrag] of [
  [1, 1, 0.23],
  [10, 10, 2.3],
  [149, 149, 34.27],
  [150, 150, 34.5],
  [151, 150, 34.5],
]) {
  test(`${kilometers} kilometer geeft ${vergoed} vergoede kilometers`, () => {
    assert.equal(vergoedeKilometers(kilometers), vergoed);
    const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers });
    assert.equal(resultaat.opbouw.vergoedeKilometers, vergoed);
    assert.equal(resultaat.uitTeKeren, bedrag);
  });
}

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('goedkeuring is teamleider tot en met €250,00 en manager vanaf €250,01', () => {
  const opDrempel = berekenVergoeding({ categorie: 'ov', bedrag: 250 });
  const bovenDrempel = berekenVergoeding({ categorie: 'ov', bedrag: 250.01 });

  assert.equal(opDrempel.uitTeKeren, 250);
  assert.equal(opDrempel.opbouw.goedkeuring, 'teamleider');
  assert.equal(bovenDrempel.uitTeKeren, 250.01);
  assert.equal(bovenDrempel.opbouw.goedkeuring, 'manager');
});

test('goedkeuring van exact €250,00 is teamleider voor opleiding', () => {
  const declaratie = berekenVergoeding({ categorie: 'opleiding', bedrag: 250 });

  assert.equal(declaratie.uitTeKeren, 250);
  assert.equal(declaratie.opbouw.goedkeuring, 'teamleider');
});

test('goedkeuring is gebaseerd op het afgeronde uit te keren bedrag', () => {
  const declaratie = berekenVergoeding({ categorie: 'ov', bedrag: 250.004 });

  assert.equal(declaratie.uitTeKeren, 250);
  assert.equal(declaratie.opbouw.goedkeuring, 'teamleider');
});

test('hotelnota boven het maximum vereist goedkeuring door de teamleider', () => {
  const declaratie = berekenVergoeding({ categorie: 'hotel', bedrag: 300 });

  assert.equal(declaratie.uitTeKeren, 250);
  assert.equal(declaratie.opbouw.afgetopt, true);
  assert.equal(declaratie.opbouw.goedkeuring, 'teamleider');
});

test('kilometerdeclaratie bevat goedkeuring op basis van het uit te keren bedrag', () => {
  const declaratie = berekenVergoeding({ categorie: 'kilometers', kilometers: 150 });

  assert.equal(declaratie.uitTeKeren, 34.5);
  assert.equal(declaratie.opbouw.goedkeuring, 'teamleider');
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});
