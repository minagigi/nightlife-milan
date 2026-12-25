import { NextRequest, NextResponse, after } from 'next/server';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { cleanFbCookie, sendMetaEvents } from '@/lib/metaCapi';
import { META_COOKIE_MAX_AGE, META_MIRRORED_EVENTS, isMetaListPath, isMetaSensitivePath, metaListPurchaseData, type MetaCustomData } from '@/lib/metaShared';

export const runtime = 'nodejs';

/** Copia lato server degli eventi del pixel (API Conversions). Stesso event_id del browser. */
const perIpLimiter = createMemoryRateLimiter({ windowMs: 10 * 60 * 1000, maxPerKey: 60 });
const instanceLimiter = createMemoryRateLimiter({ windowMs: 10 * 60 * 1000, maxPerKey: 1500, maxKeys: 1 });
const ORIGINS = new Set(['https://nightlifemilan.com', 'https://www.nightlifemilan.com']);
const BOT_RE = /bot|crawl|spider|slurp|lighthouse|headless|pingdom|monitor|preview|facebookexternalhit|curl|python/i;
const NAMES: ReadonlySet<string> = new Set(META_MIRRORED_EVENTS);
const done = () => new NextResponse(null, { status: 204 });

const num = (v: unknown, max: number): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max ? v : undefined;
const str = (v: unknown, max: number): string | undefined =>
  typeof v === 'string' && v ? v.slice(0, max) : undefined;

function cleanData(raw: unknown): MetaCustomData {
  const d = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const contents = (Array.isArray(d.contents) ? d.contents : []).slice(0, 30).flatMap((c) => {
    const id = str((c as Record<string, unknown>)?.id, 100);
    if (!id) return [];
    return [{
      id,
      quantity: num((c as Record<string, unknown>).quantity, 500) ?? 1,
      item_price: num((c as Record<string, unknown>).item_price, 100_000) ?? 0,
    }];
  });
  const value = num(d.value, 50_000);
  return {
    ...(value !== undefined ? { value, currency: 'EUR' } : {}),
    ...(num(d.num_items, 5000) !== undefined ? { num_items: num(d.num_items, 5000) } : {}),
    ...(contents.length
      ? { content_type: 'product' as const, contents, content_ids: contents.map((c) => c.id) }
      : {}),
    ...(str(d.content_name, 150) ? { content_name: str(d.content_name, 150) } : {}),
    ...(str(d.content_category, 80) ? { content_category: str(d.content_category, 80) } : {}),
  };
}

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (!ua || BOT_RE.test(ua) || !ORIGINS.has(request.headers.get('origin') || '')) return done();
    if (request.headers.get('sec-gpc') === '1') return done();
    const ip = clientIpFromRequest(request);
    if (!perIpLimiter.take(ip) || !instanceLimiter.take('all')) return done();
    const text = await request.text();
    if (text.length > 10_000) return done();
    const body = JSON.parse(text) as { name?: string; eventId?: string; path?: string; data?: unknown };
    const path = str(body.path, 300) || '/';
    if (!body.name || !NAMES.has(body.name) || !/^[\w-]{10,64}$/.test(body.eventId || '')) return done();
    if (!path.startsWith('/') || /[?#]/.test(path) || isMetaSensitivePath(path)) return done();

    // Dal browser un Purchase vale solo come iscrizione in lista, sempre a 0 €: le vendite le manda onOrderPaid.
    const isPurchase = body.name === 'Purchase';
    if (isPurchase && !isMetaListPath(path)) return done();

    const fbp = cleanFbCookie(request.cookies.get('_fbp')?.value);
    const fbc = cleanFbCookie(request.cookies.get('_fbc')?.value);
    const event = {
      event_name: body.name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: body.eventId as string,
      action_source: 'website' as const,
      event_source_url: `https://nightlifemilan.com${path}`,
      user_data: {
        client_user_agent: ua,
        ...(ip ? { client_ip_address: ip } : {}),
        ...(fbp ? { fbp } : {}),
        ...(fbc ? { fbc } : {}),
      },
      custom_data: isPurchase ? metaListPurchaseData() : cleanData(body.data),
    };
    after(() => sendMetaEvents([event]));
    // Safari accorcia i cookie scritti da JavaScript dopo un clic pubblicitario: li riscrive il server.
    const res = done();
    for (const [name, value] of [['_fbp', fbp], ['_fbc', fbc]] as const) {
      if (value) {
        res.cookies.set(name, value, {
          domain: '.nightlifemilan.com',
          path: '/',
          maxAge: META_COOKIE_MAX_AGE,
          sameSite: 'lax',
          secure: true,
        });
      }
    }
    return res;
  } catch {
    // tracciamento best-effort: mai propagare errori al client
  }
  return done();
}
