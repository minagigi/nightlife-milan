import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import DoorScanner from '@/components/ingressi/DoorScanner';
import { hasCrmCookieSession } from '@/lib/crmApiAuth';
import { DOOR_COOKIE, INGRESSI_EVENTS, isDoorToken, readCode } from '@/lib/ingressi';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Controllo ingressi | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

export default async function DoorPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const allowed = isDoorToken((await cookies()).get(DOOR_COOKIE)?.value) || (await hasCrmCookieSession());
  return (
    <DoorScanner
      allowed={allowed}
      initialCode={readCode(params.c)}
      events={INGRESSI_EVENTS.map(({ id, name }) => ({ id, name }))}
    />
  );
}
