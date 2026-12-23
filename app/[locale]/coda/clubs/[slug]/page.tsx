import { connection } from 'next/server';
import ClubPage, { generateMetadata as originalMetadata } from '@/app/[locale]/clubs/[slug]/page';

// Gemella dinamica di /[locale]/clubs/[slug]: stessa pagina, nessuna scrittura ISR.
// Ci arriva solo il middleware (lib/tailCache.ts); la copia sta nella cache CDN.

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata(props: Props) {
  await connection();
  return originalMetadata(props);
}

export default async function TailClubPage(props: Props) {
  await connection();
  return ClubPage(props);
}
