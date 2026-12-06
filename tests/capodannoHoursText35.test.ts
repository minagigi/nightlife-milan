import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { allCapodannoEventsIncludingTemporarilyHidden } from '../lib/capodannoEvents';
import { formatCapodannoHours35 } from '../lib/capodanno/capodannoUi35';
import { CAPODANNO_HOURS_TEXT_LOCALES, translateCapodannoHoursText35 } from '../lib/capodanno/hoursText35';

const NUMERIC = /^\d{2}:\d{2}\s*[–-]\s*\d{2}:\d{2}$/;
// parole italiane che non devono restare nelle altre lingue
const ITALIAN = /\b(Orari|Chiuso|Esaurito|Nessun[ao]?|del Comune|da annunciare|prenotabile|restauro|crociera|invernale|su richiesta|in definizione|in aggiornamento)\b/;

test('Orari Capodanno scritti a parole: ogni frase ha la traduzione in tutte le 34 lingue diverse dall’italiano', () => {
  for (const loc of ALL_35_LOCALES) {
    if (loc === 'it') continue;
    assert.ok(CAPODANNO_HOURS_TEXT_LOCALES.includes(loc), `Manca la lingua ${loc} nel dizionario degli orari`);
  }
  const texts = new Set(
    allCapodannoEventsIncludingTemporarilyHidden.map((e) => e.hours.trim()).filter((h) => h && !NUMERIC.test(h) && /\p{L}/u.test(h)),
  );
  assert.ok(texts.size > 0);
  for (const h of texts) {
    assert.ok(translateCapodannoHoursText35(h, 'en'), `Orario senza traduzione: «${h}» (aggiungilo a lib/capodanno/hoursText35.ts)`);
    for (const loc of ALL_35_LOCALES) {
      if (loc === 'it') {
        assert.equal(formatCapodannoHours35(h, 'it'), h);
        continue;
      }
      const out = formatCapodannoHours35(h, loc);
      assert.ok(out && out !== h, `«${h}» non tradotto in ${loc}`);
      assert.doesNotMatch(out, ITALIAN, `«${h}» in ${loc} contiene ancora italiano: «${out}»`);
      assert.doesNotMatch(out, /\{r\}/, `segnaposto non sostituito in ${loc}`);
    }
  }
});

test('Orari Capodanno: gli intervalli di date restano nel testo tradotto', () => {
  assert.equal(formatCapodannoHours35('Chiuso 23/12 – 06/01 (Sold Out)', 'de'), 'Geschlossen 23/12 – 06/01 (Sold Out)');
  assert.equal(formatCapodannoHours35('Chiuso definitivamente', 'en'), 'Permanently closed');
  assert.equal(formatCapodannoHours35('20:30 – 05:00', 'ar'), '20:30 – 05:00');
});
