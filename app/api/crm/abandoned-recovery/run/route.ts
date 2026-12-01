import { runAbandonedRecoveryCycle } from '@/lib/crmAbandonedRecovery';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function verifyBearerCronSecret(request: Request): boolean {
  const secret = (process.env.CRON_SECRET || '').trim();
  if (!secret) return false;
  const auth = (request.headers.get('authorization') || '').trim();
  return auth === `Bearer ${secret}`;
}

async function handleRun(request: Request, mutating: boolean) {
  const isVercelCron = verifyBearerCronSecret(request);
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
