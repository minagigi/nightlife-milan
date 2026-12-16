// Lettura e scrittura delle commissioni PR nel file privato del CRM (16 dic 2026).
// Un solo file, separato dagli ordini: nessuna rotta pubblica e nessun messaggio al cliente lo legge.
import {
  normalizePrCommissionState,
  type PrCommissionState,
  type PrOrderCommissionOverride,
  type PrPartnerChoice,
} from '@/lib/crmPrCommissions';
import { readCrmBlobJson, writeCrmBlobJson } from '@/lib/single-pass/store';

export const PR_COMMISSIONS_STATE_PATH = 'crm/v1/pr-commissions/state.json';

export async function readPrCommissionState(): Promise<PrCommissionState> {
  const raw = await readCrmBlobJson<unknown>(PR_COMMISSIONS_STATE_PATH).catch(() => null);
  return normalizePrCommissionState(raw);
}

async function writeState(state: PrCommissionState): Promise<void> {
  await writeCrmBlobJson(PR_COMMISSIONS_STATE_PATH, { ...state, updatedAt: new Date().toISOString() });
}

/** Referente di un locale per tutti i suoi ordini; null toglie la scelta e torna alla regola fissa. */
export async function setPrVenuePartner(venueKey: string, choice: PrPartnerChoice | null): Promise<void> {
  const state = await readPrCommissionState();
  if (choice === null) delete state.venuePartners[venueKey];
  else state.venuePartners[venueKey] = choice;
  await writeState(state);
}

/** Aggiorna i dati di un ordine; i campi undefined restano come sono, null li riporta al valore automatico. */
export async function patchPrOrderCommission(
  orderId: string,
  patch: Partial<Omit<PrOrderCommissionOverride, 'updatedAt' | 'partnerId'>> & { partnerId?: PrPartnerChoice | null },
): Promise<PrOrderCommissionOverride> {
  const state = await readPrCommissionState();
  const prev: PrOrderCommissionOverride = state.orders[orderId] || { updatedAt: new Date().toISOString() };
  const next: PrOrderCommissionOverride = { ...prev, updatedAt: new Date().toISOString() };
  if (patch.partnerId !== undefined) {
    if (patch.partnerId === null) delete next.partnerId;
    else next.partnerId = patch.partnerId;
  }
  if (patch.ratePct !== undefined) next.ratePct = patch.ratePct;
  if (patch.baseCents !== undefined) next.baseCents = patch.baseCents;
  if (patch.note !== undefined) next.note = (patch.note || '').slice(0, 200);
  if (patch.actualSpendCents !== undefined) next.actualSpendCents = patch.actualSpendCents;
  if (patch.spendNote !== undefined) next.spendNote = (patch.spendNote || '').slice(0, 300);
  if (patch.receivedCents !== undefined) next.receivedCents = patch.receivedCents;
  if (patch.collected !== undefined) {
    next.collected = patch.collected;
    next.collectedAt = patch.collected ? patch.collectedAt || next.collectedAt || new Date().toISOString() : null;
  } else if (patch.collectedAt !== undefined) {
    next.collectedAt = patch.collectedAt;
  }
  state.orders[orderId] = next;
  await writeState(state);
  return next;
}
