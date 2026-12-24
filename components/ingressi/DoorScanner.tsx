'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { DoorResult } from '@/lib/ingressi';

type Person = { code: string; name: string; sex: string; table: string; status: string; door?: boolean; due?: boolean; bottle?: number; in: boolean };
type Detector = { detect(source: HTMLVideoElement): Promise<{ rawValue: string }[]> };
type DetectorCtor = { new (o: { formats: string[] }): Detector; getSupportedFormats?(): Promise<string[]> };

const post = async (body: unknown) => {
  const res = await fetch('/api/ingressi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12_000),
  });
  if (res.status === 401) throw new Error('ACCESSO');
  const json = await res.json();
  if (!json.ok) throw new Error(json.error);
  return json;
};

const hour = (iso?: string) =>
  iso ? new Date(iso).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' }) : '';

const euro = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' } as Intl.NumberFormatOptions).format(n);

function verdict(r: DoorResult): { tone: 'go' | 'wait' | 'stop'; title: string; note: string } {
  if (r.outcome === 'entra') {
    if (r.tableDue) {
      const others = r.tableDue.inside ? ` ${r.tableDue.inside === 1 ? 'Una persona del gruppo è già entrata' : `${r.tableDue.inside} del gruppo sono già entrati`}.` : '';
      return { tone: 'wait', title: 'Tavolo da pagare', note: `${r.table}: ${euro(r.tableDue.eur)} in tutto, una volta sola per il gruppo. Ingresso compreso, già segnato.${others}` };
    }
    if (r.door && !r.sex) return { tone: 'wait', title: 'Uomo: paga in cassa', note: 'Uomo 15 € con un drink. Donna gratis entro l’1:00, dopo 10 €. Ingresso già segnato.' };
    if (r.door) return { tone: 'wait', title: 'Paga in cassa', note: 'Uomo, 15 € con un drink. Ingresso già segnato.' };
    if (r.late) return { tone: 'wait', title: 'Paga in cassa', note: 'In lista gratuita, ma è arrivata dopo l’1:00. Ingresso già segnato.' };
    return { tone: 'go', title: 'Può entrare', note: r.table || (r.sex === 'D' ? 'Ingresso gratis con drink' : 'Ingresso pagato con drink') };
  }
  if (r.outcome === 'gia_entrato') return { tone: 'stop', title: 'Già entrato', note: `Questo QR è stato usato alle ${hour(r.at)}.` };
  if (r.outcome === 'da_pagare') return { tone: 'stop', title: 'Non ha pagato', note: 'È in lista, ma il biglietto online non risulta pagato.' };
  if (r.outcome === 'annullato') return { tone: 'stop', title: 'Biglietto annullato', note: 'Questo QR non vale più.' };
  if (r.outcome === 'fuori_orario') return { tone: 'wait', title: 'Biglietto valido', note: 'La serata non è in corso: l’ingresso non è stato segnato.' };
  return { tone: 'stop', title: 'Non in lista', note: 'Questo codice non esiste.' };
}

/** Gruppo di donne con tavolo e bottiglia offerta: si dice a ogni QR del gruppo, anche già usato. */
function bottleNote(r: DoorResult): string {
  if (!r.bottle || (r.outcome !== 'entra' && r.outcome !== 'gia_entrato' && r.outcome !== 'fuori_orario')) return '';
  const { group, people, inside } = r.bottle;
  const title = `Gruppo donne ${group}, tavolo con bottiglia offerta`;
  if (r.late) return `${title}: valeva entrando entro l’1:00.`;
  const others = inside === 0 ? 'è la prima a entrare' : inside === 1 ? 'una è già dentro' : `${inside} sono già dentro`;
  return r.outcome === 'entra' ? `${title}. Sono in ${people}, ${others}.` : `${title}. Sono in ${people}.`;
}

