import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { NextRequest } from 'next/server';
import robots from '../app/robots';
import { buildPublicPlaceSchema } from '../components/PublicPlaceVenuePage';
import { mockGuides, mockVenues } from '../lib/data';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { enabledLocaleCodes, localePrefix, type LocaleCode } from '../lib/i18n/locales';
import {
  localizeInternalHref,
  resolveExistingGuideId,
} from '../lib/i18n/localizedSlugs35';
import { middleware } from '../middleware';

const REPO_ROOT = path.resolve(__dirname, '..');

function mkBotReq(pathnameWithSearch: string): NextRequest {
  return new NextRequest(`https://nightlifemilan.com${pathnameWithSearch}`, {
    headers: {
      host: 'nightlifemilan.com',
      'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    },
  });
}

function toArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function robotsPatternMatches(pattern: string, targetPath: string): boolean {
  if (!pattern) return false;
  const endAnchored = pattern.endsWith('$');
  const core = endAnchored ? pattern.slice(0, -1) : pattern;
  const escaped = core.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}${endAnchored ? '$' : ''}`).test(targetPath);
}

function isAllowedForRule(allowRules: string[], disallowRules: string[], targetPath: string): boolean {
  let bestLen = -1;
  let bestAllowed = true;
  for (const rule of disallowRules) {
    if (robotsPatternMatches(rule, targetPath) && rule.length > bestLen) {
      bestLen = rule.length;
      bestAllowed = false;
    }
  }
  for (const rule of allowRules) {
    if (robotsPatternMatches(rule, targetPath) && rule.length >= bestLen) {
      bestLen = rule.length;
      bestAllowed = true;
    }
  }
  return bestAllowed;
}

test('GSC robots.txt: omits non-standard Yandex Host directive and allows /api/event-poster/ while blocking /api/* private routes', () => {
  const cfg = robots();
  assert.equal('host' in cfg && Boolean(cfg.host), false, 'robots() must not emit non-RFC-9309 Host directive');

  const rules = Array.isArray(cfg.rules) ? cfg.rules : [cfg.rules];
  for (const ua of ['*', 'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
    const group = rules.find((g) => toArray(g.userAgent).includes(ua));
    assert.ok(group, `Missing robots group for ${ua}`);
    const allow = toArray(group.allow);
    const disallow = toArray(group.disallow);
    assert.equal(
      isAllowedForRule(allow, disallow, '/api/event-poster/nlm-justme-sunday-2026-07-26/sl?format=cover'),
      true,
      `${ua} must allow /api/event-poster/*`,
    );
    assert.equal(isAllowedForRule(allow, disallow, '/api/track'), false, `${ua} must still block /api/track`);
    assert.equal(isAllowedForRule(allow, disallow, '/crm'), false, `${ua} must still block /crm`);
    assert.equal(isAllowedForRule(allow, disallow, '/it/checkout'), false, `${ua} must still block /it/checkout`);
  }
});

test('GSC Redirect Error fix: non-ASCII Cyrillic canonical event URLs settle in 0 hops with zero redirect loop', async () => {
  const cyrillicUrls = [
    '/mk/nastani/финале-светско-првенство-шпанија-аргентина-голем-екран-милано-just-me-19-јули-2026',
    '/uk/podiyi/фінал-чемпіонату-світу-іспанія-аргентина-великий-екран-мілан-just-me-19-липня-2026',
  ];
  for (const rawPath of cyrillicUrls) {
    const encodedPath = new URL(rawPath, 'https://nightlifemilan.com').pathname;
    for (const variant of [rawPath, encodedPath]) {
      const res = await middleware(mkBotReq(variant));
      assert.equal(res.status, 200, `Expected 200 (0-hop) on ${variant}, got ${res.status}`);
      assert.equal(res.headers.get('location'), null, `Expected no Location header on ${variant}`);
    }
  }
});

test('GSC 404/5xx/Soft-404 remediation: all 6 real URL families resolve in a single 308 hop to 0-hop 200 OK canonical pages', async () => {
  const cases: Array<{ from: string; desc: string }> = [
    // Family A: /vip-concierge across root & localized
    { from: '/vip-concierge', desc: 'root /vip-concierge' },
    { from: '/el/vip-concierge', desc: 'el /vip-concierge' },
    { from: '/sr/vip-concierge', desc: 'sr /vip-concierge' },
    // Family B: /<locale>/<zonesDir>/duomo-*
    { from: '/it/quartieri/duomo-milano-vita-notturna', desc: 'it duomo zone' },
    { from: '/bg/kvartali/duomo-milano-noshten-zhivot', desc: 'bg duomo zone' },
    { from: '/uk/rayony/duomo-milan-nichne-zhyttya', desc: 'uk duomo zone' },
    // Family C: Legacy Italian-stem hybrid guides across 35 locales
    { from: '/lv/celvezi/celvedis-aftershow-sfilate-model-casting-party-milana-vip-galdini', desc: 'lv hybrid guide' },
    { from: '/pt/guides/guia-eventi-aziendali-feste-societa-milao-mesas-vip', desc: 'pt hybrid guide' },
    { from: '/bg/patevoditeli/gajd-eicma-fiera-moto-party-ufficiali-milano-vip-masi', desc: 'bg gajd hybrid guide' },
    { from: '/bg/patevoditeli/gajd-mido-fiera-rho-cene-aziendali-milano-vip-masi', desc: 'bg mido hybrid guide' },
    { from: '/lv/celvezi/celvedis-mido-fiera-rho-cene-aziendali-milana-vip-galdini', desc: 'lv mido hybrid guide' },
    { from: '/tr/guides/rehber-laurea-cattolica-milano-vip-masa', desc: 'tr /guides laurea-cattolica hybrid guide' },
    { from: '/lt/gidai/gidas-laurea-bicocca-milanas-vip-staliukai', desc: 'lt laurea-bicocca hybrid guide' },
    { from: '/el/odigoi/odigos-laurea-iulm-naba-marangoni-milano-trapezia-vip', desc: 'el laurea-iulm hybrid guide' },
    { from: '/mk/vodici/vodic-laurea-politecnico-polimi-milano-vip-masi', desc: 'mk laurea-polimi hybrid guide' },
    { from: '/fr/guides-pratiques/guide-dopo-partita-milan-san-siro-milan-tables-vip', desc: 'fr dopo-partita-milan hybrid guide' },
    { from: '/lt/gidai/gidas-halloween-31-ottobre-milanas-vip-staliukai', desc: 'lt hybrid guide' },
    { from: '/el/odigoi/odigos-cene-aziendali-natale-dicembre-milano-trapezia-vip', desc: 'el trapezia-vip hybrid guide' },
    { from: '/sq/udhezues/udhezues-milano-fashion-week-donna-settembre-party-milano-tavolina-vip', desc: 'sq mfw hybrid guide' },
    { from: '/hr/vodici/vodic-dopo-partita-derby-champions-san-siro-milano-vip-stolovi', desc: 'hr derby hybrid guide' },
    // Family D: REPVBLIC orphaned July mock events + renamed weekly localized nights
    { from: '/hr/events/repvblic-saturday-04-07-2026', desc: 'hr repvblic 04-07' },
    { from: '/fr/evenements/dirty-monday-repvblic-06-07-2026-milan-soiree', desc: 'fr dirty monday 06-07' },
    { from: '/sl/dogodki/repvblic-milano-ponedeljek-dirty-monday-zabava', desc: 'sl dirty monday weekly' },
    { from: '/mt/avvenimenti/repvblic-milan-l-erbgha-home-festin', desc: 'mt home wednesday weekly' },
    { from: '/cs/akce/repvblic-milan-ctvrtek-sbraake-party', desc: 'cs sbraake thursday weekly' },
    { from: '/nl/evenementen/repvblic-milaan-vrijdag-dirty-monday-edition-feest', desc: 'nl dirty-monday-edition friday weekly' },
    // Family E: Removed theater events in localized prefixes
    { from: '/hr/dogadaji/zabava-milano-non-aprite-quel-teatro-teatro-giorgio-gaber-2026-10-30', desc: 'hr removed theater' },
    { from: '/events/non-aprite-quel-teatro-teatro-giorgio-gaber-2026-10-30', desc: 'en removed theater' },
    // Family F: Past dated Oct-Dec 2026 events no longer in inventory + renamed Dec 13 JustMe event
    { from: '/events/saturday-night-justme-milano-2026-10-31', desc: 'expired oct 31 justme' },
    { from: '/no/arrangementer/fest-milano-incantami-dinner-signorvino-navigli-2026-12-02', desc: 'expired dec 2 signorvino' },
    { from: '/events/sunday-night-justme-milano-2026-12-13', desc: 'renamed dec 13 mc-pao justme' },
    // Family G: Unlisted historical clubs
    { from: '/clubs/brera-social-club', desc: 'brera-social-club' },
    { from: '/el/nychterina-klab/casa-fiori-chiari-milano-vip-trapezia', desc: 'el casa-fiori-chiari' },
    { from: '/zh/clubs/lacerba-milan-vip-kazuo', desc: 'zh lacerba' },
  ];

  for (const { from, desc } of cases) {
    const hop1 = await middleware(mkBotReq(from));
    assert.equal(hop1.status, 308, `[${desc}] Expected 308 on ${from}, got ${hop1.status}`);
    const locHeader = hop1.headers.get('location');
    assert.ok(locHeader, `[${desc}] Missing Location header on ${from}`);
    const targetUrl = new URL(locHeader, 'https://nightlifemilan.com');
    assert.notEqual(targetUrl.pathname, from, `[${desc}] Self-redirect on ${from}`);

    // Confirm 0-hop settling on target (no 2-hop chains)
    const hop2 = await middleware(mkBotReq(targetUrl.pathname + targetUrl.search));
    assert.equal(
      hop2.headers.get('location'),
      null,
      `[${desc}] 2-hop chain detected: ${from} -> ${targetUrl.pathname} -> ${hop2.headers.get('location')}`,
    );
    assert.equal(hop2.status, 200, `[${desc}] Target ${targetUrl.pathname} did not settle to 200`);
  }

  // Confirm sunday-night-justme-milano-2026-12-13 points to mc-pao-showcase event, not club
  const dec13 = await middleware(mkBotReq('/events/sunday-night-justme-milano-2026-12-13'));
  assert.match(dec13.headers.get('location') || '', /mc-pao-showcase-justme-milano-2026-12-13/);

  // Confirm genuinely unknown random slugs still fall through (no false-positive 308)
  for (const junk of ['/events/non-existent-random-slug-xyz', '/EgUFj3VMNe24V3AhyFcHQ==', '/uk/podiyi/ф']) {
    const junkRes = await middleware(mkBotReq(junk));
    assert.equal(junkRes.headers.get('location'), null, `Junk URL ${junk} must not 308 redirect`);
  }

  // Confirm hidden Gattopardo non-canonical hybrid stem does NOT resolve via Italian-stem fallback,
  // while hidden Gattopardo club URLs keep their 307 temporary redirect behavior
  assert.equal(resolveExistingGuideId('vodic-il-gattopardo-hybrid-legacy-test-vip-stolovi'), undefined);
  const gattopardoRes = await middleware(mkBotReq('/clubs/il-gattopardo-milano'));
  assert.equal(gattopardoRes.status, 307);
});

test('GSC Image Metadata & SportsEvent Rich Results + VoiceCallCta nofollow invariants', () => {
  const publicPlaces = mockVenues.filter((v) => v.isPublicPlace);
  assert.ok(publicPlaces.length >= 10, 'Expected >= 10 public place venues');

  for (const venue of publicPlaces) {
    for (const loc of ['en', 'it', 'lv', 'cs'] as LocaleCode[]) {
      const canonical = `https://nightlifemilan.com${localePrefix(loc)}/${getLocalizedDir35('clubs', loc)}/${venue.slugs.en}`;
      const schema = buildPublicPlaceSchema(venue, loc, canonical, venue.localizedContent.name.en, 'Desc', 'https://maps.google.com') as Record<string, any>;
      assert.ok(schema.image && typeof schema.image === 'object', `${venue.id} missing ImageObject`);
      assert.equal(schema.image['@type'], 'ImageObject');
      for (const field of ['url', 'contentUrl', 'license', 'acquireLicensePage', 'copyrightNotice', 'creditText', 'creator']) {
        assert.ok(schema.image[field], `${venue.id} (${loc}) ImageObject missing ${field}`);
      }
    }
  }

  const fbSrc = fs.readFileSync(path.join(REPO_ROOT, 'app', '[locale]', 'football-afterparties', 'page.tsx'), 'utf8');
  const sportsIdx = fbSrc.indexOf("'@type': 'SportsEvent'");
  assert.ok(sportsIdx > 0, 'SportsEvent block not found in football-afterparties');
  const sportsSlice = fbSrc.slice(sportsIdx, sportsIdx + 2400);
  for (const requiredToken of ['description:', 'image:', 'performer:', 'offers:', "priceCurrency: 'EUR'", 'validFrom:', 'availability:', 'url: canonicalUrl']) {
    assert.ok(sportsSlice.includes(requiredToken), `SportsEvent missing ${requiredToken}`);
  }

  const voiceSrc = fs.readFileSync(path.join(REPO_ROOT, 'components', 'voice', 'VoiceCallCta.tsx'), 'utf8');
  const nofollowMatches = voiceSrc.match(/rel="nofollow"/g) || [];
  assert.equal(nofollowMatches.length, 2, 'Both VoiceCallButton and VoiceCallMobileBar links to /concierge-call must carry rel="nofollow"');

  // Ensure mockGuides count invariant untouched
  assert.equal(mockGuides.length, 209);
});
