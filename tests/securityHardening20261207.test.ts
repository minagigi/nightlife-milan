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

import {
  clearCrmAuthMemoryStoreForTests,
  createCrmRecoveryGrant,
  encryptCrmVaultSecret,
  hashCrmPassword,
  resolveActiveCrmCredentials,
  updateCrmVaultCredentials,
  verifyCrmCredentialsInput,
  verifyCrmPasswordHash,
  verifyCrmRecoveryGrant,
  writeCrmVaultDocForTests,
} from '@/lib/crmAuthVault';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';

const VAULT_SECRET = 'test-crm-session-secret-with-at-least-thirty-two-bytes-12345';

async function withVaultEnv(fn: () => Promise<void>): Promise<void> {
  const prev = {
    BLOB_READ_WRITE_TOKEN: process.env.BLOB_READ_WRITE_TOKEN,
    CRM_SESSION_SECRET: process.env.CRM_SESSION_SECRET,
    CRM_USER: process.env.CRM_USER,
    CRM_PASSWORD: process.env.CRM_PASSWORD,
  };
  delete process.env.BLOB_READ_WRITE_TOKEN;
  process.env.CRM_SESSION_SECRET = VAULT_SECRET;
  process.env.CRM_USER = 'admin-env';
  process.env.CRM_PASSWORD = 'env-password-123';
  clearCrmAuthMemoryStoreForTests();
  try {
    await fn();
  } finally {
    clearCrmAuthMemoryStoreForTests();
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test('password CRM: impronta scrypt, mai la password in chiaro', () => {
  const h = hashCrmPassword('una-password-lunga-1');
  assert.equal(h.algo, 'scrypt');
  assert.ok(!JSON.stringify(h).includes('una-password-lunga-1'));
  assert.equal(verifyCrmPasswordHash('una-password-lunga-1', h), true);
  assert.equal(verifyCrmPasswordHash('una-password-lunga-2', h), false);
  assert.notDeepEqual(hashCrmPassword('una-password-lunga-1'), h);
});

test('password CRM: il cambio salva solo l’impronta', () =>
  withVaultEnv(async () => {
    const res = await updateCrmVaultCredentials('env-password-123', 'admin-nuovo', 'password-nuova-456');
    assert.equal(res.ok, true);
    const active = await resolveActiveCrmCredentials();
    assert.equal(active?.username, 'admin-nuovo');
    assert.equal(active?.checkPassword('password-nuova-456'), true);
    assert.equal(active?.legacyEncrypted, undefined);
    assert.equal((await verifyCrmCredentialsInput('admin-nuovo', 'password-nuova-456')).ok, true);
  }));

test('password CRM: il vecchio vault cifrato si converte al primo accesso, stessa epoca', () =>
  withVaultEnv(async () => {
    const box = encryptCrmVaultSecret({
      username: 'admin-vecchio',
      password: 'vecchia-password-789',
      updatedAt: '2026-11-01T00:00:00.000Z',
      updatedBy: 'test',
    });
    writeCrmVaultDocForTests({
      version: 1,
      passwordEpoch: 4,
      updatedAt: '2026-11-01T00:00:00.000Z',
      encrypted: box,
    });
    const before = await resolveActiveCrmCredentials();
    assert.equal(before?.legacyEncrypted, true);
    assert.equal(before?.passwordEpoch, 4);
    const login = await verifyCrmCredentialsInput('admin-vecchio', 'vecchia-password-789');
    assert.equal(login.ok, true);
    const after = await resolveActiveCrmCredentials();
    assert.equal(after?.legacyEncrypted, undefined);
    assert.equal(after?.passwordEpoch, 4);
    assert.equal(after?.checkPassword('vecchia-password-789'), true);
  }));

test('recupero CRM: il permesso vale 15 minuti e solo per l’epoca corrente', () =>
  withVaultEnv(async () => {
    const now = 1_900_000_000;
    const grant = createCrmRecoveryGrant(3, VAULT_SECRET, now);
    assert.equal(verifyCrmRecoveryGrant(grant, 3, VAULT_SECRET, now + 60), true);
    assert.equal(verifyCrmRecoveryGrant(grant, 4, VAULT_SECRET, now + 60), false);
    assert.equal(verifyCrmRecoveryGrant(grant, 3, VAULT_SECRET, now + 16 * 60), false);
    assert.equal(verifyCrmRecoveryGrant(grant, 3, 'altro-segreto-lungo-abbastanza-1234567890', now + 60), false);
    assert.equal(verifyCrmRecoveryGrant(grant.replace(/\.3\./, '.9.'), 9, VAULT_SECRET, now + 60), false);
    const res = await updateCrmVaultCredentials({ recoveryGrant: true }, 'admin-env', 'scelta-dopo-recupero-1');
    assert.equal(res.ok, true);
    assert.equal((await verifyCrmCredentialsInput('admin-env', 'scelta-dopo-recupero-1')).ok, true);
  }));

test('limite in memoria: oltre la soglia la connessione è fermata, le altre no', () => {
  const lim = createMemoryRateLimiter({ windowMs: 1000, maxPerKey: 2 });
  assert.equal(lim.take('a', 0), true);
  assert.equal(lim.take('a', 10), true);
  assert.equal(lim.take('a', 20), false);
  assert.equal(lim.take('b', 20), true);
  assert.equal(lim.take('a', 1500), true);
});
