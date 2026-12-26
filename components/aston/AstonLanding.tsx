import Image from 'next/image';
import Link from 'next/link';
import EventVenueMap from '@/components/EventVenueMap';
import type React from 'react';
import WomenForm from '@/components/ingressi/WomenForm';
import { Countdown, LoopVideo, Regia, StickyBar, ToForm } from './AstonMotion';
import { getIntlLocale } from '@/lib/eventPageLocale';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import { INGRESSI_EVENTS } from '@/lib/ingressi';
import { ASTON_MADISON_BOTTLES, ASTON_MADISON_PRICES, ASTON_MADISON_WA_NUMBER, getAstonMadisonCopy } from '@/lib/astonMadison/content';
import { astonGuidePath, madisonClubPath } from '@/lib/astonMadison/paths';
import { sofia } from './font';
import s from './landing.module.css';

const DIR = '/images/events/aston-madison-2026/landing';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Madison%20Milano%2C%20Via%20Giovanni%20da%20Udine%2028%2C%20Milano';
const GROUPS = ['champagne', 'tequila', 'vodka', 'gin', 'rum_whisky'] as const;
const LINEUP = [
  { name: 'Willy El Coyote', href: 'https://www.instagram.com/djwillyelcoyote/', key: 'lineup_willy', img: 'dj-willy' },
  { name: 'Racca', href: 'https://www.instagram.com/raccadj/', key: 'lineup_racca', img: 'dj-racca' },
  // Di Tonino non c'è una foto nostra: la foto è del Super Privé, e il titolo lo dice. Il suo nome apre la frase.
  { name: 'Super Privé', href: 'https://www.instagram.com/tonino_glory/', key: 'lineup_tonino', img: 'prive' },
] as const;

/** Foto e riga di «cosa succede» che racconta: ogni foto sta accanto alla sua frase. */
const SHOTS = [['pista', 0], ['ballerine', 1], ['photobooth', 2]] as const;

/**
 * Pagina d'arrivo delle inserzioni Aston × Circle (Luigi, 26 dic 2026: «una vera e propria landing page
 * acchiappacontatti»). Offerta e modulo stanno nella prima schermata; stessi filmati delle inserzioni.
 * Slug, ancore #donne e #aston-madison-whatsapp, modulo, QR ed eventi Meta non cambiano.
 */
