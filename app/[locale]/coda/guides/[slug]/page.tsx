import { connection } from 'next/server';
import GuidePage, { generateMetadata as originalMetadata } from '@/app/[locale]/guides/[slug]/page';

// Gemella dinamica di /[locale]/guides/[slug]: stessa pagina, nessuna scrittura ISR.
// Ci arriva solo il middleware (lib/tailCache.ts); la copia sta nella cache CDN.

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata(props: Props) {
  await connection();
  return originalMetadata(props);
}

export default async function TailGuidePage(props: Props) {
  await connection();
  return GuidePage(props);
}
