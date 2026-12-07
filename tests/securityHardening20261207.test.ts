import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  findSuspiciousClientIpHashes,
  RECOVERY_MAX_CONTACTS_PER_CLIENT_IP,
} from '@/lib/crmAbandonedRecovery';
import { hashClientIp } from '@/lib/clientIp';
import {
  CRM_LOGIN_MAX_FAILURES_PER_IP,
  crmLoginBlocked,
  recordCrmLoginFailure,
} from '@/lib/crmLoginThrottle';

const rec = (ip: string, email?: string, whatsapp?: string) => ({
  attribution: { clientIpHash: hashClientIp(ip) },
  customer: { email, whatsapp },
});

test('recupero: una connessione con troppi contatti diversi è sospetta', () => {
  const many = Array.from({ length: RECOVERY_MAX_CONTACTS_PER_CLIENT_IP + 1 }, (_, i) =>
    rec('203.0.113.7', `vittima${i}@example.com`),
  );
  const out = findSuspiciousClientIpHashes(many);
  assert.ok(out.has(hashClientIp('203.0.113.7')!));
});

test('recupero: un cliente che riprova con la stessa email non è sospetto', () => {
  const same = Array.from({ length: 10 }, () => rec('198.51.100.2', 'Mario@Example.com'));
  assert.equal(findSuspiciousClientIpHashes(same).size, 0);
});

test('recupero: entro la soglia (es. famiglia o amici sulla stessa rete) nessun blocco', () => {
  const few = [
    rec('192.0.2.1', 'a@example.com'),
    rec('192.0.2.1', undefined, '+39 333 1234567'),
    rec('192.0.2.1', 'c@example.com'),
  ];
  assert.equal(findSuspiciousClientIpHashes(few).size, 0);
});

test('recupero: i record senza impronta IP (vecchi o del Concierge) non sono mai sospetti', () => {
  const legacy = Array.from({ length: 10 }, (_, i) => ({ customer: { email: `x${i}@example.com` } }));
  assert.equal(findSuspiciousClientIpHashes(legacy).size, 0);
});

test("impronta IP: stabile e senza l'indirizzo in chiaro", () => {
  const h = hashClientIp('203.0.113.7')!;
  assert.equal(h, hashClientIp(' 203.0.113.7 '));
  assert.ok(!h.includes('203'));
  assert.equal(hashClientIp(''), undefined);
});

test('login CRM: dopo 5 errori la connessione è bloccata, le altre no', async () => {
  const now = Date.UTC(2030, 0, 1, 10, 0, 0);
  const ip = '203.0.113.99';
  for (let i = 0; i < CRM_LOGIN_MAX_FAILURES_PER_IP; i += 1) {
    assert.equal(await crmLoginBlocked(ip, now), false);
    await recordCrmLoginFailure(ip, now);
  }
  assert.equal(await crmLoginBlocked(ip, now), true);
  assert.equal(await crmLoginBlocked('198.51.100.50', now), false);
  // finestra successiva: di nuovo libero
  assert.equal(await crmLoginBlocked(ip, now + 16 * 60 * 1000), false);
});
