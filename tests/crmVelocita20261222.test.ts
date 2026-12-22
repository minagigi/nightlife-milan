import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, test } from 'node:test';
import {
  clearBlobCollectionsForTests,
  dropBlobBundleFor,
  loadBlobCollection,
  noteBlobWritten,
  type BlobCollectionIo,
} from '../lib/blobCollection';
import { BlobWriteConflictError, guardedUpdate, type GuardedIo } from '../lib/blobGuardedUpdate';
import { readPrivateBlobTextWithEtag } from '../lib/blobPrivateRead';
import { softCrmHref } from '../lib/crmSoftNav';
import { listCustomerIndex, readCustomerProfile, updateCustomerProfile } from '../lib/crmCustomer360';
import { clearMemoryStoreForTests, mergeOrdersWithIndex, writeCrmBlobJson } from '../lib/single-pass/store';
import type { SinglePassOrder, SinglePassOrderSummary } from '../lib/single-pass/types';

const ORDERS = 'single-pass/v1/orders/';
const BUNDLE = 'single-pass/v1/orders-bundle.json';

/** Archivio finto: ogni scrittura cambia il timbro. `lagging` = la lista mostra ancora lo stato vecchio. */
function fakeStore(count = 0) {
  const files = new Map<string, { text: string; stamp: string }>();
  let version = 0;
  const reads: string[] = [];
  const tasks: Array<() => Promise<void>> = [];
  const failing = new Set<string>();
  let frozen: Array<{ pathname: string; stamp: string }> | null = null;
  const listNow = () => [...files].map(([pathname, f]) => ({ pathname, stamp: f.stamp }));
  const set = (path: string, value: unknown) => {
    version += 1;
    files.set(path, { text: JSON.stringify(value), stamp: `v${version}` });
  };
  for (let i = 0; i < count; i += 1) set(`${ORDERS}O${i}.json`, { id: `O${i}`, n: i });
  const io: BlobCollectionIo = {
    list: async (prefix) => (frozen || listNow()).filter((b) => b.pathname.startsWith(prefix)),
    readText: async (path) => {
      reads.push(path);
      if (failing.has(path)) throw new Error('503');
      return files.get(path)?.text ?? null;
    },
    writeText: async (path, text) => {
      version += 1;
      files.set(path, { text, stamp: `v${version}` });
    },
    remove: async (path) => {
      files.delete(path);
    },
    schedule: (task) => tasks.push(task),
    now: () => Date.now(),
  };
  return {
    io,
    files,
    reads,
    failing,
    set,
    freezeList: () => {
      frozen = listNow();
    },
    flush: async () => {
      for (const t of tasks.splice(0)) await t();
    },
  };
}
const load = (s: ReturnType<typeof fakeStore>) => loadBlobCollection<{ id: string; n: number }>(ORDERS, s.io);

beforeEach(() => {
  clearBlobCollectionsForTests();
  clearMemoryStoreForTests();
});

test('timbro uguale: nessuna rilettura; timbro cambiato: si rilegge solo quel file', async () => {
  const s = fakeStore(20);
  assert.equal((await load(s)).entries.size, 20);
  s.reads.length = 0;
  await load(s);
  assert.deepEqual(s.reads, []);
  s.set(`${ORDERS}O3.json`, { id: 'O3', n: 99 });
  const again = await load(s);
  assert.deepEqual(s.reads, [`${ORDERS}O3.json`]);
  assert.equal(again.entries.get(`${ORDERS}O3.json`)?.n, 99);
});

test('server freddo: tutto dal pacchetto, tranne i file cambiati dopo', async () => {
  const s = fakeStore(20);
  await load(s);
  await s.flush();
  assert.ok(s.files.has(BUNDLE));
  s.set(`${ORDERS}O5.json`, { id: 'O5', n: 500 });
  clearBlobCollectionsForTests();
  s.reads.length = 0;
  const cold = await load(s);
  assert.deepEqual(s.reads, [BUNDLE, `${ORDERS}O5.json`]);
  assert.equal(cold.entries.size, 20);
  assert.equal(cold.entries.get(`${ORDERS}O5.json`)?.n, 500);
});

test('pacchetto rotto: si leggono i file veri', async () => {
  const s = fakeStore(12);
  s.files.set(BUNDLE, { text: '{rotto', stamp: 'x' });
  const got = await load(s);
  assert.equal(got.entries.size, 12);
  assert.deepEqual(got.failed, []);
});

test('scritto qui con la lista in ritardo: vale il file vero, anche se nuovo o cancellato', async () => {
  const s = fakeStore(10);
  await load(s);
  s.freezeList();
  for (const [path, value] of [[`${ORDERS}O1.json`, { id: 'O1', n: 11 }], [`${ORDERS}NEW.json`, { id: 'NEW', n: 1 }]] as const) {
    s.set(path, value);
    noteBlobWritten(path);
  }
  const got = await load(s);
  assert.equal(got.entries.get(`${ORDERS}O1.json`)?.n, 11);
  assert.equal(got.entries.get(`${ORDERS}NEW.json`)?.n, 1);
});

