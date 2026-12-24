import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FriendPass from '@/components/ingressi/FriendPass';
import { ASTON_MADISON_IMAGES, getAstonMadisonCopy } from '@/lib/astonMadison/content';
import { astonMadisonEventPath } from '@/lib/astonMadison/paths';
import { guestPass } from '@/lib/ingressiDonne';
import type { LocaleCode } from '@/lib/i18n/localeRegistry';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ locale: string; code: string }> };

/** Anteprima nella chat: la serata, mai nomi. Fuori dai motori, e il codice non esce verso altri siti. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { event, women } = getAstonMadisonCopy((await params).locale);
  return {
    title: { absolute: event.title },
    description: women.lead,
    robots: { index: false, follow: false, nocache: true },
    referrer: 'origin',
    openGraph: { title: event.title, description: women.f_lead, images: [ASTON_MADISON_IMAGES.poster] },
  };
}

/** Link che chi si è registrata manda a ogni amica. */
export default async function FriendPage({ params }: Props) {
  const { locale, code } = await params;
  const { event, women: c } = getAstonMadisonCopy(locale);
  const pass = await guestPass(code);
  const link = 'font-semibold underline underline-offset-4';
  return (
    <main className="flex-1 bg-[#F6F1E7] text-start text-[#050505]">
      <div className="mx-auto w-full max-w-lg px-5 pb-12">
        <Image src={ASTON_MADISON_IMAGES.gallery[3]} alt="" width={1600} height={900} quality={92} priority sizes="(max-width: 512px) 100vw, 512px" className="-mx-5 aspect-[16/9] w-[calc(100%+2.5rem)] max-w-none object-cover" />
        <p className="mt-6 text-base font-semibold"><bdi>Aston × Circle · Madison Milano · 26/12</bdi></p>
        {pass ? (
          <>
            <h1 className="mt-1 break-words font-display text-3xl font-bold leading-tight">{c.f_title.replace('{name}', pass.from)}</h1>
            <FriendPass code={pass.code} name={pass.name} offer={c.lead.split(/(?<=[.。])\s*(?=[^\d\s])/)[0]} copy={c} />
            {pass.bottle && <p className="mt-6 text-base font-semibold leading-relaxed">{c.bottle_ok}</p>}
          </>
        ) : (
          <h1 className="mt-1 font-display text-2xl font-bold leading-tight">{c.f_invalid}</h1>
        )}
        <p className="mt-8 text-base leading-relaxed"><Link href={astonMadisonEventPath(locale as LocaleCode)} className={link}>{event.title}</Link></p>
      </div>
    </main>
  );
}
