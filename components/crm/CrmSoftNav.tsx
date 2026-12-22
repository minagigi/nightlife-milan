'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, Suspense, useEffect, useRef, useState, useTransition, type ReactNode } from 'react';
import { softCrmHref } from '@/lib/crmSoftNav';

/** Percorso e query dell'ultima pagina mostrata: serve a distinguere «Indietro» da un salto tra ancore. */
function LocationTracker({ onChange }: { onChange: (current: string) => void }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  useEffect(() => {
    onChange(window.location.pathname + window.location.search);
  }, [pathname, search, onChange]);
  return null;
}

/**
 * L'ancora si raggiunge quando la pagina vera ha preso il posto dell'attesa: Next ci prova una volta sola,
 * prima. Si ripete per mezzo secondo perché lo scorrimento in cima di Next può arrivare dopo; se nel
 * frattempo l'utente scorre, si lascia stare.
 */
function scrollWhenReady(hash: string): () => void {
  const id = decodeURIComponent(hash);
  const from = window.location.href;
  const started = Date.now();
  let foundAt = 0;
  const timer = window.setInterval(() => {
    if (Date.now() - started > 15_000) return stop();
    // Finché l'indirizzo è quello di prima, l'elemento con quel nome appartiene alla pagina vecchia.
    const target = window.location.href === from ? null : document.getElementById(id);
    if (!target) return;
    foundAt ||= Date.now();
    target.scrollIntoView({ behavior: 'instant' });
    if (Date.now() - foundAt > 500) stop();
  }, 100);
  function stop() {
    window.clearInterval(timer);
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.removeEventListener(type, stop);
  }
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(type, stop, { passive: true });
  return stop;
}

/**
 * Cambio pagina del CRM senza ricaricare tutto (22 dic 2026): i link e i moduli di ricerca restano HTML
 * normale e qui il clic diventa una navigazione di Next, con una barra in alto finché la pagina è pronta.
 * Dopo ogni navigazione il contenuto si rimonta: campi e riquadri partono dai valori del server.
 */
export default function CrmSoftNav({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [navKey, setNavKey] = useState(0);
  const shown = useRef('');
  const [track] = useState(() => (current: string) => {
    shown.current = current;
  });

  useEffect(() => {
    let stopScroll = () => {};
    const go = (event: Event, href: string) => {
      event.preventDefault();
      stopScroll();
      const hash = href.split('#')[1];
      stopScroll = hash ? scrollWhenReady(hash) : () => {};
      startTransition(() => {
        router.push(href);
        setNavKey((key) => key + 1);
      });
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link || !link.href || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const href = softCrmHref(link.href, window.location.href);
      if (href) return go(event, href);
      // Salto a un'ancora: l'indirizzo può essere stato ripulito (`?esito=`) senza che Next lo sappia.
      if (link.hash) shown.current = window.location.pathname + window.location.search;
    };
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (event.defaultPrevented || !(form instanceof HTMLFormElement)) return;
      const submitter = event.submitter as HTMLButtonElement | null;
      // `getAttribute`: un campo di nome «action» o «method» coprirebbe la proprietà del modulo.
      const method = submitter?.getAttribute('formmethod') || form.getAttribute('method') || 'get';
      const target = submitter?.getAttribute('formtarget') || form.getAttribute('target') || '_self';
      const action = submitter?.getAttribute('formaction') || form.getAttribute('action');
      if (method.toLowerCase() !== 'get' || target !== '_self' || !action) return;
      const url = new URL(action, window.location.href);
      url.search = '';
      for (const [key, value] of new FormData(form, submitter)) {
        if (typeof value === 'string') url.searchParams.append(key, value);
      }
      const href = softCrmHref(url.href, window.location.href);
      if (href) go(event, href);
    };
    const onPopState = () => {
      // «Indietro» mostrerebbe la copia vecchia della pagina, con note e importi superati: si rilegge dal server.
      if (shown.current && shown.current !== window.location.pathname + window.location.search) window.location.reload();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('submit', onSubmit, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      stopScroll();
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('submit', onSubmit, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, [router]);

  return (
    <>
      <Suspense fallback={null}>
        <LocationTracker onChange={track} />
      </Suspense>
      <div className="crm-progress" data-on={pending ? 'true' : undefined} aria-hidden="true" />
      <span className="crm-sr" role="status">
        {pending ? 'Caricamento della pagina' : ''}
      </span>
      <Fragment key={navKey}>{children}</Fragment>
    </>
  );
}