test('un file presente ma non letto è dichiarato, mai scartato in silenzio né sostituito dal valore vecchio', async () => {
  const s = fakeStore(10);
  await load(s);
  s.set(`${ORDERS}O2.json`, { id: 'O2', n: 22 });
  s.failing.add(`${ORDERS}O2.json`);
  const got = await load(s);
  assert.deepEqual(got.failed, [`${ORDERS}O2.json`]);
  assert.equal(got.entries.has(`${ORDERS}O2.json`), false);
  await s.flush();
});

test('vuoto ma ancora in lista = non letto; vuoto e sparito = cancellato', async () => {
  const s = fakeStore(3);
  const { readText } = s.io;
  s.io.readText = async (p) => (p.endsWith('O1.json') ? null : readText(p));
  assert.deepEqual((await load(s)).failed, [`${ORDERS}O1.json`]);
  clearBlobCollectionsForTests();
  s.io.readText = async (p) => {
    if (p.endsWith('O1.json')) s.files.delete(p);
    return readText(p);
  };
  const got = await load(s);
  assert.deepEqual(got.failed, []);
  assert.equal(got.entries.size, 2);
});

test('chi riceve un ordine può modificarlo: la copia conservata non cambia', async () => {
  const s = fakeStore(12);
  (await load(s)).entries.get(`${ORDERS}O0.json`)!.n = 777;
  assert.equal((await load(s)).entries.get(`${ORDERS}O0.json`)?.n, 0);
});

test('ordine cancellato: sparisce dalla lettura e i suoi dati non restano nel pacchetto', async () => {
  const s = fakeStore(12);
  await load(s);
  await s.flush();
  const gone = `${ORDERS}O4.json`;
  s.files.delete(gone);
  noteBlobWritten(gone);
  await dropBlobBundleFor(gone, s.io);
  assert.equal(s.files.has(BUNDLE), false);
  assert.equal((await load(s)).entries.has(gone), false);
});

test('cancellazione arrivata mentre il pacchetto si scrive: il pacchetto si butta', async () => {
  const s = fakeStore(12);
  await load(s);
  const { writeText } = s.io;
  s.io.writeText = async (p, t) => {
    await writeText(p, t);
    s.files.delete(`${ORDERS}O4.json`);
  };
  await s.flush();
  assert.equal(s.files.has(BUNDLE), false);
});

test('lista non leggibile: l\'errore arriva a chi chiama', async () => {
  const s = fakeStore(2);
  s.io.list = async () => {
    throw new Error('503');
  };
  await assert.rejects(load(s), /503/);
});

const order = (id: string, updatedAt: string, status = 'pending') =>
  ({ id, updatedAt, status, createdAt: `2026-12-0${id.slice(-1)}T10:00:00.000Z`, items: [] }) as unknown as SinglePassOrder;
const summary = (id: string, updatedAt: string) => order(id, updatedAt) as unknown as SinglePassOrderSummary;

test('indice più nuovo della lista: il pagamento appena arrivato si vede subito', async () => {
  const files = new Map([['a', order('NLM-SP-1', '2026-12-05')], ['b', order('NLM-SP-2', '2026-12-05')]]);
  const read: string[] = [];
  const got = await mergeOrdersWithIndex(
    [summary('NLM-SP-1', '2026-12-06'), summary('NLM-SP-2', '2026-12-04'), summary('NLM-SP-3', '2026-12-06'), summary('NLM-SP-4', '2026-12-06')],
    files,
    async (id) => {
      read.push(id);
      return id === 'NLM-SP-4' ? null : order(id, '2026-12-06', 'paid');
    },
  );
  assert.deepEqual(read.sort(), ['NLM-SP-1', 'NLM-SP-3', 'NLM-SP-4']);
  assert.deepEqual(got.orders.map((o) => `${o.id}:${o.status}`), ['NLM-SP-3:paid', 'NLM-SP-2:pending', 'NLM-SP-1:paid']);
  assert.deepEqual(got.unread, [], 'una voce orfana dell\'indice non è un ordine non letto');
});

test('ordine dell\'indice che dà errore: contato tra i non letti', async () => {
  const got = await mergeOrdersWithIndex([summary('NLM-SP-1', '2026-12-06')], new Map(), async () => {
    throw new Error('503');
  });
  assert.deepEqual(got.unread, ['NLM-SP-1']);
});

function fakeDoc(initial: string[] | null) {
  let value = initial;
  let etag = initial ? 1 : 0;
  const io: GuardedIo<string[]> = {
    read: async () => ({ value: value && [...value], etag: value ? `"${etag}"` : '' }),
    write: async (next, cond) => {
      if ('ifMatch' in cond && cond.ifMatch !== `"${etag}"`) throw new BlobWriteConflictError();
      if ('onlyIfAbsent' in cond && value) throw new BlobWriteConflictError();
      value = next;
      etag += 1;
    },
    wait: async () => {},
  };
  return { io, get: () => value, other: (v: string) => { value = [...(value || []), v]; etag += 1; } };
}

