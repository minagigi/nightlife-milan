import { llmsT } from '@/lib/llms/llmsI18n';
import { isSoldOutClub } from '@/lib/soldOutVenues';
import type { Metadata } from 'next';
import EditorialPageSections from '@/components/EditorialPageSections';
import PageContextualToc from '@/components/PageContextualToc';
import { getTocLabel35 } from '@/lib/i18n/contextualSilo35';
import OctoberCalendarClient, { type OctoberCalendarCard } from '@/components/OctoberCalendarClient';
import { getLocaleDef, indexedLocaleCodes, localePrefix, canonicalPageUrl, hreflangAlternates, type LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';
import { readOctoberEventCopy, readOctoberHubCopy } from '@/lib/octoberEditorial';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import { formatOctoberEventDate } from '@/lib/octoberEventSeo';
import { getDateSensitiveInventory } from '@/lib/dateSensitiveInventory';
import { getVenuePriorityRank } from '@/lib/dateSensitiveView';
import { computeEventEffectiveEndMs, isFutureOrLiveEvent } from '@/lib/futureEventCutoff';
import { jsonLdString } from '@/lib/seo';
import { getScarcityAndChatCopy } from '@/lib/i18n/scarcityAndChatCopy';

export const revalidate = 1800;

type Props={params:Promise<{locale:string}>};
const BASE='https://nightlifemilan.com';
export function generateStaticParams(){return indexedLocaleCodes.map(locale=>({locale}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {locale}=await params,code=locale as LocaleCode,copy=await readOctoberHubCopy(code);
  const canonical=canonicalPageUrl(BASE, code, '/events/october-2026');
  const heroImg = `${BASE}/images/events/cards-4x5/october-2026/249146-bbdee1490af9.webp`;
  return {title:{absolute:copy.metaTitle},description:copy.metaDescription,alternates:{canonical,languages:hreflangAlternates(BASE, '/events/october-2026')},robots:{index:true,follow:true},openGraph:{type:'website',title:copy.metaTitle,description:copy.metaDescription,url:canonical,locale:getLocaleDef(code)?.ogLocale,siteName:'Nightlife Milan',images:[{url:heroImg,width:1080,height:1350,alt:copy.labels.heading}]},twitter:{card:'summary_large_image',title:copy.metaTitle,description:copy.metaDescription,images:[heroImg],site:'@nightlifemilan'}};
}
export default async function October2026EventsPage({params}:Props){
  const {locale}=await params,code=locale as LocaleCode,copy=await readOctoberHubCopy(code),prefix=localePrefix(code),eventsDir=getLocalizedDir35('events', code);
  const nowMs = Date.now();
  const scarcity = getScarcityAndChatCopy(code);
  const baseCards:OctoberCalendarCard[]=await Promise.all(OCTOBER_EVENTS.filter((event) => isFutureOrLiveEvent({ startISO: event.startISO, endISO: event.endISO }, nowMs)).map(async event=>{
    const text=await readOctoberEventCopy(event,code);
    const endMs = computeEventEffectiveEndMs({ startISO: event.startISO, endISO: event.endISO });
    return {id:event.id,href:`${prefix}/${eventsDir}/${text.slug}`,title:text.title,summary:text.summary,dateKey:event.startISO.slice(0,10),dateLabel:formatOctoberEventDate(code,event.startISO),venueId:event.venue.id,venueName:event.venue.name,image:{...event.image,alt:text.imageAlt},statusBadge:isSoldOutClub(event.venue.id)?llmsT(code,'sold_out'):scarcity.almostSoldOutBadge,openEventCtaLabel:scarcity.openEventCardCta,booking:!isSoldOutClub(event.venue.id)&&event.affiliateStatus==='verified'&&event.affiliateUrl?{href:event.affiliateUrl,label:text.labels.offers,affiliate:true}:undefined,endMs};
  }));
  const supplementalInv = (await getDateSensitiveInventory(code)).filter(
    (item) => item.id.startsWith('priority-') && isFutureOrLiveEvent({ startISO: item.dateISO, endISO: item.endDateISO }, nowMs),
  );
  const supplementalCards: OctoberCalendarCard[] = supplementalInv.map((item) => ({
    id: item.id,
    href: `${prefix}/${eventsDir}/${getLocalizedEventSlug35(item.slug, code)}`,
    title: item.title,
    summary: `${item.title} · ${item.venueName} (${item.labels.longDate})`,
    dateKey: item.dateISO.slice(0, 10),
    dateLabel: formatOctoberEventDate(code, item.dateISO),
    venueId: item.venueId || item.venueName,
    venueName: item.venueName,
    image: { src: item.image, width: 1080, height: 1350, alt: item.title },
    statusBadge: item.soldOutLabel ?? scarcity.almostSoldOutBadge,
    openEventCtaLabel: scarcity.openEventCardCta,
    booking: item.affiliateUrl ? { href: item.affiliateUrl, label: 'Xceed', affiliate: true } : undefined,
    endMs: computeEventEffectiveEndMs({ startISO: item.dateISO, endISO: item.endDateISO }),
  }));
  const cards: OctoberCalendarCard[] = [...baseCards, ...supplementalCards].sort(
    (a, b) =>
      Number(isSoldOutClub(a.venueId)) - Number(isSoldOutClub(b.venueId)) ||
      a.dateKey.localeCompare(b.dateKey) ||
      getVenuePriorityRank(a.venueId || a.venueName) - getVenuePriorityRank(b.venueId || b.venueName) ||
      a.id.localeCompare(b.id),
  );
  const graph={'@context':'https://schema.org','@type':'ItemList',name:copy.labels.heading,numberOfItems:cards.length,itemListElement:cards.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.title,url:BASE+c.href}))};
  return <main className="min-h-screen bg-[#050505] pb-24 text-white" data-october-hub><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdString(graph)}}/><header id="panoramica-ottobre" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 scroll-mt-24"><p className="text-base font-semibold text-champagne">Nightlife Milan</p><h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-5xl">{copy.labels.heading}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">{copy.labels.introduction}</p><p className="mt-4 max-w-3xl text-base leading-7 text-white/70">{copy.labels.sourceNotice}</p></header><PageContextualToc locale={code} variant="compact" items={[{ id: 'panoramica-ottobre', label: getTocLabel35(code, 'overview') }, { id: 'calendario-ottobre', label: getTocLabel35(code, 'calendar') }, { id: 'categorie-eventi', label: getTocLabel35(code, 'categories') }, { id: 'silo-correlati', label: getTocLabel35(code, 'related') }]} /><div id="calendario-ottobre" className="scroll-mt-24"><OctoberCalendarClient cards={cards} labels={copy.labels}/></div><EditorialPageSections locale={code} path={`${localePrefix(code)}/events/october-2026`} /></main>;
}
