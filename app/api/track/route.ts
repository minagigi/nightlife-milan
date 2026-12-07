import { NextRequest, NextResponse } from 'next/server';
import { recordEvent } from '@/lib/analyticsStore';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';

// Ogni conversione è una scrittura sul Blob: una connessione non ne può
// registrare più di 20 ogni 10 minuti, e un'istanza non più di 600.
const perIpLimiter = createMemoryRateLimiter({ windowMs: 10 * 60 * 1000, maxPerKey: 20 });
const instanceLimiter = createMemoryRateLimiter({ windowMs: 10 * 60 * 1000, maxPerKey: 600, maxKeys: 1 });

export const runtime = 'nodejs';

/**
 * Ingest first-party per la dashboard /analytics — riceve i beacon di
 * lib/analytics.ts (sendBeacon manda text/plain, quindi req.text() + parse,
 * niente req.json()). Un blob append-only per evento; la compattazione la fa
 * il cron /api/analytics/aggregate.
 */

const ALLOWED_NAMES = new Set([
  'pageview',
  'whatsapp_click',
  'booking_form_submit',
  'xceed_click',
]);

const BOT_RE = /bot|crawl|spider|slurp|lighthouse|headless|pingdom|monitor|preview|facebookexternalhit/i;

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (BOT_RE.test(ua)) return new NextResponse(null, { status: 204 });

    const body = JSON.parse(await request.text()) as {
      name?: string;
      params?: Record<string, string | number>;
      path?: string;
    };
    if (body?.name === 'eventbrite_click') {
      return NextResponse.json(
        { ok: false, disconnected: true, code: 'EVENTBRITE_DISCONNECTED' },
        { status: 400 },
      );
    }
    if (!body?.name || !ALLOWED_NAMES.has(body.name)) {
      return new NextResponse(null, { status: 204 });
    }

    // Quota Blob (Hobby) esaurita 10 lug 2026: i pageview NON si scrivono più su
    // Blob — sono già in GA4 (doppia scrittura di lib/analytics.ts) ed erano ~95%
    // del volume (1 put per visita × 35 lingue). Su Blob restano SOLO le conversioni
    // (whatsapp/booking/xceed), poche e preziose per la dashboard.
    if (body.name === 'pageview') {
      return new NextResponse(null, { status: 204 });
    }

    // Solo campi noti, troncati — mai PII (nome/email non vengono mandati dal client)
    const p = body.params || {};
    const params: Record<string, string | undefined> = {
      page_path: typeof p.page_path === 'string' ? p.page_path.slice(0, 200) : undefined,
      source: typeof p.source === 'string' ? p.source.slice(0, 60) : undefined,
      referrer: typeof p.referrer === 'string' ? p.referrer.slice(0, 100) : undefined,
      venue: typeof p.venue === 'string' ? p.venue.slice(0, 80) : undefined,
      event_slug: typeof p.event_slug === 'string' ? p.event_slug.slice(0, 120) : undefined,
    };

    if (!perIpLimiter.take(clientIpFromRequest(request)) || !instanceLimiter.take('all')) {
      return new NextResponse(null, { status: 204 });
    }

    await recordEvent({ name: body.name, params, path: body.path?.slice(0, 200) });
  } catch {
    // ingest best-effort: mai propagare errori al client
  }
  return new NextResponse(null, { status: 204 });
}