export default function AstonLanding({ locale, title, privacy, prefix, crumbs }: {
  locale: LocaleCode;
  title: string;
  prefix: string;
  privacy: { href: string; label: string };
  crumbs: { href: string; label: string }[];
}) {
  const { event: c, women: w, venue: v } = getAstonMadisonCopy(locale);
  const map = getEventVenueCopy(locale);
  const list = INGRESSI_EVENTS[0];
  const nf = new Intl.NumberFormat(getIntlLocale(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' } as Intl.NumberFormatOptions);
  const waHref = `https://wa.me/${ASTON_MADISON_WA_NUMBER}?text=${encodeURIComponent('Aston × Circle · Madison Milano · 26/12/2026')}`;
  // Giorno e locale nella prima schermata: chi lascia il numero sa dove e quando.
  const when = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).formatRange(new Date('2026-12-26T12:00:00Z'), new Date('2026-12-27T12:00:00Z'));
  const links = [
    { href: madisonClubPath(locale), label: c.venue_cta },
    { href: astonGuidePath('g-119', locale), label: c.guide_cta_reggaeton },
    { href: astonGuidePath('g-203', locale), label: c.guide_cta_urban },
  ];

  return (
    <main className={`${s.page} ${sofia.variable}`} data-aston-landing data-no-lightbox="true">
      <section id="donne" className={s.hero} data-event-section="aston-madison-donne" aria-labelledby="donne-titolo">
        {/* La testata del sito prende il viola della notte e resta in cima: scorrendo c'è solo la pagina. */}
        <style>{'.nlm-header{background:#2a0f63!important;position:relative!important}'}</style>
        <div className={s.stage}>
          <Image src={`${DIR}/cielo.webp`} alt="" fill priority unoptimized sizes="100vw" className={`${s.media} ${s.sky}`} />
          <Image src={`${DIR}/milano.svg`} alt="" width={400} height={120} unoptimized className={s.milano} />
          <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={s.palm} />
          <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={`${s.palm} ${s.palmB}`} />
          <div className={s.offer}>
            <h2 id="donne-titolo" className={s.display}>
              <span className={s.fit} style={{ '--n': w.hero_a.length } as React.CSSProperties}>{w.hero_a}</span>{' '}
              <span className={`${s.fit} ${s.neon}`} style={{ '--n': w.hero_b.length } as React.CSSProperties}>{w.hero_b}</span>
            </h2>
            <p><b className={s.when}>{when} · <bdi>00:00</bdi><br /><bdi>Madison Milano</bdi></b> {w.hero_sub} <Countdown to={list.freeUntil} /></p>
          </div>
          <Image src={`${DIR}/gruppo.webp`} alt="" width={1500} height={1057} priority quality={80} sizes="(min-width: 900px) 66vw, 130vw" className={s.cast} />
        </div>
        <div className={s.ticket} id="donne-modulo">
          <WomenForm event={list.id} locale={locale} copy={w} closesAt={list.freeUntil} waNumber={ASTON_MADISON_WA_NUMBER} invitePath={`${prefix}/ingressi`} privacy={privacy} />
          <a href={waHref} target="_blank" rel="noopener noreferrer" data-analytics-source="aston_uomini_tavoli" className={s.men}>{c.h2_whatsapp}</a>
        </div>
      </section>

      <section className={s.how} aria-label={w.h2}>
        <ol>{w.steps.map((x) => <li key={x} className={s.display} data-in="left">{x}</li>)}</ol>
        <div className={s.door}><Image src={`${DIR}/ingresso.webp`} alt="" width={1200} height={1350} quality={80} sizes="(min-width: 900px) 46vw, 100vw" /></div>
      </section>

      {/* La scena firma: scorrendo cala la sera, le palme si aprono, Milano si accende e il logo diventa neon. */}
      <section className={s.vice} data-scena aria-hidden="true">
        <div className={s.vicePin}>
          <Image src={`${DIR}/cielo.webp`} alt="" fill unoptimized className={`${s.media} ${s.viceSky}`} />
          <div className={s.dusk} />
          <div className={s.city}>
            <Image src={`${DIR}/milano.svg`} alt="" width={400} height={120} unoptimized />
            <Image src={`${DIR}/milano-luci.svg`} alt="" width={400} height={120} unoptimized className={s.lights} />
          </div>
          <div className={s.water}><Image src={`${DIR}/milano.svg`} alt="" width={400} height={120} unoptimized /><i /></div>
          <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={s.big1} />
          <Image src={`${DIR}/palma.svg`} alt="" width={320} height={430} unoptimized className={s.big2} />
          <div className={s.sign}>
            <Image src={`${DIR}/aston.webp`} alt="" width={900} height={604} unoptimized className={s.glow} />
            <Image src={`${DIR}/aston.webp`} alt="" width={900} height={604} unoptimized />
          </div>
          <Image src={`${DIR}/trio.webp`} alt="" width={1240} height={1147} quality={80} sizes="(min-width: 900px) 60vw, 125vw" className={s.trio} />
        </div>
      </section>
      <div className={s.where}>
        <h1 className={`${s.display} ${s.neon}`} data-in="neon">{title}</h1>
        <p><b><bdi>00:00-05:00</bdi></b> · <a href={MAPS} target="_blank" rel="noopener noreferrer"><bdi>Madison Milano, Via Giovanni da Udine 28</bdi></a></p>
      </div>

      <section className={s.five} data-event-section="aston-madison-gruppi">
        <Image src={`${DIR}/tavolo.webp`} alt="" width={1200} height={1600} quality={80} sizes="(min-width: 900px) 50vw, 100vw" className={s.fivePic} />
        <div className={s.fiveText}>
          <h2 className={s.display} data-in="left">{w.bottle_t}</h2>
          <p className={`${s.display} ${s.neon}`} data-in="left">{w.bottle_p}</p>
          <ToForm label={w.submit} />
        </div>
      </section>

      <section className={s.lineup} data-event-section="aston-madison-lineup">
        <h2>{c.h2_lineup}</h2>
        {LINEUP.map((p, i) => (
          <div key={p.name} className={s.who}>
            <div className={s.shot} data-img={p.img} data-in={i % 2 ? 'left' : 'right'}><Image src={`${DIR}/${p.img}.webp`} alt="" width={760} height={900} quality={80} sizes="(min-width: 900px) 50vw, 100vw" /></div>
            <div className={s.name}>
              <h3 className={s.display} data-in="neon"><a href={p.href} target="_blank" rel="noopener noreferrer" className={s.neon}>{p.name}</a></h3>
              <p>{c[p.key]}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="aston-madison-serata" className={s.night} data-event-section="aston-madison">
        <div className={s.split}>
          <div className={s.clip}>
            <Image src={`${DIR}/ballo.webp`} alt="" fill unoptimized className={s.media} />
            <LoopVideo src={`${DIR}/ballo.mp4`} />
          </div>
          <div className={s.sec}>
            <h2 className={`${s.display} ${s.big} ${s.neon}`} data-in="neon">{c.h2_intro}</h2>
          </div>
        </div>
        {/* Una foto, una frase: le stesse voci di «cosa succede» diventano didascalie. */}
        <div className={s.shots} id="galleria-seo-standard" role="region" aria-label={c.h2_night} tabIndex={0}>
          {SHOTS.map(([img, line]) => (
            <figure key={img} data-in="up">
              <Image src={`${DIR}/${img}.webp`} alt={c.night_bullets[line]} width={1000} height={1200} quality={80} sizes="(max-width: 640px) 80vw, 440px" />
              <figcaption>{c.night_bullets[line]}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.note}>{c.gallery_note}</p>
      </section>

      <section id="sintesi-prezzi" className={`${s.sec} ${s.menu} scroll-mt-20`} data-event-section="aston-madison-whatsapp">
        <div className={s.cols}>
          <div id="aston-madison-prezzi" className="scroll-mt-24">
            <h2 className={`${s.display} ${s.big} ${s.neon}`} data-in="neon">{c.h2_prices}</h2>
            <table className={s.table}>
              <thead><tr><th scope="col">{c.th_formula}</th><th scope="col">{c.th_people}</th><th scope="col">{c.th_price}</th></tr></thead>
              <tbody>
                {ASTON_MADISON_PRICES.map((r) => (
                  <tr key={r.key} data-in="left"><td>{c[r.key]}{r.eur === 0 && <bdi className={s.until}>00:00-01:00</bdi>}</td><td>{r.people}</td><td>{r.eur === 0 ? c.free : nf.format(r.eur)}</td></tr>
                ))}
              </tbody>
            </table>
            <p>{c.prices_note}</p>
            <div className="mt-6"><ToForm label={w.submit} /></div>
          </div>
          <div id="aston-madison-whatsapp" className="mt-14 scroll-mt-24 lg:mt-0">
            <h2 className={`${s.display} ${s.big} ${s.neon}`} data-in="neon">{c.h2_whatsapp}</h2>
            <p>{c.wa_p}</p>
            <a href={waHref} target="_blank" rel="noopener noreferrer" data-analytics-source="aston_madison_whatsapp" className={`${s.wa} mt-5`}><span>{c.wa_cta} · <bdi className="whitespace-nowrap">+39 351 912 7047</bdi></span></a>
          </div>
        </div>
        <div id="aston-madison-faq" className="mt-20 scroll-mt-24" data-event-section="aston-madison-faq">
          <h2 className={`${s.display} ${s.big} ${s.neon} mb-6`} data-in="neon">{c.h2_info}</h2>
          <ul className={`${s.list} mb-8`}>{c.info_bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {c.faq.map(([q, a]) => <details key={q} className={s.fold}><summary>{q}</summary><p>{a}</p></details>)}
          <details className={s.fold}>
            <summary>{c.wa_cta}</summary>
            <ol className={s.steps}>{c.wa_steps.map((x) => <li key={x}>{x}</li>)}</ol>
            <p>{c.wa_warning}</p>
          </details>
          <details className={s.fold}>
            <summary>{c.h2_bottles}</summary>
            <p>{c.bottles_p}</p>
            <div className={s.bottles}>
              {GROUPS.map((g) => (
                <div key={g}>
                  <h3>{c.bottles_groups[g]}</h3>
                  <ul>{ASTON_MADISON_BOTTLES.filter((b) => b.group === g).map((b) => <li key={b.name}><span>{b.name}</span><b>{nf.format(b.eur)}</b></li>)}</ul>
                </div>
              ))}
            </div>
          </details>
          <details className={s.fold}>
            <summary>{c.h2_venue}</summary>
            <p>{c.intro_p1}</p>
            <p>{c.intro_p2}</p>
            <p>{c.lineup_note}</p>
            <p>{c.venue_p}</p>
            <div className={s.links}>{links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</div>
          </details>
        </div>
      </section>

      <section id="aston-madison-come-arrivare" className={`${s.dawn} scroll-mt-20`} data-event-section="aston-madison-map">
        <Image src={`${DIR}/milano.svg`} alt="" width={400} height={120} unoptimized className={s.milano} />
        <div className={s.card} data-in="up">
          <div className={s.cols}>
            <div>
              <h2 className={`${s.display} ${s.big}`}>{v.h3_arrive}</h2>
              <ul className={s.list}>{v.arrive_bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <div className="mt-8 lg:mt-0">
              <EventVenueMap
                id="aston-madison-map"
                mapUrl={`https://maps.google.com/maps?q=45.49768,9.13769&hl=${encodeURIComponent(locale)}&z=16&output=embed`}
                labels={{ loadMap: map.loadMap, mapTitle: map.mapTitle.replace('{venue}', 'Madison Milano'), privacyLoadNotice: map.privacyLoadNotice }}
              />
            </div>
          </div>
        </div>
        <div className={s.last}>
          <p className={s.display} data-in="zoom">{w.hero_a} <span>{w.hero_b}</span></p>
          <ToForm label={w.submit} />
        </div>
      </section>

      <nav aria-label="Breadcrumb" className={s.crumbs}>
        {crumbs.map((b) => <Link key={b.href} href={b.href}>{b.label}</Link>)}
      </nav>

      <Regia />
      <StickyBar label={w.submit} wa={w.wa} waHref={waHref} closesAt={list.freeUntil} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </main>
  );
}
