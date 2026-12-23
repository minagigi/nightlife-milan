import { connection } from 'next/server';
import EventPage, { generateMetadata as originalMetadata } from '@/app/[locale]/events/[slug]/page';

// Gemella dinamica di /[locale]/events/[slug]: stessa pagina, nessuna scrittura ISR.
// Ci arriva solo il middleware (lib/tailCache.ts); la copia sta nella cache CDN.
export const maxDuration = 300;

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata(props: Props) {
  await connection();
  return originalMetadata(props);
}

export default async function TailEventPage(props: Props) {
  await connection();
  return EventPage(props);
}
