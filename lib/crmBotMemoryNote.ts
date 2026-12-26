/** Quello che il Concierge WhatsApp ricorda di una persona: riassunto della chat e fatti che ha detto lei. */
export type BotMemoryNote = { summary: string; facts: string[]; updatedAt: string };

const clean = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '').replace(/https?:\/\/\S+/g, '').replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, max);

export function readBotMemoryNote(raw: unknown): BotMemoryNote | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const r = raw as Record<string, unknown>;
  const at = Date.parse(typeof r.updatedAt === 'string' ? r.updatedAt : '');
  const summary = clean(r.summary, 1200);
  const facts = (Array.isArray(r.facts) ? r.facts : []).map((f) => clean(f, 220)).filter(Boolean).slice(-25);
  if (!Number.isFinite(at) || (!summary && facts.length === 0)) return undefined;
  return { summary, facts, updatedAt: new Date(at).toISOString() };
}

export function newestBotMemory(...notes: Array<BotMemoryNote | undefined>): BotMemoryNote | undefined {
  return notes
    .filter((n): n is BotMemoryNote => Boolean(n))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
}
