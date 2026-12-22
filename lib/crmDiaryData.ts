// Letture del diario in home. Non carica l'archivio Eventbrite né lo stato di Stripe: solo ordini, carrelli,
// indice clienti, stato del recupero, registro dei blocchi e i profili dei clienti più attivi nel periodo.
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import { classifyEcommerceRecovery, readAbandonedRecoveryState } from '@/lib/crmAbandonedRecovery';
import { loadContactBlocks } from '@/lib/crmConsent';
import {
  buildCustomer360List,
  listCustomerIndex,
  loadNoMergeTokens,
  readCustomerProfile,
  type CrmCustomerProfile,
  type Customer360,
} from '@/lib/crmCustomer360';
import {
  DIARY_MAX_EVENTS,
  DIARY_PROFILE_CAP,
  buildDiaryEvents,
  capDiaryEvents,
  diaryFilterNeedsProfiles,
  diaryWindowStart,
  filterDiaryEvents,
  selectDiaryProfileIds,
  type DiaryEvent,
  type DiaryFilter,
} from '@/lib/crmDiary';
import { listAllCartDrafts, listAllOrdersDetailed } from '@/lib/single-pass/store';
import type { SinglePassOrder } from '@/lib/single-pass/types';

export type DiaryHomeData = {
  events: DiaryEvent[];
  customers: Customer360[];
  orders: SinglePassOrder[];
  /** Più clienti attivi del tetto: note e messaggi degli altri sono solo nella loro scheda. */
  profilesCapped: boolean;
  /** Almeno un profilo non si è letto: note e messaggi possono mancare. */
  partial: boolean;
  /** Ordini presenti ma non letti: i totali della pagina non sono completi. */
  unreadOrders: number;
  ordersCapped: boolean;
  /** Oltre `DIARY_MAX_EVENTS` righe: restano i giorni più recenti che ci stanno. */
  eventsCapped: boolean;
};

export async function loadDiaryHome(opts: { giorni: number; tipo: DiaryFilter; now?: Date }): Promise<DiaryHomeData> {
  const now = opts.now || new Date();
  const sinceIso = diaryWindowStart(now, opts.giorni);
  const [{ orders, unread }, carts, index, recoveryState, noMergeTokens, contactBlocks] = await Promise.all([
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    listCustomerIndex(),
    readAbandonedRecoveryState(),
    loadNoMergeTokens(),
    // Registro non leggibile: il diario si apre lo stesso, senza i blocchi.
    loadContactBlocks().catch(() => null),
  ]);
  const customers = buildCustomer360List(orders, carts, index, now, noMergeTokens);

  let profiles: CrmCustomerProfile[] = [];
  let profilesCapped = false;
  let partial = false;
  if (diaryFilterNeedsProfiles(opts.tipo)) {
    const chosen = selectDiaryProfileIds(index, sinceIso, DIARY_PROFILE_CAP);
    profilesCapped = chosen.capped;
    const read = await mapWithConcurrency(chosen.ids, DIARY_PROFILE_CAP, (id) => readCustomerProfile(id), () => {
      partial = true;
    });
    profiles = read.filter((p): p is CrmCustomerProfile => p !== null);
  }

  const activeCarts = carts.filter((c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0);
  const recovery = classifyEcommerceRecovery({
    orders,
    carts: activeCarts,
    recoveryState,
    contactBlocks,
    noMergeTokens,
  });
  const all = buildDiaryEvents({
    orders,
    carts,
    customers,
    profiles,
    recoveryState,
    contactBlocks,
    sinceIso,
    excludeUnrecoverableAbandoned: true,
    recovery,
  });
  const capped = capDiaryEvents(filterDiaryEvents(all, opts.tipo), DIARY_MAX_EVENTS);
  return {
    events: capped.events,
    customers,
    orders,
    profilesCapped,
    partial,
    unreadOrders: unread.length,
    ordersCapped: orders.length >= 1000,
    eventsCapped: capped.capped,
  };
}
