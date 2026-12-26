'use client';

import { useEffect, useRef, useState } from 'react';
import s from './landing.module.css';

const calm = () => {
  const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(net?.saveData);
};

/** Filmato muto sopra la sua prima immagine: parte solo quando si vede, mai con movimento ridotto o risparmio dati. */
export function LoopVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || calm()) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = src;
      v.play().catch(() => {});
    });
    const start = () => io.observe(v);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { io.disconnect(); window.removeEventListener('load', start); };
  }, [src]);
  return <video ref={ref} className={s.media} data-on={on} onPlaying={() => setOn(true)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

const FRAMES = 40;

/**
 * Regia della pagina: le scene [data-scena] ricevono l'avanzamento dello scorrimento in --p;
 * gli elementi [data-in] sotto la prima schermata aspettano fuori quadro ed entrano quando si vedono.
 * Senza JavaScript o con movimento ridotto tutto è già al suo posto.
 */
export function Regia() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const page = ref.current?.closest('main');
    if (!page || calm()) return;
    page.dataset.vivo = '';
    const scenes = [...page.querySelectorAll<HTMLElement>('[data-scena]')];
    const io = new IntersectionObserver((list) => {
      for (const { target, isIntersecting } of list) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        target.removeAttribute('data-attesa');
        target.setAttribute('data-acceso', '');
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    page.querySelectorAll<HTMLElement>('[data-in]').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) el.setAttribute('data-attesa', '');
      io.observe(el);
    });
    let raf = 0;
    const draw = () => {
      raf = 0;
      for (const el of scenes) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const run = r.height - window.innerHeight;
        el.style.setProperty('--p', Math.min(1, Math.max(0, -r.top / Math.max(1, run))).toFixed(3));
      }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);
  return <span ref={ref} hidden />;
}

/** Tempo che resta all'ingresso gratis: scadenza vera, la stessa che chiude la lista sul server. */
export function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((Date.parse(to) - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);
  if (left === 0 || (left && left > 172_800)) return null;
  const pad = (n: number) => String(n).padStart(2, '0');
  const t = left ?? 0;
  return <time className={s.clock} dir="ltr" aria-hidden="true" data-on={left !== null}>{pad(Math.floor(t / 3600))}:{pad(Math.floor(t / 60) % 60)}:{pad(t % 60)}</time>;
}

/** Barra fissa: compare quando il pulsante del modulo non si vede più. A lista chiusa resta WhatsApp. */
export function StickyBar({ label, wa, waHref, closesAt }: { label: string; wa: string; waHref: string; closesAt: string }) {
  const [show, setShow] = useState(false);
  const [over, setOver] = useState(false);
  useEffect(() => {
    setOver(Date.now() >= Date.parse(closesAt));
    const box = document.getElementById('donne-modulo');
    if (!box) return setShow(true);
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: '-120px 0px 0px 0px' });
    io.observe(box);
    return () => io.disconnect();
  }, [closesAt]);
  const go = () => {
    document.getElementById('donne')?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
    document.getElementById('donne-nome')?.focus({ preventScroll: true });
  };
  return (
    <div className={s.bar} data-show={show} inert={!show}>
      {!over && <button type="button" onClick={go} className={s.cta}>{label}</button>}
      <a href={waHref} target="_blank" rel="noopener noreferrer" data-analytics-source="aston_barra" className={s.wa} aria-label={wa}>
        {over ? wa : 'WhatsApp'}
      </a>
    </div>
  );
}

/** Dagli altri punti della pagina si torna al modulo, già pronti a scrivere. */
export function ToForm({ label }: { label: string }) {
  return (
    <a href="#donne" className={s.cta} onClick={() => setTimeout(() => document.getElementById('donne-nome')?.focus({ preventScroll: true }), 60)}>
      {label}
    </a>
  );
}
