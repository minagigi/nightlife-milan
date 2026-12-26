'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import PassCard from '@/components/ingressi/PassCard';
import type { AstonWomenCopy } from '@/lib/astonMadison/content';
import type { WomenPasses } from '@/lib/ingressiDonne';
import { trackEvent } from '@/lib/analytics';
import s from '@/components/aston/landing.module.css';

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
  const justIn = useRef(false);

  // Appena iscritta si sale su «sei in lista» e sul QR: dopo il disegno, altrimenti il riquadro non c'è ancora.
  useEffect(() => {
    if (!passes || !justIn.current) return;
    justIn.current = false;
    box.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    box.current?.focus({ preventScroll: true });
  }, [passes]);

  useEffect(() => {
    setReady(true);
    if (Date.now() >= Date.parse(closesAt)) setOver(true);
    fetch(`${API}?e=${event}`).then((r) => r.json()).then((x) => { if (x.ok) setStatus({ open: x.open, bottles: x.bottles }); }).catch(() => {});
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
        justIn.current = true;
        setPasses(r.passes);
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

  const wa = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  const full = over || problem === 'PIENO' || (status && !status.open);
  const waButton = (text: string) => (
    <a href={wa(text)} target="_blank" rel="noopener noreferrer" data-analytics-source="aston_donne" className={`${s.wa} mt-3`}>
      {c.wa}
    </a>
  );
  const alert = (text: string, id: string) => <p id={id} role="alert" className={s.err}>{text}</p>;

  if (passes) {
    return (
      <div ref={box} tabIndex={-1} className="scroll-mt-24 outline-none">
        <h2 className={`${s.display} text-4xl`}>{c.done.replace('{name}', passes.name.split(' ')[0])}</h2>
        {(passes.bottle || lostBottle) && <p className={`${s.gift} mt-4`}>{passes.bottle ? c.bottle_ok : c.bottle_gone}</p>}
        <div className="mt-5"><PassCard code={passes.code} name={passes.name} note={c.qr_note} /></div>
        {passes.friends.length > 0 && (
          <div className="mt-8">
            <h3 className={`${s.display} text-2xl`}>{c.friends_h}</h3>
            <p className="mt-2 leading-relaxed">{c.friends_p}</p>
            <ul className="mt-4">
              {passes.friends.map((f, i) => (
                <li key={f.code} className="flex items-center justify-between gap-4 border-t-2 border-current py-3">
                  <span className="min-w-0 break-words">
                    <b className="block">{f.name || c.friend_n.replace('{n}', String(i + 1))}</b>
                    {!f.name && <span className="block text-sm">{c.missing}</span>}
                  </span>
                  <button type="button" onClick={() => share(f.code)} className={`min-h-[48px] shrink-0 border-2 border-[#1d0b3a] px-4 font-bold ${f.name ? '' : 'bg-[#1d0b3a] text-white'}`}>
                    {sent === f.code ? c.copied : c.share}
                  </button>
                </li>
              ))}
            </ul>
            <p className="sr-only" role="status">{sent ? c.copied : ''}</p>
          </div>
        )}
      </div>
    );
  }
  if (full) {
    return (
      <div role="status">
        {!over && <p className="font-bold leading-relaxed">{c.full}</p>}
        {waButton('Aston × Circle · Madison Milano · 26/12/2026')}
      </div>
    );
  }
  const step = (n: number) => setPeople((p) => Math.min(20, Math.max(1, p + n)));
  return (
    <form ref={form} method="post" onSubmit={submit} onInput={() => { if (problem === 'NOME' || problem === 'TELEFONO') setProblem(null); }} noValidate className={s.fields}>
      <div>
        <label htmlFor="donne-nome">{c.name}</label>
        <input id="donne-nome" name="name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={60} required aria-invalid={problem === 'NOME'} aria-describedby={problem === 'NOME' ? 'donne-err' : undefined} className={s.field} />
        {problem === 'NOME' && alert(c.err_name, 'donne-err')}
      </div>
      <div>
        <label htmlFor="donne-tel">{c.phone}</label>
        <input id="donne-tel" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue="+39 " maxLength={30} required aria-invalid={problem === 'TELEFONO'} aria-describedby={problem === 'TELEFONO' ? 'donne-err donne-pref' : 'donne-pref'} className={`${s.field} rtl:text-right`} />
        {problem === 'TELEFONO' && alert(c.err_phone, 'donne-err')}
      </div>
      <div className={s.people}>
        <label htmlFor="donne-quante">{c.people}</label>
        <div className={s.stepper} dir="ltr">
          <button type="button" aria-label={`${c.people}: −1`} disabled={people <= 1} onClick={() => step(-1)}>−</button>
          <input id="donne-quante" name="people" type="number" inputMode="numeric" min={1} max={20} value={people} onChange={(e) => setPeople(Math.min(20, Math.max(1, Math.trunc(Number(e.target.value)) || 1)))} onFocus={(e) => e.target.select()} />
          <button type="button" aria-label={`${c.people}: +1`} disabled={people >= 20} onClick={() => step(1)}>+</button>
        </div>
      </div>
      {/* La promessa si legge solo se il server conferma che ci sono ancora tavoli. */}
      <div role="status">{people >= 5 && status?.bottles && <p className={s.gift}>{c.bottle_p}</p>}</div>
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {/* Prima che la pagina sia pronta il tasto non parte: nome e numero non devono finire nell'indirizzo. */}
      <button disabled={busy || !ready} aria-busy={busy} className={s.send}>{busy ? c.sending : c.submit}</button>
      {(problem === 'RIPROVA' || problem === 'GIA_IN_LISTA') && (
        <div role="alert" className={s.box}>
          <p>{problem === 'RIPROVA' ? c.err_retry : c.already}</p>
          {waButton(problem === 'RIPROVA' ? 'Aston × Circle · Madison Milano · 26/12/2026' : c.wa_text)}
        </div>
      )}
      <p className={s.small}><span id="donne-pref">{c.phone_hint}</span> {c.legal} <a href={privacy.href} target="_blank" rel="noopener">{privacy.label}</a></p>
    </form>
  );
}
