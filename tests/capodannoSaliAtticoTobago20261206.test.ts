import test from 'node:test';
import assert from 'node:assert/strict';

test('SALI = Attico Tobago: evento e scheda col nome nuovo, vecchi URL in redirect permanente in tutte le lingue', async () => {
  const { capodannoEventSlug, capodannoEventPath, resolveRetiredCapodannoEventRedirect, CAPODANNO_EVENT_BASE_SLUGS } = await import('../lib/capodanno/routes');
  const { CAPODANNO_EVENTS } = await import('../lib/capodannoEvents');
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-sali-milano'));
  assert.ok(CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-attico-tobago-milano'));
  const ev = CAPODANNO_EVENTS.find((e: { slug: string }) => e.slug === 'capodanno-attico-tobago-milano') as { venueName: string; address: string } | undefined;
  assert.ok(ev);
  assert.match(ev.venueName, /Attico Tobago/);
  assert.match(ev.address, /Via Santa Sofia 37/);
  const { enabledLocaleCodes } = await import('../lib/i18n/localeRegistry');
  for (const loc of enabledLocaleCodes) {
    const old = capodannoEventSlug('capodanno-sali-milano', loc);
    assert.equal(resolveRetiredCapodannoEventRedirect(old, loc), capodannoEventPath('capodanno-attico-tobago-milano', loc), loc);
  }
  const { resolveVenueSlug } = await import('../lib/i18n/localizedSlugs35');
  for (const old of ['sali-milano', 'sali-rooftop-milano', 'sali-santa-sofia']) {
    assert.equal(resolveVenueSlug(old), 'attico-tobago-milano', old);
  }
});
