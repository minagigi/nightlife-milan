import { runAbandonedRecoveryCycle } from '@/lib/crmAbandonedRecovery';
import { NextResponse } from 'next/server';
import { hasCrmCookieSession, privateJson, requireCrmApiAccess, verifyCrmMachineBearer } from '@/lib/crmApiAuth';
import { resolveRequestOrigin } from '@/lib/crmAuthVault';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// Un giro salva lo stato dopo ogni cliente e può mandare fino a 25 email: serve più del tempo predefinito.
export const maxDuration = 300;

function verifyBearerCronSecret(request: Request): boolean {
  const secret = (process.env.CRON_SECRET || '').trim();
  if (!secret) return false;
  const auth = (request.headers.get('authorization') || '').trim();
  return auth === `Bearer ${secret}`;
}

async function handleRun(request: Request, mutating: boolean) {
  const isVercelCron = verifyBearerCronSecret(request);
  // Una GET aperta dal browser con la sola sessione non esegue nulla: riporta al Recupero carrelli del CRM.
  // Cron Vercel e bot (Bearer) restano come prima; dal CRM il giro parte con il pulsante (POST).
  if (!mutating && !isVercelCron && !verifyCrmMachineBearer(request) && (await hasCrmCookieSession())) {
    return NextResponse.redirect(new URL('/it/crm?vista=abandoned', resolveRequestOrigin(request)), 303);
  }
  if (!isVercelCron) {
    const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating });
    if (denied) return denied;
  }

  const url = new URL(request.url);
  const dryRun = url.searchParams.get('dryRun') === '1' || url.searchParams.get('dryRun') === 'true';
  const maxSend = Number(url.searchParams.get('max') || '8');
  const trigger = isVercelCron ? 'vercel_cron' : (url.searchParams.get('trigger') || 'api').slice(0, 40);

  const result = await runAbandonedRecoveryCycle({
    dryRun,
    trigger,
    maxSendPerRun: Number.isFinite(maxSend) ? maxSend : 8,
  });

  return privateJson(result, 200);
}

export async function GET(request: Request) {
  return handleRun(request, false);
}

export async function POST(request: Request) {
  return handleRun(request, true);
}
