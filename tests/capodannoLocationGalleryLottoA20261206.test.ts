import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getLottoALocationGallery, LOTTO_A_GALLERY_HIDDEN, LOTTO_A_LOCATION_ASSET_KEYS } from '../lib/capodanno/locationGalleryLottoA';

test('lotto A: gallerie bocciate dal revisore nascoste, gallerie della location reale al loro posto', () => {
  assert.ok(LOTTO_A_GALLERY_HIDDEN.size > 0);
  for (const slug of LOTTO_A_GALLERY_HIDDEN) {
    const r = getLottoALocationGallery(`${slug}-2027`);
    assert.ok(r.hideGallery || r.customAssetKeys, slug);
  }
  for (const [slug, keys] of Object.entries(LOTTO_A_LOCATION_ASSET_KEYS)) {
    assert.deepEqual(getLottoALocationGallery(`${slug}-2027`).customAssetKeys, keys);
    for (const k of keys) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', 'images', 'seo-events', 'master', `${k}.webp`)), k);
    }
  }
  assert.deepEqual(getLottoALocationGallery('capodanno-evento-non-del-lotto-2027'), {});
  const detail = fs.readFileSync(path.join(__dirname, '..', 'components', 'CapodannoDetailView.tsx'), 'utf8');
  assert.match(detail, /getLottoALocationGallery\(event\.slug\)/);
});
