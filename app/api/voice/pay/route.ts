import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import {
  VENUE_BY_ID,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getSkuMaxQuantity,
  getSkuMinQuantity,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
  resolveCatalogSku,
} from '@/lib/single-pass/catalog';
import { resolveStripeCredentials } from '@/lib/single-pass/stripe';
import { getPayLinkSession } from '@/lib/single-pass/payLink';
import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { patchVoiceCall, readVoiceCall } from '@/lib/voice/limit';
import { VOICE_FEE_NOTE, VOICE_PAY_CHANNEL } from '@/lib/voice/paidConfirmation';
import { readVoiceWaToken } from '@/lib/voice/whatsappToken';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Link di pagamento creato in chiamata: righe e prezzi solo dal catalogo del checkout, mai dal modello.
// Solo Capodanno (regola di Luigi, 22 nov: per le serate regolari il link parte solo dopo il suo ok).
const perCall = createMemoryRateLimiter({ windowMs: 3 * 60 * 60 * 1000, maxPerKey: 12 });
const SITE = 'https://nightlifemilan.com';
const STRIPE_VERSION = '2025-09-30.clover';
const LANGS = new Set('en it es fr de pt nl ru tr zh ar bg hr cs da et fi el hu ga lv lt mt pl ro sk sl sv no is uk sq sr bs mk'.split(' '));

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const euro = (cents: number) => (cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100));
const clip = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

type Wanted = { id: string; qty: number };

/** «sku*2, sku2*1» oppure [{id, quantita}]: la quantità manca → 1. */
function parseFormule(raw: unknown): Wanted[] {
  const list = Array.isArray(raw)
    ? raw.map((x) => (typeof x === 'string' ? x : `${(x as { id?: string })?.id ?? ''}*${(x as { quantita?: number })?.quantita ?? 1}`))
    : String(raw ?? '').split(/[,;\n]/);
  return list
    .map((part) => {
      const m = /^\s*\{?([^{}*\s]+?)\}?\s*(?:\*\s*(\d{1,3}))?\s*$/.exec(part);
      return m ? { id: m[1], qty: Number(m[2] || 1) } : null;
    })
    .filter((x): x is Wanted => Boolean(x && x.id))
    .slice(0, 6);
}