export default function DoorScanner({
  allowed,
  initialCode,
  events,
}: {
  allowed: boolean;
  initialCode: string;
  events: { id: string; name: string }[];
}) {
  const [open, setOpen] = useState(allowed);
  const [result, setResult] = useState<DoorResult | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [camera, setCamera] = useState(false);
  const [event, setEvent] = useState(events[0]?.id || '');
  const [people, setPeople] = useState<Person[] | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const paused = useRef(false);

  const fail = useCallback((e: unknown) => {
    const code = e instanceof Error ? e.message : '';
    if (code === 'ACCESSO') setOpen(false);
    setError(code === 'ACCESSO' ? 'Inserisci il PIN della serata.' : 'Connessione assente o lenta. Riprova.');
  }, []);

  const check = useCallback(
    async (code: string) => {
      if (paused.current) return;
      paused.current = true;
      setBusy(true);
      setError('');
      try {
        const { result: r } = (await post({ action: 'entra', code })) as { result: DoorResult };
        setResult(r);
        setPeople(null);
        navigator.vibrate?.(r.outcome === 'entra' ? 80 : [120, 80, 120]);
      } catch (e) {
        fail(e);
        paused.current = false;
      } finally {
        setBusy(false);
      }
    },
    [fail],
  );

  useEffect(() => {
    if (!allowed || !initialCode) return;
    // Il codice esce dall'indirizzo: ricaricando la pagina non si conta due volte.
    window.history.replaceState(null, '', window.location.pathname);
    void check(initialCode);
  }, [allowed, initialCode, check]);

  useEffect(() => {
    if (!open || !camera) return;
    let stream: MediaStream | null = null;
    let timer = 0;
    let stopped = false;
    const canvas = document.createElement('canvas');
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        const el = video.current;
        if (stopped || !el) return stream.getTracks().forEach((t) => t.stop());
        el.srcObject = stream;
        await el.play();
        const Ctor = (window as unknown as { BarcodeDetector?: DetectorCtor }).BarcodeDetector;
        const formats: string[] = (await Ctor?.getSupportedFormats?.().catch(() => [])) || [];
        const native = Ctor && formats.includes('qr_code') ? new Ctor({ formats: ['qr_code'] }) : null;
        const jsQR = native ? null : (await import('jsqr')).default;
        const tick = async () => {
          if (stopped) return;
          if (!paused.current && el.videoWidth) {
            let text = '';
            if (native) text = (await native.detect(el).catch(() => []))[0]?.rawValue || '';
            else if (jsQR) {
              const scale = Math.min(1, 640 / Math.max(el.videoWidth, el.videoHeight));
              canvas.width = Math.round(el.videoWidth * scale);
              canvas.height = Math.round(el.videoHeight * scale);
              const ctx = canvas.getContext('2d', { willReadFrequently: true });
              ctx?.drawImage(el, 0, 0, canvas.width, canvas.height);
              const px = ctx?.getImageData(0, 0, canvas.width, canvas.height);
              if (px) text = jsQR(px.data, px.width, px.height, { inversionAttempts: 'dontInvert' })?.data || '';
            }
            if (text) await check(text);
          }
          timer = window.setTimeout(tick, 150);
        };
        void tick();
      } catch {
        setCamera(false);
        setError('La fotocamera non si apre. Consenti l’accesso nelle impostazioni del browser oppure cerca il nome.');
      }
    })();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [open, camera, check]);

  const next = () => {
    setResult(null);
    paused.current = false;
  };

  const submitPin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pin = String(new FormData(e.currentTarget).get('pin') || '');
    setBusy(true);
    setError('');
    try {
      await post({ action: 'pin', pin });
      setOpen(true);
      if (initialCode) await check(initialCode);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      setError(code === 'ACCESSO' ? 'PIN sbagliato.' : code === 'ATTENDI' ? 'Troppi tentativi. Aspetta un minuto.' : 'Connessione assente. Riprova.');
    } finally {
      setBusy(false);
    }
  };

  const search = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get('q') || '');
    setBusy(true);
    setError('');
    try {
      setPeople((await post({ action: 'cerca', q, event })).people as Person[]);
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const collect = async () => {
    if (!result) return;
    setBusy(true);
    try {
      await post({ action: 'incassa', code: result.code });
      setResult({ ...result, tableDue: undefined });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const undo = async () => {
    if (!result) return;
    try {
      await post({ action: 'annulla', code: result.code });
      next();
    } catch (e) {
      fail(e);
    }
  };

  const v = result && verdict(result);
  return (
    <main className="crm-shell porta" data-crm-page="true">
      <h1>Controllo ingressi</h1>
      {!open ? (
        <form onSubmit={submitPin} className="porta-box">
          <label htmlFor="pin">PIN della serata</label>
          <input id="pin" name="pin" inputMode="numeric" autoComplete="one-time-code" maxLength={12} required />
          <button className="porta-main" disabled={busy}>{busy ? 'Controllo…' : 'Apri la porta'}</button>
        </form>
      ) : v && result ? (
        <section className={`porta-esito porta-${v.tone}`} role="status">
          <p className="porta-verdetto">{v.title}</p>
          {result.name && <p className="porta-nome">{result.name}</p>}
          <p className="porta-nota">{v.note}</p>
          {bottleNote(result) && <p className="porta-bottiglia">{bottleNote(result)}</p>}
          {result.tableDue && <button className="porta-main" onClick={collect} disabled={busy}>Incassati {euro(result.tableDue.eur)}</button>}
          <button className={result.tableDue ? 'porta-link' : 'porta-main'} onClick={next} autoFocus>Prossimo</button>
          {result.outcome === 'entra' && <button className="porta-link" onClick={undo}>Annulla questo ingresso</button>}
        </section>
      ) : (
        <>
          {camera ? (
            <div className="porta-video">
              <video ref={video} playsInline muted aria-label="Fotocamera per leggere il QR" />
              <p>{busy ? 'Controllo…' : 'Inquadra il QR'}</p>
            </div>
          ) : (
            <button className="porta-main" onClick={() => { setError(''); setCamera(true); }}>Apri la fotocamera</button>
          )}
          <form onSubmit={search} className="porta-box">
            <label htmlFor="q">Telefono scarico? Cerca il nome</label>
            <input id="q" name="q" autoComplete="off" minLength={3} required />
            <button disabled={busy}>Cerca</button>
          </form>
          {people && (
            <ul className="porta-lista">
              {people.length === 0 && <li>Nessun nome trovato.</li>}
              {people.map((p) => (
                <li key={p.code}>
                  <span><b>{p.name}</b><small>{p.table || (p.bottle ? `Gruppo donne ${p.bottle}, bottiglia offerta` : 'Ingresso')} · {p.in ? 'già entrato' : p.status === 'da_pagare' ? 'da pagare' : p.due ? 'tavolo da pagare' : p.door ? (p.sex ? 'paga in cassa' : 'donna gratis entro l’1:00, uomo paga in cassa') : 'atteso'}</small></span>
                  <button onClick={() => check(p.code)} disabled={busy}>Controlla</button>
                </li>
              ))}
            </ul>
          )}
          <label className="porta-serata">Ricerca per nome su
            <select value={event} onChange={(e) => { setEvent(e.target.value); setPeople(null); }}>
              {events.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </label>
        </>
      )}
      {error && <p className="porta-errore" role="alert">{error}</p>}
      <style>{CSS}</style>
    </main>
  );
}

const CSS = `
.porta{box-sizing:border-box;width:100%;min-height:100dvh;max-width:560px;margin:0 auto;padding:20px 16px 40px;display:flex;flex-direction:column;gap:18px;color:#f6f2ea;font:500 17px/1.45 var(--font-sans),system-ui,sans-serif}
.porta h1{font-size:22px;font-weight:700;margin:0}
.porta-box{display:grid;gap:10px}
.porta input,.porta select{width:100%;min-height:52px;padding:0 14px;border:1px solid #55514a;border-radius:10px;background:#17161a;color:#f6f2ea;font-size:18px}
.porta button{min-height:52px;padding:0 18px;border-radius:10px;border:1px solid #6b665d;background:transparent;color:inherit;font-size:17px;font-weight:650}
.porta button:disabled{opacity:.55}
.porta .porta-main{min-height:64px;background:#f6f2ea;border-color:#f6f2ea;color:#121114;font-size:19px}
.porta-video{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:1}
.porta-video video{width:100%;height:100%;object-fit:cover;display:block}
.porta-video p{position:absolute;inset:auto 0 0;margin:0;padding:12px;text-align:center;background:rgba(0,0,0,.72)}
.porta-esito{flex:1;min-height:70dvh;border-radius:16px;padding:28px 20px;display:flex;flex-direction:column;justify-content:center;gap:14px;text-align:center;color:#fff}
.porta-go{background:#0b6b3a}.porta-wait{background:#8a4b00}.porta-stop{background:#a3161f}
.porta-verdetto{font-size:40px;line-height:1.05;font-weight:800;margin:0}
.porta-nome{font-size:28px;line-height:1.15;font-weight:700;margin:0;overflow-wrap:anywhere}
.porta-nota{margin:0 0 14px;font-size:19px}
.porta-bottiglia{margin:0 0 14px;padding:14px;border-radius:12px;background:#fff;color:#121114;font-size:19px;font-weight:700}
.porta button.porta-link{border-color:rgba(255,255,255,.6);color:#fff}
.porta-lista{list-style:none;margin:0;padding:0;display:grid}
.porta-lista li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #34313a}
.porta-lista span{min-width:0;overflow-wrap:anywhere}.porta-lista small{display:block;color:#c4beb2;font-size:15px}
.porta-serata{display:grid;gap:8px;color:#c4beb2;font-size:15px}
.porta-errore{margin:0;padding:14px;border-radius:10px;background:#4a1216;color:#ffe9e6}
`;
