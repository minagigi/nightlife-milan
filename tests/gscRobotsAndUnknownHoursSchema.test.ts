import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import robots from '../app/robots';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { CAPODANNO_END_TIME_UNKNOWN_SLUGS } from '../lib/capodanno/capodannoUnknownDetailsSlugs';

function toArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function robotsPatternMatches(pattern: string, targetPath: string): boolean {
  if (!pattern) return false;
  const endAnchored = pattern.endsWith('$');
  const core = endAnchored ? pattern.slice(0, -1) : pattern;
  const escaped = core
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '.*');
  const regex = new RegExp(`^${escaped}${endAnchored ? '$' : ''}`);
  return regex.test(targetPath);
}

function isAllowedForRule(
  allowRules: string[],
  disallowRules: string[],
  targetPath: string,
): boolean {
  let bestLen = -1;
  let bestAllowed = true;

  for (const rule of disallowRules) {
    if (robotsPatternMatches(rule, targetPath)) {
      if (rule.length > bestLen) {
        bestLen = rule.length;
        bestAllowed = false;
      }
    }
  }

  for (const rule of allowRules) {
    if (robotsPatternMatches(rule, targetPath)) {
      if (rule.length >= bestLen) {
        bestLen = rule.length;
        bestAllowed = true;
      }
    }
  }

  return bestAllowed;
}

test('robots() permette le URL pubbliche (incluse /ro/cartier* e /private-parties) e blocca le aree private per tutti i crawler chiave', () => {
  const cfg = robots();
  const rules = Array.isArray(cfg.rules) ? cfg.rules : [cfg.rules];

  const targetAgents = [
    '*',
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'PerplexityBot',
  ];

  const allowedPaths = [
    '/',
    '/llms.txt',
    '/llms-full.txt',
    '/sitemap.xml',
    '/ro/cartier-viata-de-noapte-milano',
    '/ro/cartiere/brera-milano-viata-de-noapte',
    '/private-parties',
    '/it/feste-private-milano',
  ];

  const blockedPaths = [
    '/cart',
    '/cart?sku=1',
    '/it/cart',
    '/ro/cart',
    '/checkout',
    '/checkout/pay/sess_1',
    '/it/checkout/pay/sess_1',
    '/account',
    '/it/account',
    '/thank-you',
    '/it/thank-you?session_id=1',
    '/crm',
    '/it/crm/login',
    '/analytics/',
    '/api/track',
    '/private/x',
  ];

  for (const ua of targetAgents) {
    const group = rules.find((g) => toArray(g.userAgent).includes(ua));
    assert.ok(group, `Gruppo robots mancante per User-Agent ${ua}`);
    const allow = toArray(group.allow);
    const disallow = toArray(group.disallow);

    for (const p of allowedPaths) {
      assert.equal(
        isAllowedForRule(allow, disallow, p),
        true,
        `${ua} dovrebbe permettere ${p}`,
      );
    }

    for (const p of blockedPaths) {
      assert.equal(
        isAllowedForRule(allow, disallow, p),
        false,
        `${ua} dovrebbe bloccare ${p}`,
      );
    }
  }
});

test('Capodanno con orari non dichiarati (Farinami Garden): date ISO YYYY-MM-DD senza orario e performer Organization', () => {
  const slug = 'capodanno-farinami-garden-sesto-san-giovanni';
  assert.equal(CAPODANNO_END_TIME_UNKNOWN_SLUGS.has(slug), true);

  const event = getCapodannoEventBySlug(slug);
  assert.ok(event, `Evento Capodanno non trovato per slug ${slug}`);

  const startDateOnly = event.startISO.slice(0, 10);
  const endDateOnly = event.endISO.slice(0, 10);
  assert.equal(startDateOnly, '2026-12-31');
  assert.equal(endDateOnly, '2027-01-01');
  assert.match(startDateOnly, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(endDateOnly, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(startDateOnly.includes('T'), false);
  assert.equal(endDateOnly.includes('T'), false);

  const repoRoot = path.resolve(__dirname, '..');
  const hubSrc = fs.readFileSync(
    path.join(repoRoot, 'components', 'CapodannoHubView.tsx'),
    'utf8',
  );
  const detailSrc = fs.readFileSync(
    path.join(repoRoot, 'components', 'CapodannoDetailView.tsx'),
    'utf8',
  );

  assert.match(
    hubSrc,
    /endDate:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(ev\.slug\)\s*\?\s*ev\.endISO\.slice\(0,\s*10\)\s*:\s*ev\.endISO/,
  );
  assert.match(
    hubSrc,
    /performer:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(ev\.slug\)\s*\?\s*\{\s*'@type':\s*'Organization',\s*name:\s*ev\.venueName\s*\}/,
  );
  assert.doesNotMatch(
    hubSrc,
    /endDate:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(ev\.slug\)\s*\?\s*undefined/,
  );
  assert.doesNotMatch(
    hubSrc,
    /performer:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(ev\.slug\)\s*\?\s*undefined/,
  );

  assert.match(
    detailSrc,
    /endDate:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(event\.slug\)\s*\?\s*event\.endISO\.slice\(0,\s*10\)\s*:\s*event\.endISO/,
  );
  assert.match(
    detailSrc,
    /performer:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(event\.slug\)\s*\?\s*\{\s*'@type':\s*'Organization',\s*name:\s*event\.venueName,?\s*\}/,
  );
  assert.doesNotMatch(
    detailSrc,
    /endDate:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(event\.slug\)\s*\?\s*undefined/,
  );
  assert.doesNotMatch(
    detailSrc,
    /performer:\s*CAPODANNO_END_TIME_UNKNOWN_SLUGS\.has\(event\.slug\)\s*\?\s*undefined/,
  );
});
