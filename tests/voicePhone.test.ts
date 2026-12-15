import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPhone, defaultPhoneCountry, phoneCountries, splitInternational } from '../lib/voice/phone';
import { PHONE_COPY } from '../lib/voice/phoneCopy';
import { ENABLED_LOCALES } from '../lib/i18n/localeRegistry';
import { normalizeWhatsappDigits } from '../lib/crmWhatsappOutbox';

test('menu del prefisso: paese iniziale dalla lingua della pagina', () => {
  const want: Record<string, string> = { it: 'IT', en: 'GB', de: 'DE', fr: 'FR', es: 'ES', pt: 'PT', sq: 'AL', ar: 'SA', zh: 'CN', el: 'GR', ga: 'IE', sv: 'SE', no: 'NO', bs: 'BA' };
  for (const [locale, country] of Object.entries(want)) assert.equal(defaultPhoneCountry(locale), country, locale);
  assert.equal(defaultPhoneCountry('xx'), 'GB');
  for (const locale of ENABLED_LOCALES) {
    assert.ok(PHONE_COPY[locale.code], `testi mancanti: ${locale.code}`);
    for (const text of Object.values(PHONE_COPY[locale.code]).slice(1)) assert.match(text, /\{code\}/, locale.code);
    assert.ok(phoneCountries(locale.code).length > 200, locale.code);
  }
  const de = phoneCountries('de').find((c) => c.country === 'DE');
  assert.equal(de?.name, 'Deutschland');
  assert.equal(de?.code, '+49');
});

test('numero incollato con + o 00: paese riconosciuto e prefisso tolto', () => {
  assert.deepEqual(splitInternational('+39 333 123 4567', 'GB'), { country: 'IT', national: '3331234567' });
  assert.deepEqual(splitInternational('0049 151 23456789', 'IT'), { country: 'DE', national: '15123456789' });
  assert.deepEqual(splitInternational('+1 416 555 0123', 'IT'), { country: 'CA', national: '4165550123' });
  // 7911 è una serie di Guernsey: un cellulare britannico vero (7400) da Jersey torna al Regno Unito.
  assert.deepEqual(splitInternational('+44 7911 123456', 'JE'), { country: 'GG', national: '7911123456' });
  assert.deepEqual(splitInternational('+44 7400 123456', 'JE'), { country: 'GB', national: '7400123456' });
  assert.equal(splitInternational('+3', 'IT'), null);
  assert.equal(splitInternational('+39', 'GB'), null);
  assert.equal(splitInternational('333 123 4567', 'IT'), null);
});

test('controllo della lunghezza e formato E.164', () => {
  assert.deepEqual(checkPhone('333 123 4567', 'IT'), { ok: true, e164: '+393331234567' });
  assert.deepEqual(checkPhone('07911 123456', 'GB'), { ok: true, e164: '+447911123456' });
  assert.deepEqual(checkPhone('0151 23456789', 'DE'), { ok: true, e164: '+4915123456789' });
  assert.deepEqual(checkPhone('+33 6 12 34 56 78', 'IT'), { ok: true, e164: '+33612345678' });
  assert.deepEqual(checkPhone('611 1234', 'IS'), { ok: true, e164: '+3546111234' });
  assert.deepEqual(checkPhone('333 12', 'IT'), { ok: false, reason: 'short' });
  assert.deepEqual(checkPhone('7911 123456 7890', 'GB'), { ok: false, reason: 'long' });
  assert.deepEqual(checkPhone('', 'IT'), { ok: false, reason: 'short' });
  assert.equal(checkPhone('abc', 'IT').ok, false);
});

test('il numero E.164 arriva alla scheda CRM con le stesse cifre di prima', () => {
  // Gli italiani scritti senza prefisso restano riconosciuti come prima.
  assert.equal(normalizeWhatsappDigits('+393331234567'), '393331234567');
  assert.equal(normalizeWhatsappDigits('3331234567'), '393331234567');
  assert.equal(normalizeWhatsappDigits('0044 7911 123456'), '447911123456');
  // Con + o 00 davanti il prefisso è già scritto: niente 39 aggiunto (Islanda, Estonia, Belgio fisso).
  assert.equal(normalizeWhatsappDigits('+3546111234'), '3546111234');
  assert.equal(normalizeWhatsappDigits('+3725123456'), '3725123456');
  assert.equal(normalizeWhatsappDigits('003221234567'), '3221234567');
  // E.164 corto (Niue) accettato dalla sessione; senza prefisso 7 cifre restano troppo poche.
  assert.equal(normalizeWhatsappDigits('+6837012'), '6837012');
  assert.equal(normalizeWhatsappDigits('7012345'), '');
});
