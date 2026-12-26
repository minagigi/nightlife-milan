import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { sofia } from '@/components/aston/font';
import s from '@/components/aston/landing.module.css';
import FriendPass from '@/components/ingressi/FriendPass';
import { ASTON_MADISON_IMAGES, getAstonMadisonCopy } from '@/lib/astonMadison/content';
import { astonMadisonEventPath } from '@/lib/astonMadison/paths';
import { guestPass } from '@/lib/ingressiDonne';
import type { LocaleCode } from '@/lib/i18n/localeRegistry';

export const dynamic = 'force-dynamic';
const DIR = '/images/events/aston-madison-2026/landing';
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
  const when = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).formatRange(new Date('2026-12-26T12:00:00Z'), new Date('2026-12-27T12:00:00Z'));
  return (
    <main className={`${s.page} ${s.friend} ${sofia.variable} flex-1 text-start`}>
      <div className={s.stage}>
        <Image src={`${DIR}/cielo.webp`} alt="" fill priority unoptimized sizes="100vw" className={`${s.media} ${s.sky}`} />
        <Image src={`${DIR}/milano.svg`} alt="" width={400} height={120} unoptimized className={s.milano} />
        <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={s.palm} />
        <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={`${s.palm} ${s.palmB}`} />
        <div className={s.offer}>
          <h1 className={`${s.display} break-words`}>{pass ? c.f_title.replace('{name}', pass.from) : c.f_invalid}</h1>
          <p><b className={s.when}>{when} · <bdi>Madison Milano</bdi></b></p>
        </div>
        <Image src={`${DIR}/gruppo.webp`} alt="" width={1500} height={1057} priority quality={80} sizes="(max-width: 512px) 130vw, 620px" className={s.cast} />
      </div>
      <div className={s.ticket}>
        <div className={s.inner}>
          {pass && <FriendPass code={pass.code} name={pass.name} offer={c.lead.split(/(?<=[.。])\s*(?=[^\d\s])/)[0]} copy={c} />}
          {pass?.bottle && <p className={`${s.gift} mt-6`}>{c.bottle_ok}</p>}
          <Link href={astonMadisonEventPath(locale as LocaleCode)} className={s.men}>{event.title}</Link>
        </div>
      </div>
    </main>
  );
}
