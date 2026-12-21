import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getWhatsAppReopenedPartnerAlternativeSlugs,
  isExSoldOut3112PayLinkSession,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

const SLUG = 'capodanno-super-g-cervinia';

test('21 dic 2026: cenone Super G Cervinia sold out su sito, carrello, pay-link e Luis', () => {
  assert.equal(isSoldOutPricesVisibleNye(SLUG), true);
  assert.equal(isWhatsAppOnlyReopenedNye(SLUG), false);
  assert.equal(isSoldOutSinglePassVenue('super-g-cervinia'), true);
  assert.equal(isSoldOutSinglePassVenue('super-g-cortina'), false);
  assert.equal(isSoldOutSinglePassVenue('rotonda-besana'), true);

  const alt = getWhatsAppReopenedPartnerAlternativeSlugs(SLUG);
  assert.deepEqual(alt, ['capodanno-super-g-cortina', 'capodanno-super-g-madonna-di-campiglio', 'capodanno-the-box-courmayeur']);
  for (const s of alt) assert.equal(isSoldOutPricesVisibleNye(s), false);

  assert.equal(
    isExSoldOut3112PayLinkSession({ capodanno: 'true' }, [{ name: 'Super G Cervinia · Dinner & Party + Gatto delle Nevi' }]),
    true,
  );
  assert.equal(
    isExSoldOut3112PayLinkSession({ capodanno: 'true' }, [{ name: 'Super G Cortina Faloria · Dinner & Party' }]),
    false,
  );

  const now = Date.parse('2026-12-21T12:00:00+01:00');
  for (const lang of ['it', 'en'] as const) {
    const cat = buildVoiceNyeCatalog(lang, now);
    assert.doesNotMatch(cat.text, /cervinia/i, `Luis (${lang}) non deve proporre il cenone di Cervinia`);
  }
});
