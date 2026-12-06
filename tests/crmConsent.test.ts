// A.1 (6 dic 2026): registro unico dei blocchi di contatto. Blob in memoria, nessun servizio esterno.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import {
  addContactBlock,
  blockLevel,
  blockSources,
  contactBlockPath,
  loadContactBlocks,
  readContactBlockLevel,
  removeContactBlock,
  setContactBlockSeedHashesForTests,
} from '../lib/crmConsent';
import { clearMemoryStoreForTests, readCrmBlobJson } from '../lib/single-pass/store';

delete process.env.BLOB_READ_WRITE_TOKEN;

test('due fonti sullo stesso numero: tolta una resta bloccato, tolte tutte il file sparisce', async () => {
  clearMemoryStoreForTests();
  await addContactBlock({ phone: '+39 340 111 2233', level: 'noReminders', source: 'bot:senza-solleciti' });
  await addContactBlock({ phone: '393401112233', level: 'noReminders', source: 'operator', note: 'chiesto al telefono' });
  let blocks = await loadContactBlocks();
  assert.equal(blockLevel(blocks, { phone: '393401112233' }), 'noReminders');
  assert.equal(blockSources(blocks, { phone: '393401112233' }).length, 2);

  await removeContactBlock({ phone: '3401112233', source: 'bot:senza-solleciti' });
  blocks = await loadContactBlocks();
  assert.equal(blockLevel(blocks, { phone: '393401112233' }), 'noReminders', 'resta la fonte operatore');
  assert.deepEqual(blockSources(blocks, { phone: '393401112233' }).map((s) => s.source), ['operator']);

  await removeContactBlock({ phone: '393401112233', source: 'operator' });
  blocks = await loadContactBlocks();
  assert.equal(blockLevel(blocks, { phone: '393401112233' }), 'none');
  assert.equal(await readCrmBlobJson(contactBlockPath('phone', '393401112233')), null, 'senza fonti il file si cancella');
});

test('lo stesso numero scritto in tre modi dà lo stesso blocco', async () => {
  clearMemoryStoreForTests();
  await addContactBlock({ phone: '+39 333 123 4567', level: 'doNotContact', source: 'operator' });
  const blocks = await loadContactBlocks();
  for (const written of ['+39 333 123 4567', '00393331234567', '333 1234567', '393331234567']) {
    assert.equal(blockLevel(blocks, { phone: written }), 'doNotContact', written);
    assert.equal(await readContactBlockLevel({ phone: written }), 'doNotContact', written);
  }
  assert.equal(blockLevel(blocks, { phone: '+39 333 123 4568' }), 'none');
});

test('il livello effettivo è il più alto tra le fonti, anche per le email', async () => {
  clearMemoryStoreForTests();
  await addContactBlock({ email: 'Anna.Rossi@Example.com', level: 'noReminders', source: 'unsubscribe-link' });
  assert.equal(await readContactBlockLevel({ email: 'anna.rossi@example.com' }), 'noReminders');
  await addContactBlock({ email: 'anna.rossi@example.com', level: 'doNotContact', source: 'bot:numeri-mai' });
  const blocks = await loadContactBlocks();
  assert.equal(blockLevel(blocks, { email: ' ANNA.ROSSI@example.com ' }), 'doNotContact');
  await removeContactBlock({ email: 'anna.rossi@example.com', source: 'bot:numeri-mai' });
  assert.equal(blockLevel(await loadContactBlocks(), { email: 'anna.rossi@example.com' }), 'noReminders');
});

test('la semina vale per hash: bloccata anche senza file e non si toglie con le fonti altrui', async () => {
  clearMemoryStoreForTests();
  const sha = (value: string) => crypto.createHash('sha256').update(value).digest('hex');
  setContactBlockSeedHashesForTests(['393330000001', '38640000002'].map(sha), [sha('prova.semina@example.com')]);
  try {
    const blocks = await loadContactBlocks();
    for (const phone of ['38640000002', '393330000001']) {
      assert.equal(blockLevel(blocks, { phone }), 'doNotContact', phone);
      assert.equal(await readCrmBlobJson(contactBlockPath('phone', phone)), null, `nessun file della semina per ${phone}`);
    }
    assert.equal(blockLevel(blocks, { phone: '333 000 0001' }), 'doNotContact', 'anche senza 39');
    assert.equal(blockLevel(blocks, { email: 'Prova.Semina@Example.com' }), 'doNotContact');
    assert.equal(await readContactBlockLevel({ email: 'prova.semina@example.com' }), 'doNotContact');
    await removeContactBlock({ phone: '393330000001', source: 'operator' });
    await removeContactBlock({ phone: '393330000001', source: 'bot:numeri-mai' });
    assert.equal(blockLevel(await loadContactBlocks(), { phone: '393330000001' }), 'doNotContact');
  } finally {
    setContactBlockSeedHashesForTests([], []);
  }
});
