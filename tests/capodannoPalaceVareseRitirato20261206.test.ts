import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CAPODANNO_EVENT_BASE_SLUGS, capodannoEventPath, capodannoEventSlug, resolveRetiredCapodannoEventRedirect } from '../lib/capodanno/routes';

// Palace Grand Hotel Varese è chiuso per restauro da fine ottobre 2026, riapertura prevista a maggio 2027
// (VareseNews, Varesenoi 29/10/2026, Il Giorno): il 31/12 non apre. Nessuna fonte per «Sold Out».
test('Palace Grand Hotel Varese: evento Capodanno ritirato con redirect permanente verso Varese / Shed Club', () => {
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-palace-grand-hotel-varese'));
  for (const loc of ['it', 'en', 'de', 'fr', 'es']) {
    const old = capodannoEventSlug('capodanno-palace-grand-hotel-varese', loc);
    assert.equal(
      resolveRetiredCapodannoEventRedirect(old, loc),
      capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', loc),
    );
  }
  const events = fs.readFileSync('lib/capodannoEvents.ts', 'utf8');
  assert.doesNotMatch(events, /Palace Grand Hotel Varese[^"]{0,80}Sold Out/);
  assert.equal(fs.existsSync('public/images/events/capodanno-2027-posters/capodanno-palace-grand-hotel-varese.webp'), false);
});