test('due scritture insieme: restano tutte e due', async () => {
  const doc = fakeDoc(['a']);
  let first = true;
  await guardedUpdate(doc.io, (cur) => {
    if (first) doc.other('bot');
    first = false;
    return [...(cur || []), 'operatore'];
  });
  assert.deepEqual(doc.get(), ['a', 'bot', 'operatore']);
  const empty = fakeDoc(null);
  first = true;
  await guardedUpdate(empty.io, (cur) => {
    if (first) empty.other('bot');
    first = false;
    return [...(cur || []), 'operatore'];
  });
  assert.deepEqual(empty.get(), ['bot', 'operatore']);
});

test('contesa senza fine: errore, mai una sovrascrittura', async () => {
  const doc = fakeDoc(['a']);
  let n = 0;
  await assert.rejects(
    guardedUpdate(doc.io, (cur) => {
      n += 1;
      doc.other(`bot${n}`);
      return [...(cur || []), 'operatore'];
    }),
    BlobWriteConflictError,
  );
  assert.equal(n, 8);
  assert.equal(doc.get()?.length, 9);
});

test('condizione rifiutata a file fermo: si scrive lo stesso; risposta persa: niente doppione', async () => {
  let value = ['a'];
  await guardedUpdate<string[]>(
    {
      read: async () => ({ value, etag: 'fisso' }),
      write: async (next, cond) => {
        if (!('unconditional' in cond)) throw new BlobWriteConflictError();
        value = next;
      },
      wait: async () => {},
    },
    (cur) => [...(cur || []), 'b'],
  );
  assert.deepEqual(value, ['a', 'b']);

  const doc = fakeDoc(['a']);
  const { write } = doc.io;
  let lost = true;
  doc.io.write = async (next, cond) => {
    await write(next, cond);
    if (lost) {
      lost = false;
      throw new BlobWriteConflictError();
    }
  };
  await guardedUpdate(doc.io, (cur) => [...(cur || []), 'nota']);
  assert.deepEqual(doc.get(), ['a', 'nota']);
});

test('profilo salvato da un altro con ora più avanti: l\'elenco riceve comunque la modifica', async () => {
  const id = 'cust_0123456789abcdef';
  const first = await updateCustomerProfile(id, (p) => {
    p.fullName = 'Prova Uno';
  });
  const ahead = new Date(Date.now() + 60_000).toISOString();
  await writeCrmBlobJson(`crm/v1/customers/${id}.json`, { ...first, updatedAt: ahead });
  const saved = await updateCustomerProfile(id, (p) => {
    p.followUpAt = '2026-12-30';
  });
  assert.ok(saved.updatedAt > ahead, 'sempre dopo la versione riletta');
  assert.equal((await listCustomerIndex()).find((c) => c.id === id)?.followUpAt, '2026-12-30');
  assert.equal((await readCustomerProfile(id))?.fullName, 'Prova Uno');
});

test('la versione del file arriva senza il prefisso debole', async () => {
  const got = await readPrivateBlobTextWithEtag('x.json', {
    token: 't',
    getImpl: (async () => ({ statusCode: 200, stream: new Response('{}').body, blob: { etag: 'W/"abc"' } })) as never,
  });
  assert.deepEqual(got, { text: '{}', etag: '"abc"' });
});

test('cambio pagina veloce solo tra pagine del CRM nella stessa lingua', () => {
  const here = 'https://nightlifemilan.com/it/crm/customer/c_1?back=x';
  const soft = (to: string) => softCrmHref(to, here);
  assert.equal(soft('/it/crm/clienti?q=rossi'), '/it/crm/clienti?q=rossi');
  assert.equal(soft('/it/crm?vista=fees#commissioni-pr'), '/it/crm?vista=fees#commissioni-pr');
  assert.equal(soft('/it/crm/contact/abc'), '/it/crm/contact/abc');
  for (const to of [
    '#ordini',
    '/crm',
    '/it/crm/export',
    '/it/crm/ecommerce-export?x=1',
    '/it/crm/single-pass/export',
    '/it/crm/login',
    '/api/crm/documents/1',
    '/it',
    'https://example.com/it/crm',
    'mailto:prova',
  ]) assert.equal(soft(to), null, to);
});

test('il profitto del diario toglie le trattenute Stripe sui bonifici come le altre pagine', () => {
  const diary = fs.readFileSync(path.join(process.cwd(), 'components/crm/CrmDiaryHome.tsx'), 'utf8');
  assert.match(diary, /summarizeFeeEarnings\(data\.orders, payoutsSnapshot, now\)/);
  const page = fs.readFileSync(path.join(process.cwd(), 'app/(crm)/[locale]/crm/page.tsx'), 'utf8');
  assert.match(page, /payoutsSnapshot=\{payoutsSnapshot\}/);
});

test('la struttura del CRM non carica quella del sito pubblico (120 MB di codice a ogni accensione)', () => {
  const layout = fs.readFileSync(path.join(process.cwd(), 'app/(crm)/[locale]/layout.tsx'), 'utf8');
  assert.doesNotMatch(layout, /from '@\/components\/(SiteShell|Header|Footer|Providers)'/);
  assert.equal(fs.existsSync(path.join(process.cwd(), 'app/[locale]/crm')), false);
});
