'use client';

import { useState, type FormEvent } from 'react';
import s from '@/components/aston/landing.module.css';
import PassCard from '@/components/ingressi/PassCard';
import type { AstonWomenCopy } from '@/lib/astonMadison/content';

/** L'amica scrive il suo nome una volta e trova il QR; riaprendo il link rivede quello. */
export default function FriendPass({ code, name: initial, offer, copy: c }: {
  code: string;
  name: string;
  /** La prima frase dell'offerta, da leggere quando il nome c'è già. */
  offer: string;
  copy: AstonWomenCopy;
}) {
  const [name, setName] = useState(initial);
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const wanted = String(new FormData(e.currentTarget).get('name') || '').replace(/\s+/g, ' ').trim();
    setBusy(true);
    setProblem('');
    try {
      const res = await fetch('/api/ingressi/donne', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'nome', code, name: wanted }),
        signal: AbortSignal.timeout(20_000),
      });
      const json = (await res.json()) as { ok: boolean; name?: string; error?: string };
      if (json.ok && json.name) setName(json.name);
      else setProblem(json.error === 'NOME' ? c.err_name : c.err_retry);
    } catch {
      setProblem(c.err_retry);
    } finally {
      setBusy(false);
    }
  };

  const lead = <p className="mb-5 mt-1 text-lg font-bold leading-snug">{name ? offer : c.f_lead}</p>;
  if (name) return <div role="status">{lead}<PassCard code={code} name={name} note={c.qr_note} /></div>;
  return (
    <form method="post" onSubmit={submit} noValidate className="space-y-4">
      {lead}
      <div>
        <label htmlFor="amica-nome" className="font-extrabold">{c.name}</label>
        <input id="amica-nome" name="name" autoComplete="name" autoCapitalize="words" maxLength={60} required aria-invalid={Boolean(problem)} aria-describedby={problem ? 'amica-err amica-nota' : 'amica-nota'} className={s.field} />
        {problem && <p id="amica-err" role="alert" className={s.err}>{problem}</p>}
        <p id="amica-nota" className="mt-1.5 text-[0.95rem] font-semibold leading-snug">{c.f_once}</p>
      </div>
      <button disabled={busy} aria-busy={busy} className={s.send}>{busy ? c.sending : c.f_submit}</button>
    </form>
  );
}
