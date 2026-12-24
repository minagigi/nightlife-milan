'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import PassCard from '@/components/ingressi/PassCard';
import type { AstonWomenCopy } from '@/lib/astonMadison/content';
import type { WomenPasses } from '@/lib/ingressiDonne';
import { trackEvent } from '@/lib/analytics';

type Problem = 'NOME' | 'TELEFONO' | 'GIA_IN_LISTA' | 'PIENO' | 'RIPROVA';
const API = '/api/ingressi/donne';
/** Segno che da questo telefono ci si è registrate: il cookie vero lo legge solo il server. */
const MARK = 'nlm_donne';

const post = async (body: unknown) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  return (await res.json()) as { ok: boolean; error?: string; isNew?: boolean; passes?: WomenPasses | null };
};

const field = 'mt-1.5 block min-h-[52px] w-full rounded-none border border-[#050505]/55 bg-white px-4 text-lg text-[#050505] focus:border-[#050505] focus:outline-2 focus:outline-offset-2 focus:outline-[#050505] aria-[invalid=true]:border-[#B91C1C]';

export default function WomenForm({ event, locale, copy: c, closesAt, waNumber, invitePath, privacy }: {
  event: string;
  locale: string;
  copy: AstonWomenCopy;
  closesAt: string;
  waNumber: string;
  /** Pagina dell'amica nella stessa lingua, senza codice. */
  invitePath: string;
  privacy: { href: string; label: string };
}) {
  const [status, setStatus] = useState<{ open: boolean; bottles: boolean } | null>(null);
  const [passes, setPasses] = useState<WomenPasses | null>(null);
  const [lostBottle, setLostBottle] = useState(false);
  const [people, setPeople] = useState(2);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setReady(true);
    if (Date.now() >= Date.parse(closesAt)) setOver(true);
    fetch(`${API}?e=${event}`).then((r) => r.json()).then((s) => { if (s.ok) setStatus({ open: s.open, bottles: s.bottles }); }).catch(() => {});
    const mine = () => {
      let known = false;
      try { known = localStorage.getItem(MARK) === event; } catch { /* memoria del browser spenta */ }
      if (known && document.visibilityState === 'visible') post({ action: 'mie', event }).then((r) => { if (r.passes) setPasses(r.passes); }).catch(() => {});
    };
    mine();
    // Tornando dalla chat si vedono i nomi che le amiche hanno scritto nel frattempo.
    document.addEventListener('visibilitychange', mine);
    return () => document.removeEventListener('visibilitychange', mine);
  }, [event, closesAt]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const promised = people >= 5 && Boolean(status?.bottles);
    setBusy(true);
    setProblem(null);
    try {
      const r = await post({ action: 'registra', event, lang: locale, name: data.get('name'), phone: data.get('phone'), website: data.get('website'), people });
      if (r.ok && r.passes) {
        try { localStorage.setItem(MARK, event); } catch { /* memoria del browser spenta */ }
        // Solo la prima volta: chi riapre i suoi QR non è un contatto nuovo.
        if (r.isNew) trackEvent('booking_form_submit', { venue: 'Madison Milano', event_slug: 'aston-circle-donne', guests: people });
        setLostBottle(promised && !r.passes.bottle);
        setPasses(r.passes);
        requestAnimationFrame(() => { box.current?.scrollIntoView({ block: 'start' }); box.current?.focus({ preventScroll: true }); });
        return;
      }
      const known: Problem[] = ['NOME', 'TELEFONO', 'GIA_IN_LISTA', 'PIENO'];
      const code = known.find((k) => k === r.error) || 'RIPROVA';
      setProblem(code);
      if (code === 'NOME' || code === 'TELEFONO') form.current?.querySelector<HTMLInputElement>(code === 'NOME' ? '[name=name]' : '[name=phone]')?.focus();
    } catch {
      setProblem('RIPROVA');
    } finally {
      setBusy(false);
    }
  };

  const share = async (code: string) => {
    const url = `${window.location.origin}${invitePath}/${code}`;
    try {
      if (navigator.share) {
        await navigator.share({ text: c.share_text, url });
        return;
      }
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(`${c.share_text} ${url}`);
      setSent(code);
    } catch {
      window.prompt(c.share, url);
    }
  };

  if (over && !passes) return null;
  const wa = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  const full = problem === 'PIENO' || (status && !status.open);
  const waButton = (text: string) => (
    <a href={wa(text)} target="_blank" rel="noopener noreferrer" data-analytics-source="aston_donne" className="mt-3 inline-flex min-h-[48px] items-center justify-center bg-[#25D366] px-5 text-base font-bold text-[#050505]">
      {c.wa}
    </a>
  );
  const alert = (text: string, id: string) => <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-[#B91C1C]">{text}</p>;

  return (
    <section id="donne" className="scroll-mt-24 bg-[#F6F1E7] p-5 text-start text-[#050505] sm:p-8 lg:p-10" data-event-section="aston-madison-donne" aria-labelledby="donne-titolo">
      {passes ? (
        <div ref={box} tabIndex={-1} className="scroll-mt-24 outline-none">
          <h2 id="donne-titolo" className="font-display text-3xl font-bold leading-tight sm:text-4xl">{c.done.replace('{name}', passes.name.split(' ')[0])}</h2>
          {(passes.bottle || lostBottle) && <p className="mt-3 max-w-[60ch] text-base font-semibold leading-relaxed">{passes.bottle ? c.bottle_ok : c.bottle_gone}</p>}
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
            <PassCard code={passes.code} name={passes.name} note={c.qr_note} />
            {passes.friends.length > 0 && (
              <div>
                <h3 className="font-display text-2xl font-bold">{c.friends_h}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#24201B]">{c.friends_p}</p>
                <ul className="mt-4 border-t border-[#050505]/25">
                  {passes.friends.map((f, i) => (
                    <li key={f.code} className="flex items-center justify-between gap-4 border-b border-[#050505]/25 py-3">
                      <span className="min-w-0 break-words">
                        <b className="block">{f.name || c.friend_n.replace('{n}', String(i + 1))}</b>
                        {!f.name && <span className="block text-sm text-[#4A453E]">{c.missing}</span>}
                      </span>
                      <button type="button" onClick={() => share(f.code)} className={`min-h-[48px] shrink-0 border border-[#050505] px-4 text-base font-bold ${f.name ? '' : 'bg-[#050505] text-[#F6F1E7]'}`}>
                        {sent === f.code ? c.copied : c.share}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="sr-only" role="status">{sent ? c.copied : ''}</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="donne-titolo" className="font-display text-3xl font-bold leading-tight sm:text-4xl">{c.h2}</h2>
            {!full && <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#24201B] sm:text-lg">{c.lead}</p>}
            {/* Lo spazio c'è da subito, la promessa si legge solo se il server conferma che ci sono ancora tavoli. */}
            {status?.bottles !== false && !full && (
              <p className={`mt-4 border-t border-[#050505]/25 pt-4 text-base leading-relaxed ${status?.bottles ? '' : 'invisible'}`}>
                <b className="block text-lg">{c.bottle_t}</b>{c.bottle_p}
              </p>
            )}
          </div>
          {full ? (
            <div role="status">
              <p className="text-base font-semibold leading-relaxed">{c.full}</p>
              {waButton('Aston × Circle · Madison Milano · 26/12/2026')}
            </div>
          ) : (
            <form ref={form} method="post" onSubmit={submit} noValidate className="space-y-5">
              <div>
                <label htmlFor="donne-nome" className="text-base font-semibold">{c.name}</label>
                <input id="donne-nome" name="name" autoComplete="name" autoCapitalize="words" maxLength={60} required aria-invalid={problem === 'NOME'} aria-describedby={problem === 'NOME' ? 'donne-err' : undefined} className={field} />
                {problem === 'NOME' && alert(c.err_name, 'donne-err')}
              </div>
              <div>
                <label htmlFor="donne-tel" className="text-base font-semibold">{c.phone}</label>
                <input id="donne-tel" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue="+39 " maxLength={30} required aria-invalid={problem === 'TELEFONO'} aria-describedby={problem === 'TELEFONO' ? 'donne-err donne-pref' : 'donne-pref'} className={`${field} rtl:text-right`} />
                {problem === 'TELEFONO' && alert(c.err_phone, 'donne-err')}
                <p id="donne-pref" className="mt-1.5 text-sm text-[#4A453E]">{c.phone_hint}</p>
              </div>
              <div>
                <label htmlFor="donne-quante" className="text-base font-semibold">{c.people}</label>
                <select id="donne-quante" name="people" value={people} onChange={(e) => setPeople(Number(e.target.value))} className={field}>
                  {Array.from({ length: 20 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                </select>
              </div>
              <div className="hidden" aria-hidden="true">
                <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              {/* Prima che la pagina sia pronta il tasto non parte: nome e numero non devono finire nell'indirizzo. */}
              <button disabled={busy || !ready} aria-busy={busy} className="min-h-[60px] w-full bg-[#050505] px-6 text-lg font-bold text-[#F6F1E7] transition-colors hover:bg-[#2A2622] aria-busy:opacity-60">
                {busy ? c.sending : c.submit}
              </button>
              {(problem === 'RIPROVA' || problem === 'GIA_IN_LISTA') && (
                <div role="alert" className="border-s-4 border-[#050505] bg-white p-4">
                  <p className="text-base leading-relaxed">{problem === 'RIPROVA' ? c.err_retry : c.already}</p>
                  {waButton(problem === 'RIPROVA' ? 'Aston × Circle · Madison Milano · 26/12/2026' : c.wa_text)}
                </div>
              )}
              <p className="text-sm leading-relaxed text-[#4A453E]">
                {c.legal} <a href={privacy.href} target="_blank" rel="noopener" className="font-semibold text-[#050505] underline underline-offset-4">{privacy.label}</a>
              </p>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
