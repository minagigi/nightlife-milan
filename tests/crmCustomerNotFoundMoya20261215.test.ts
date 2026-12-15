import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const blobReq = createRequire(import.meta.url);
const undiciForBlob = createRequire(blobReq.resolve('@vercel/blob'))('undici') as typeof import('undici');
const { MockAgent, getGlobalDispatcher, setGlobalDispatcher } = undiciForBlob;
import {
  emptyProfile,
  listCustomerIndex,
  profileIndexEntry,
  readCustomerProfile,
  removeCustomerFromIndex,
  resetCustomerIndexSweepForTests,
  upsertIndexEntries,
  type CrmCustomerProfile,
} from '../lib/crmCustomer360';
import { loadCustomer360 } from '../lib/crmOperations';
import { buildSearchIndex, matchesSearchIndex, parseSearchQuery } from '../lib/crmSearch';
import {
  clearMemoryStoreForTests,
  clearOrderCacheForTests,
  listAllOrders,
} from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

function buildMoyaOrder(): SinglePassOrder {
  return {
    id: 'NLM-CONC-20261124-105A4B',
    accessPin: 'MOYA24',
    memberId: 'mbr_moya',
    status: 'paid',
    salesSource: 'whatsapp_concierge_stripe',
    createdAt: '2026-11-24T01:10:40.000Z',
    updatedAt: '2026-12-01T06:55:21.817Z',
    paidAt: '2026-11-24T01:22:11.000Z',
    eventDate: '2026-12-31',
    locale: 'en',
    customer: {
      fullName: 'RGNA Cells',
      email: 'no-email-nlm-conc-20261124-105a4b@concierge.nightlifemilan.local',
      whatsapp: '+34616318873',
      age: 0,
      spokenLanguages: ['AU'],
    },
    items: [
      {
        skuId: 'stripe-line-1',
        venueId: 'club-event',
        venueName: 'Cenone di Gala 3 portate - Terrazza Gallia',
        eventSlug: 'concierge',
        category: 'club-entry',
        title: 'Cenone di Gala 3 portate - Terrazza Gallia',
        arrivalTime: '',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 22500,
        unitFeeCents: 0,
        unitTotalCents: 22500,
        feeRate: 0,
        quantity: 2,
        lineBaseCents: 45000,
        lineFeeCents: 0,
        lineTotalCents: 45000,
        eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2,
    subtotalBaseCents: 45000,
    feeRate: 0.2,
    feeCents: 9000,
    totalCents: 54000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 45000,
    presentmentFeeMinor: 9000,
    presentmentTotalMinor: 54000,
    fxRate: 1,
    fxTimestamp: '2026-11-24T01:10:40.000Z',
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    operational: {
      eventName: 'Capodanno Terrazza Gallia · 31/12/2026',
      eventDate: '2026-12-31',
      updatedAt: '2026-12-01T06:55:20.757Z',
    },
    fulfillment: {
      status: 'da_acquistare',
      updatedAt: '2026-12-01T06:55:21.817Z',
    },
  };
}

function installMockVercelBlob(initialBlobs: Record<string, unknown>) {
  const store = new Map<string, string>();
  for (const [k, v] of Object.entries(initialBlobs)) {
    store.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  }
  const stats = { listCalls: 0, putPaths: [] as string[], deletedPaths: [] as string[] };

  const agent = new MockAgent();
  agent.disableNetConnect();

  const privateOrigin = agent.get('https://mockstore.private.blob.vercel-storage.com');
  privateOrigin
    .intercept({ path: /.*/, method: 'GET' })
    .reply((opts) => {
      const u = new URL(opts.path, 'https://mockstore.private.blob.vercel-storage.com');
      const pathname = decodeURIComponent(u.pathname.replace(/^\/+/, ''));
      const val = store.get(pathname);
      if (val === undefined) {
        return { statusCode: 404, data: 'Not Found' };
      }
      return {
        statusCode: 200,
        data: val,
        responseOptions: {
          headers: {
            'content-type': 'application/json',
            'content-length': String(Buffer.byteLength(val)),
            'last-modified': new Date().toUTCString(),
            etag: '"mock-etag"',
          },
        },
      };
    })
    .persist();

  const apiOrigin = agent.get('https://vercel.com');
  apiOrigin
    .intercept({ path: /^\/api\/blob\/?(?:\?.*)?$/, method: 'GET' })
    .reply((opts) => {
      stats.listCalls += 1;
      const u = new URL(opts.path, 'https://vercel.com');
      const prefix = u.searchParams.get('prefix') || '';
      const limit = Number(u.searchParams.get('limit') || '500');
      const cursorNum = Number(u.searchParams.get('cursor') || '0');
      const matching = [...store.entries()]
        .filter(([k]) => k.startsWith(prefix))
        .sort(([a], [b]) => a.localeCompare(b));
      const slice = matching.slice(cursorNum, cursorNum + limit);
      const nextCursor = cursorNum + limit < matching.length ? String(cursorNum + limit) : undefined;
      return {
        statusCode: 200,
        data: JSON.stringify({
          blobs: slice.map(([pathname, val]) => ({
            url: `https://mockstore.private.blob.vercel-storage.com/${pathname}`,
            downloadUrl: `https://mockstore.private.blob.vercel-storage.com/${pathname}?download=1`,
            pathname,
            size: Buffer.byteLength(val),
            uploadedAt: new Date().toISOString(),
            etag: 'mock-etag',
          })),
          hasMore: Boolean(nextCursor),
          ...(nextCursor ? { cursor: nextCursor } : {}),
        }),
        responseOptions: { headers: { 'content-type': 'application/json' } },
      };
    })
    .persist();

  apiOrigin
    .intercept({ path: /^\/api\/blob\/delete(?:\?.*)?$/, method: 'POST' })
    .reply((opts) => {
      const parsed = JSON.parse(String(opts.body || '{}')) as { urls?: string[] };
      for (const raw of parsed.urls || []) {
        const pathname = raw.startsWith('http')
          ? decodeURIComponent(new URL(raw).pathname.replace(/^\/+/, ''))
          : raw.replace(/^\/+/, '');
        store.delete(pathname);
        stats.deletedPaths.push(pathname);
      }
      return {
        statusCode: 200,
        data: JSON.stringify({ deleted: true }),
        responseOptions: { headers: { 'content-type': 'application/json' } },
      };
    })
    .persist();

  apiOrigin
    .intercept({ path: /^\/api\/blob\/?(?:\?.*)?$/, method: 'PUT' })
    .reply((opts) => {
      const u = new URL(opts.path, 'https://vercel.com');
      const pathname = decodeURIComponent(u.searchParams.get('pathname') || '').replace(/^\/+/, '');
      const bodyStr =
        typeof opts.body === 'string'
          ? opts.body
          : Buffer.isBuffer(opts.body)
            ? opts.body.toString('utf8')
            : String(opts.body ?? '');
      store.set(pathname, bodyStr);
      stats.putPaths.push(pathname);
      return {
        statusCode: 200,
        data: JSON.stringify({
          url: `https://mockstore.private.blob.vercel-storage.com/${pathname}`,
          downloadUrl: `https://mockstore.private.blob.vercel-storage.com/${pathname}?download=1`,
          pathname,
          contentType: 'application/json',
          contentDisposition: '',
        }),
        responseOptions: { headers: { 'content-type': 'application/json' } },
      };
    })
    .persist();

  return { agent, store, stats };
}

test('Serverless cold-start: loadCustomer360 resolves Roni Moya (cust_28536474f0d7385e) when profile blob is missing from customers-index.json and self-heals the index', async () => {
  const savedBlobToken = process.env.BLOB_READ_WRITE_TOKEN;
  const origDispatcher = getGlobalDispatcher();
  clearMemoryStoreForTests();
  resetCustomerIndexSweepForTests();

  const moyaOrder = buildMoyaOrder();
  const moyaProfile: CrmCustomerProfile = {
    ...emptyProfile('cust_28536474f0d7385e', '2026-11-24T01:05:00.000Z'),
    fullName: 'Roni Moya',
    phones: ['34616318873'],
    language: 'AU',
    source: 'whatsapp',
    updatedAt: '2026-11-24T01:38:00.000Z',
  };
  const otherProfile: CrmCustomerProfile = {
    ...emptyProfile('cust_1111111111111111', '2026-12-01T10:00:00.000Z'),
    fullName: 'Cliente Indicizzato',
    phones: ['393409998877'],
    tags: ['VIP'],
    updatedAt: '2026-12-10T10:00:00.000Z',
  };

  // Simulate exact production divergence:
  // - cust_28536474f0d7385e.json exists on Blob
  // - customers-index.json exists on Blob WITHOUT cust_28536474f0d7385e (only otherProfile)
  // - NLM-CONC-20261124-105A4B ("RGNA Cells", +34616318873) exists in orders-index.json and orders/
  const mock = installMockVercelBlob({
    'crm/v1/customers/cust_28536474f0d7385e.json': moyaProfile,
    'crm/v1/customers/cust_1111111111111111.json': otherProfile,
    'crm/v1/customers-index.json': {
      version: 1,
      updatedAt: '2026-12-10T10:00:00.000Z',
      customers: [profileIndexEntry(otherProfile)],
    },
    'single-pass/v1/orders/NLM-CONC-20261124-105A4B.json': moyaOrder,
    'single-pass/v1/orders-index.json': {
      version: 1,
      updatedAt: '2026-12-01T06:55:21.817Z',
      orders: [
        {
          id: moyaOrder.id,
          email: moyaOrder.customer.email,
          fullName: moyaOrder.customer.fullName,
          whatsapp: moyaOrder.customer.whatsapp,
          age: 0,
          spokenLanguages: ['AU'],
          venueIds: ['club-event'],
          channels: ['venue'],
          itemSummary: '2x Cenone di Gala 3 portate - Terrazza Gallia',
          totalHeadcount: 2,
          subtotalBaseCents: 45000,
          feeCents: 9000,
          totalCents: 54000,
          presentmentCurrency: 'EUR',
          presentmentTotalMinor: 54000,
          fxRate: 1,
          status: 'paid',
          whatsappGroupStatus: 'scheduled_dec_20',
          whatsappGroupInviteUrl: null,
          createdAt: moyaOrder.createdAt,
          updatedAt: moyaOrder.updatedAt,
          paidAt: moyaOrder.paidAt,
          salesSource: 'whatsapp_concierge_stripe',
          eventDate: '2026-12-31',
        },
      ],
    },
    'single-pass/v1/carts-index.json': { version: 1, updatedAt: '2026-12-01T00:00:00.000Z', carts: [] },
    'crm/v1/database.json': { version: 1, updatedAt: '2026-12-01T00:00:00.000Z', contacts: {}, syncRuns: [] },
  });

  const savedRetries = process.env.VERCEL_BLOB_RETRIES;
  process.env.VERCEL_BLOB_RETRIES = '0';
  process.env.BLOB_READ_WRITE_TOKEN = 'vercel_blob_rw_mockstore_secret123';
  setGlobalDispatcher(mock.agent);

  try {
    // 1) Cold-start Lambda B opening /it/crm/customer/cust_28536474f0d7385e directly
    const { customer } = await loadCustomer360('cust_28536474f0d7385e');
    assert.ok(customer, 'loadCustomer360 must NOT return null on cold-start for cust_28536474f0d7385e');
    assert.equal(customer.id, 'cust_28536474f0d7385e');
    assert.equal(customer.fullName, 'Roni Moya');
    assert.equal(customer.paidOrders.length, 1);
    assert.equal(customer.paidOrders[0].id, 'NLM-CONC-20261124-105A4B');
    assert.equal(customer.totalSpentCents, 54000);

    // 2) Verify customers-index.json on Blob was permanently healed without losing or overwriting otherProfile
    const rawIndexAfter = JSON.parse(mock.store.get('crm/v1/customers-index.json') || '{}') as {
      customers: Array<{ id: string; fullName?: string; tags?: string[] }>;
    };
    assert.ok(
      rawIndexAfter.customers.some((c) => c.id === 'cust_28536474f0d7385e' && c.fullName === 'Roni Moya'),
      'customers-index.json must now contain Roni Moya permanently',
    );
    assert.ok(
      rawIndexAfter.customers.some(
        (c) => c.id === 'cust_1111111111111111' && c.tags?.includes('VIP'),
      ),
      'existing indexed customers must be preserved intact (insert-if-absent)',
    );

    // 3) Simulate a brand-new cold-start Lambda C: listCustomerIndex() immediately contains Roni Moya
    clearOrderCacheForTests();
    resetCustomerIndexSweepForTests();
    const coldIndexC = await listCustomerIndex();
    assert.ok(coldIndexC.some((c) => c.id === 'cust_28536474f0d7385e'));

    // 4) Search parity: searching "moya" matches the order row even though order.customer.fullName is "RGNA Cells"
    const q = parseSearchQuery('moya');
    const searchIdx = buildSearchIndex(
      [moyaOrder.id, moyaOrder.customer.fullName, customer.fullName, ...customer.emails],
      [moyaOrder.customer.whatsapp, ...customer.phones],
    );
    assert.equal(matchesSearchIndex(searchIdx, q), true);
  } finally {
    setGlobalDispatcher(origDispatcher);
    await mock.agent.close();
    clearMemoryStoreForTests();
    resetCustomerIndexSweepForTests();
    if (savedRetries === undefined) delete process.env.VERCEL_BLOB_RETRIES;
    else process.env.VERCEL_BLOB_RETRIES = savedRetries;
    if (savedBlobToken === undefined) delete process.env.BLOB_READ_WRITE_TOKEN;
    else process.env.BLOB_READ_WRITE_TOKEN = savedBlobToken;
  }
});

test('Serverless cold-start: alias lookup, delete safety, insert-if-absent concurrency and missing-order sweep healing', async () => {
  const savedBlobToken = process.env.BLOB_READ_WRITE_TOKEN;
  const origDispatcher = getGlobalDispatcher();
  clearMemoryStoreForTests();
  resetCustomerIndexSweepForTests();

  const moyaOrder = buildMoyaOrder();
  // Profile B shares phone with Profile A, both outside index initially, opened via alias ID
  const profileA: CrmCustomerProfile = {
    ...emptyProfile('cust_aaaaaaaaaaaaaaaa', '2026-11-20T10:00:00.000Z'),
    fullName: 'Elena Rossi',
    emails: ['elena.rossi@example.com'],
    phones: ['393331112233'],
    source: 'whatsapp',
  };
  const profileB: CrmCustomerProfile = {
    ...emptyProfile('cust_bbbbbbbbbbbbbbbb', '2026-11-25T10:00:00.000Z'),
    emails: ['elena.rossi@example.com'],
    phones: ['393331112233'],
    source: 'vendita',
  };
  const indexedFresh: CrmCustomerProfile = {
    ...emptyProfile('cust_cccccccccccccccc', '2026-12-05T10:00:00.000Z'),
    fullName: 'Marco Aggiornato',
    phones: ['393470001122'],
    tags: ['VVIP'],
  };

  // Order blob exists on disk, but orders-index.json is initially empty!
  const mock = installMockVercelBlob({
    'crm/v1/customers/cust_aaaaaaaaaaaaaaaa.json': profileA,
    'crm/v1/customers/cust_bbbbbbbbbbbbbbbb.json': profileB,
    // Blob on disk for cust_cccccccccccccccc has old tag, while customers-index.json has fresh tag ['VVIP']:
    // insert-if-absent sweep MUST NOT overwrite cust_cccccccccccccccc in customers-index.json!
    'crm/v1/customers/cust_cccccccccccccccc.json': { ...indexedFresh, tags: [] },
    'crm/v1/customers-index.json': {
      version: 1,
      updatedAt: '2026-12-12T10:00:00.000Z',
      customers: [profileIndexEntry(indexedFresh)],
    },
    'single-pass/v1/orders/NLM-CONC-20261124-105A4B.json': moyaOrder,
    'single-pass/v1/orders-index.json': { version: 1, updatedAt: '2026-12-01T00:00:00.000Z', orders: [] },
    'single-pass/v1/carts-index.json': { version: 1, updatedAt: '2026-12-01T00:00:00.000Z', carts: [] },
    'crm/v1/database.json': { version: 1, updatedAt: '2026-12-01T00:00:00.000Z', contacts: {}, syncRuns: [] },
  });

  const savedRetries = process.env.VERCEL_BLOB_RETRIES;
  process.env.VERCEL_BLOB_RETRIES = '0';
  process.env.BLOB_READ_WRITE_TOKEN = 'vercel_blob_rw_mockstore_secret123';
  setGlobalDispatcher(mock.agent);

  try {
    // Derived alias for e:elena.rossi@example.com is neither cust_aaaa... nor cust_bbbb..., so direct readCustomerProfile returns null
    // and loadCustomer360 must await ensureCustomerIndexSwept() without intra-Lambda race!
    const { customerIdForIdentity } = await import('../lib/crmIdentity');
    const derivedAlias = customerIdForIdentity('elena.rossi@example.com', '393331112233', 'x');
    const resAlias = await loadCustomer360(derivedAlias);
    assert.ok(resAlias.customer, 'Alias lookup must succeed via cold-start sweep');
    assert.equal(resAlias.customer.fullName, 'Elena Rossi');
    assert.equal(resAlias.customer.id, 'cust_aaaaaaaaaaaaaaaa');

    // Verify insert-if-absent preserved Marco Aggiornato's VVIP tag in customers-index.json
    const idxDoc = JSON.parse(mock.store.get('crm/v1/customers-index.json') || '{}') as {
      customers: Array<{ id: string; tags?: string[] }>;
    };
    const marco = idxDoc.customers.find((c) => c.id === 'cust_cccccccccccccccc');
    assert.deepEqual(marco?.tags, ['VVIP']);

    // Verify non-existent customer ID returns null without triggering repeated list() storms within 5 min
    const listBefore404 = mock.stats.listCalls;
    const resMissing1 = await loadCustomer360('cust_0000000000000000');
    const resMissing2 = await loadCustomer360('cust_ffffffffffffffff');
    assert.equal(resMissing1.customer, null);
    assert.equal(resMissing2.customer, null);
    assert.equal(
      mock.stats.listCalls,
      listBefore404,
      'Repeated 404 lookups within sweep interval must not trigger extra Blob list() calls',
    );

    // Verify removeCustomerFromIndex also deletes the underlying profile blob so future sweeps never resurrect it
    await removeCustomerFromIndex('cust_bbbbbbbbbbbbbbbb');
    assert.equal(await readCustomerProfile('cust_bbbbbbbbbbbbbbbb'), null);

    // Verify missing order blob was also healed into orders-index.json
    await new Promise((r) => setTimeout(r, 80));
    clearOrderCacheForTests();
    const ordersAfter = await listAllOrders(100);
    assert.equal(ordersAfter.length, 1);
    assert.equal(ordersAfter[0].id, 'NLM-CONC-20261124-105A4B');
    const ordersIdxDoc = JSON.parse(mock.store.get('single-pass/v1/orders-index.json') || '{}') as {
      orders: Array<{ id: string }>;
    };
    assert.ok(ordersIdxDoc.orders.some((o) => o.id === 'NLM-CONC-20261124-105A4B'));
  } finally {
    setGlobalDispatcher(origDispatcher);
    await mock.agent.close();
    clearMemoryStoreForTests();
    resetCustomerIndexSweepForTests();
    if (savedRetries === undefined) delete process.env.VERCEL_BLOB_RETRIES;
    else process.env.VERCEL_BLOB_RETRIES = savedRetries;
    if (savedBlobToken === undefined) delete process.env.BLOB_READ_WRITE_TOKEN;
    else process.env.BLOB_READ_WRITE_TOKEN = savedBlobToken;
  }
});
