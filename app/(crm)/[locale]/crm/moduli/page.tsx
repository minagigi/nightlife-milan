import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

/** Dal 24 dic 2026 i lead stanno nella stessa pagina di tavoli e QR; i filtri del vecchio indirizzo restano. */
export default async function LeadModuliPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const sp = new URLSearchParams({ v: 'lead' });
  for (const k of ['e', 'a', 'q']) if (typeof query[k] === 'string') sp.set(k, query[k] as string);
  redirect(`${locale === 'en' ? '/crm' : `/${locale}/crm`}/ingressi?${sp.toString()}`);
}
