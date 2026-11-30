import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES, getLocalizedEventSlug35 } from '../lib/i18n/localizedSlugs35';
import { renderOctoberProgrammeNote } from '../lib/october-events/programmeNotes';
import { getOctoberEventCopy, getOctoberEventSlug } from '../lib/october-events/copy';
import { OCTOBER_EVENTS, assertOctoberNativeCoverage } from '../lib/octoberEvents';

const REPO_ROOT = path.resolve(__dirname, '..');

test('Meraviglioso Cortina 2026-12-05..07 Import: 6 events across 35 locales, Dec 5 dinner Sold Out, Alta Quota menu, zero third-party leaks', () => {
  const merEvents = OCTOBER_EVENTS.filter((e) => e.venue.id === 'v-meraviglioso-cortina');
  assert.equal(merEvents.length, 6, `Expected 6 Meraviglioso Cortina events, got ${merEvents.length}`);

  const routeSlugs: string[] = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'lib/october-events/routeSlugs.json'), 'utf8'),
  );

  const soldOutDinner = merEvents.find((e) => e.id === 'axel-meraviglioso-crt-dinner-20261205');
  assert.ok(soldOutDinner, 'Missing Dec 5 Rosario Rannisi dinner');
  assert.equal(soldOutDinner.admissionStatus, 'sold_out', 'Dec 5 Rosario Rannisi dinner must be sold_out');

  for (const ev of merEvents) {
    const slug = getOctoberEventSlug(ev);
    assert.ok(routeSlugs.includes(slug), `Slug ${slug} missing from routeSlugs.json`);

    const imgAbs = path.join(REPO_ROOT, 'public', ev.image.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(imgAbs), `Missing poster on disk: ${imgAbs}`);
    const size = fs.statSync(imgAbs).size;
    assert.ok(size <= 300 * 1024, `Poster exceeds 300 KB: ${imgAbs} (${size} B)`);

    for (const loc of ALL_35_LOCALES) {
      const copy = getOctoberEventCopy(ev, loc);
      const locSlug = getLocalizedEventSlug35(slug, loc);
      assert.equal(copy.slug, locSlug);
      assert.ok(copy.metaTitle.length <= 62, `metaTitle > 62 for ${ev.id}/${loc}: ${copy.metaTitle}`);
      assert.ok(copy.metaDescription.length <= 158, `metaDescription > 158 for ${ev.id}/${loc}: ${copy.metaDescription}`);

      const noteText = renderOctoberProgrammeNote({ kind: 'meraviglioso-cortina-menu' }, loc);
      assert.equal(noteText.includes('\u2014'), false, `Em-dash found in programmeNote (${loc})`);
      assert.equal(JSON.stringify(ev).includes('\u2014'), false, `Em-dash found in record ${ev.id}`);

      const raw = JSON.stringify(copy);
      assert.equal(
        /0436|2737|meravigliosoclub|335\s*529\s*0025|3355290025/i.test(raw),
        false,
        `Forbidden external/Axel phone leak in ${ev.id}/${loc}`,
      );
      assert.equal(copy.sections.length, 8);
      assert.equal(copy.faqs.length, 25);
      assert.match(raw, /Alta Quota/, `Missing Alta Quota menu note in ${ev.id}/${loc}`);
      assert.match(raw, /351\s*912\s*7047/, `Missing NLM WhatsApp Concierge in ${ev.id}/${loc}`);
    }
  }
});