function form(params: URLSearchParams, prefix: string, value: unknown) {
  if (value === undefined || value === null || value === '') return;
  if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) form(params, `${prefix}[${k}]`, v);
  } else params.append(prefix, String(value));
}

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  if (!request.headers.get('origin')) return reply({ code: 'ORIGIN_FORBIDDEN' }, 403);
  let body: { token?: string; slug?: string; formule?: unknown; email?: string; eta?: string; verifica?: boolean | string };
  try {
    body = await request.json();
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  const caller = readVoiceWaToken(String(body.token || ''));
  if (!caller) return reply({ code: 'BAD_TOKEN' }, 403);
  if (!perCall.take(caller.id)) return reply({ code: 'VOICE_LIMIT', message: 'Troppi tentativi in questa chiamata: usa avvisa_team.' }, 429);

  // Attesa del pagamento: Luis chiede se il link creato in questa chiamata è stato pagato.
  if (body.verifica === true || body.verifica === 'true') {
    const record = await readVoiceCall(caller.call).catch(() => null);
    if (!record?.paySessionId) return reply({ ok: true, paid: false, message: 'Nessun link creato in questa chiamata.' });
    const session = await getPayLinkSession(record.paySessionId).catch(() => null);
    const paid = Boolean(session?.paid);
    return reply({
      ok: true,
      paid,
      message: paid
        ? 'Pagamento ricevuto. La conferma arriva al cliente per email e su WhatsApp.'
        : 'Il pagamento non risulta ancora: il cliente può pagare con calma, il link vale 24 ore.',
    });
  }

  const slug = clip(body.slug, 120);
  const { cards } = buildVoiceNyeCatalog(caller.lang === 'it' ? 'it' : 'en');
  const card = cards.find((c) => c.slug === slug);
  const venueId = card ? getVenueIdByEventSlug(slug) : null;
  if (!card || !venueId) {
    return reply(
      {
        code: 'NOT_BOOKABLE',
        message:
          'Link non creato: si crea solo per le serate di Capodanno del listino (id tra parentesi quadre). Per le serate settimanali usa avvisa_team, il team manda il link dopo l’ok.',
      },
      400,
    );
  }
  const official = new Set(getOfficialVenueSkus(venueId).map((sku) => sku.id));
  const wanted = parseFormule(body.formule);
  const picked = wanted.map((w) => ({ w, sku: official.has(w.id) ? resolveCatalogSku(w.id) : null }));
  const wrong = picked
    .filter((p) => !p.sku || p.sku.venueId !== venueId || !isCheckoutItemAllowed(p.sku, 'venue').ok)
    .map((p) => p.w.id);
  if (!wanted.length || wrong.length) {
    return reply(
      { code: 'BAD_FORMULA', message: `Formula non valida per ${card.name}: ${wrong.join(', ') || 'nessuna'}. Usa gli id tra graffe del listino di questo locale.` },
      400,
    );
  }
  const lines = picked.map(({ w, sku }) => {
    const s = sku!;
    const qty = Math.min(getSkuMaxQuantity(s), Math.max(getSkuMinQuantity(s), Math.round(w.qty)));
    return { sku: s, qty, title: caller.lang === 'it' ? s.titleIt : s.titleEn };
  });
  const baseCents = lines.reduce((sum, l) => sum + l.sku.basePriceCents * l.qty, 0);
  const feeRate = getSkuFeeRate(lines[0].sku);
  const feeCents = Math.round(baseCents * feeRate);
  const guests = lines.reduce((sum, l) => sum + l.qty * Math.max(1, l.sku.guestsPerUnit || 1), 0);
  const it = caller.lang === 'it';
  const feeName = `${it ? 'Servizio di Conciergerie & Transaction Fee' : 'Concierge Service & Transaction Fee'} (${Math.round(feeRate * 100)}%)`;

  // Stessa richiesta nella stessa chiamata (linea ripresa, Luis che richiama lo strumento): il link è uno solo.
  const payKey = `${slug}|${lines.map((l) => `${l.sku.id}*${l.qty}`).sort().join(',')}`;
  const email = clip(body.email, 200);
  const before = await readVoiceCall(caller.call).catch(() => null);
  if (before?.paySessionId && before.payKey === payKey && (!email || email === (before.payEmail || ''))) {
    return reply({
      ok: true,
      whatsapp: true,
      totale: `${euro(baseCents + feeCents)} €`,
      message: `Questo link è già stato inviato su WhatsApp in questa chiamata, totale ${euro(baseCents + feeCents)} €. Non richiamare lo strumento: di' al cliente di aprirlo da lì.`,
    });
  }

  const creds = await resolveStripeCredentials();
  if (!creds) return reply({ code: 'PAY_OFF', message: 'Pagamenti non disponibili ora: usa avvisa_team.' }, 503);
  const metadata: Record<string, string> = Object.fromEntries(
    Object.entries({
      source: 'whatsapp_concierge',
      canale: VOICE_PAY_CHANNEL,
      whatsapp: caller.digits,
      cliente: caller.name,
      prodotto: `${card.name} · Capodanno`,
      evento: slug,
      locale: VENUE_BY_ID[venueId]?.name || card.name,
      data_evento: '31/12',
      persone: String(guests),
      lingua: caller.lang,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : '',
      eta: /^\d{2}$/.test(clip(body.eta, 3)) ? clip(body.eta, 3) : '',
      capodanno: 'true',
      solo_prenotazione: 'false',
    })
      .filter(([, v]) => v)
      .map(([k, v]) => [k, v.slice(0, 450)]),
  );
  const params = new URLSearchParams();
  form(params, 'mode', 'payment');
  form(params, 'currency', 'eur');
  form(params, 'ui_mode', 'custom');
  form(params, 'adaptive_pricing', { enabled: 'true' });
  form(params, 'wallet_options', { link: { display: 'never' } });
  // Niente expires_at: Stripe dà già 24 ore, e i parametri restano uguali per la Idempotency-Key.
  form(params, 'metadata', metadata);
  form(params, 'payment_intent_data', { metadata });
  [...lines.map((l) => ({ name: `${card.name} · ${l.title}`.slice(0, 250), cents: l.sku.basePriceCents, qty: l.qty, desc: '' })),
    { name: feeName, cents: feeCents, qty: 1, desc: it ? VOICE_FEE_NOTE.it : VOICE_FEE_NOTE.en },
  ].forEach((line, i) =>
    form(params, `line_items[${i}]`, {
      quantity: line.qty,
      price_data: {
        currency: 'eur',
        unit_amount: line.cents,
        product_data: { name: line.name, description: line.desc, metadata: { whatsapp: caller.digits } },
      },
    }),
  );
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Stripe-Version': STRIPE_VERSION,
      ...(caller.call ? { 'Idempotency-Key': `luis-${crypto.createHash('sha256').update(`${caller.call}|${params}`).digest('hex')}` } : {}),
    },
    body: params,
    signal: AbortSignal.timeout(12000),
  }).catch(() => null);
  if (res?.status === 409) return reply({ ok: true, message: 'Il link è già in preparazione: non richiamare lo strumento, arriva su WhatsApp.' });
  const session = res?.ok ? ((await res.json()) as { id?: string }) : null;
  if (!session?.id) {
    console.error('[voice] pay link refused', res?.status);
    return reply({ code: 'PAY_OFF', message: 'Link non creato: usa avvisa_team.' }, 502);
  }
  await patchVoiceCall(caller.call, { paySessionId: session.id }).catch(() => {});
  const lang = LANGS.has(caller.lang) ? caller.lang : 'en';
  const url = `${SITE}${lang === 'en' ? '' : `/${lang}`}/checkout/pay/${session.id}`;
  const total = baseCents + feeCents;
  const summary = lines.map((l) => `• ${l.title} × ${l.qty} = ${euro(l.sku.basePriceCents * l.qty)} €`).join('\n');
  const text = it
    ? `${card.name} · Capodanno\n${summary}\n• ${feeName} = ${euro(feeCents)} €\nTotale ${euro(total)} €\n\nCompleta qui la prenotazione: trovi i dati già compilati, accetti i termini e paghi.\n${url}\n\n${VOICE_FEE_NOTE.it}\nIl link vale 24 ore. Ti consigliamo di arrivare 30 minuti prima.`
    : `${card.name} · New Year’s Eve\n${summary}\n• ${feeName} = ${euro(feeCents)} €\nTotal ${euro(total)} €\n\nComplete your booking here: your details are already filled in, accept the terms and pay.\n${url}\n\n${VOICE_FEE_NOTE.en}\nThe link is valid for 24 hours. Please arrive 30 minutes early.`;
  const sent = await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: caller.digits, device: 'secondo', text }).catch(
    () => ({ ok: false as const }),
  );
  if (sent.ok) await patchVoiceCall(caller.call, { payKey, payEmail: email }).catch(() => {});
  return reply({
    ok: true,
    whatsapp: sent.ok,
    totale: `${euro(total)} €`,
    righe: [...lines.map((l) => `${l.title} × ${l.qty}`), `fee ${Math.round(feeRate * 100)}% = ${euro(feeCents)} €`],
    message: sent.ok
      ? `Link inviato su WhatsApp. Totale ${euro(total)} € (prezzi ${euro(baseCents)} € + fee ${euro(feeCents)} €). Il cliente può pagare restando in linea o con calma: la conferma arriva per email e su WhatsApp.`
      : 'Link creato ma il messaggio WhatsApp non è partito: non dire che è arrivato, usa avvisa_team.',
  });
}
