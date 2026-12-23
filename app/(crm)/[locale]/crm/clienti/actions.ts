'use server';

// Azioni della sezione Clienti e del riquadro Promemoria della scheda: promemoria di ricontatto (salva,
// rimanda, fatto), nuovo cliente, recapito tolto dalla scheda, scheda eliminata. Nessun messaggio parte da qui.
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { addDaysToDay, cardRemovalBlock, followUpLabel, removableContacts } from '@/lib/crmClientList';
import {
  ensureCustomerIndexSwept,
  readCustomerProfile,
  removeCustomerFromIndex,
  updateCustomerProfile,
  type CrmCustomerProfile,
} from '@/lib/crmCustomer360';
import { isCustomerId, normalizeCustomerEmail } from '@/lib/crmIdentity';
import { isCrmClientiHref, safeCrmBackHref } from '@/lib/crmListParams';
import { createManualCustomer, loadCustomer360 } from '@/lib/crmOperations';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { parseEventDateToIso, todayInRome } from '@/lib/eventDateParse';
import { readIndexedOrderSummariesOnly } from '@/lib/single-pass/store';

// ---------- Aiuti privati (stessa regola di customer/actions.ts) ----------

function field(form: FormData, key: string): string {
  return String(form.get(key) ?? '').trim();
}

/** Percorso della home CRM per la lingua del modulo (accetta anche pt-br, zh-cn). */
function crmBase(locale: string): string {
  const clean = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(locale) ? locale.toLowerCase() : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

function customerIdOf(form: FormData): string {
  const id = field(form, 'customerId');
  if (!isCustomerId(id)) throw new Error('Cliente non valido');
  return id;
}

/** Parametri della scheda da conservare dopo un salvataggio: ritorno alla lista (`back`) e lingua dei messaggi. */
function keptQuery(form: FormData): URLSearchParams {
  const sp = new URLSearchParams();
  const back = safeCrmBackHref(field(form, 'back'), crmBase(field(form, 'locale')));
  if (back) sp.set('back', back);
  const lingua = field(form, 'lingua');
  if (/^[a-z]{2}$/.test(lingua)) sp.set('lingua', lingua);
  return sp;
}

/** Elenco Clienti a cui tornare: quello del modulo (`back`) se è davvero l'elenco, altrimenti l'elenco intero. */
function clientiBack(form: FormData): string {
  const base = crmBase(field(form, 'locale'));
  const back = safeCrmBackHref(field(form, 'back'), base);
  return back && isCrmClientiHref(back.split('#')[0], base) ? back.split('#')[0] : `${base}/clienti`;
}

/**
 * Fine dell'azione con l'avviso: `ritorno=elenco` torna all'elenco Clienti (al riquadro «Da ricontattare»),
 * altrimenti alla scheda del cliente, all'ancora indicata.
 */
function finish(form: FormData, customerId: string, notice: string, hash = 'riepilogo'): never {
  const base = crmBase(field(form, 'locale'));
  const custPath = `${base}/customer/${customerId}`;
  revalidatePath(base);
  revalidatePath(`${base}/clienti`);
  revalidatePath(custPath);
  if (field(form, 'ritorno') === 'elenco') {
    const url = new URL(clientiBack(form), 'https://crm.invalid');
    url.searchParams.set('esito', notice);
    redirect(`${url.pathname}${url.search}#da-ricontattare`);
  }
  const kept = keptQuery(form);
  kept.set('esito', notice);
  redirect(`${custPath}?${kept.toString()}#${encodeURIComponent(hash)}`);
}

function nowIso(): string {
  return new Date().toISOString();
}

// ---------- Promemoria ----------

/**
 * Promemoria di ricontatto: con `rinvia=1|7` si sposta a domani o tra 7 giorni (da oggi a Roma) e il
 * motivo resta; altrimenti data e motivo dal modulo. Fase e tag non si toccano; nessun messaggio parte.
 */
export async function setFollowUpAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = customerIdOf(form);
  const rinvia = field(form, 'rinvia');
  const postpone = rinvia === '1' || rinvia === '7';
  const day = postpone ? addDaysToDay(todayInRome(), Number(rinvia)) : parseEventDateToIso(field(form, 'followUpAt'));
  if (!day) finish(form, id, 'Promemoria non salvato: scegli una data valida, ad esempio 12/12/2026.');
  const formReason = field(form, 'followUpReason').slice(0, 300);
  await updateCustomerProfile(id, (p) => {
    // Nel rinvio il motivo del profilo resta; se manca (promemoria nato su un'altra scheda unita) vale quello mostrato.
    p.followUpReason = postpone ? (p.followUpReason || '').trim() || formReason : formReason;
    p.followUpAt = day;
    const reason = (p.followUpReason || '').trim();
    p.activity.unshift({
      at: nowIso(),
      kind: 'promemoria',
      text: (postpone
        ? `Promemoria rimandato al ${followUpLabel(day)}${reason ? ` · ${reason}` : ''}`
        : `Ricontattare il ${followUpLabel(day)}${reason ? ` · ${reason}` : ''}`
      ).slice(0, 300),
    });
  });
  finish(
    form,
    id,
    postpone ? `Promemoria rimandato al ${followUpLabel(day)}` : `Promemoria salvato: ricontattare il ${followUpLabel(day)}`,
  );
}

/** «Fatto»: il promemoria si chiude su tutte le schede unite della persona, così non ricompare. */
export async function completeFollowUpAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = customerIdOf(form);
  const { customer } = await loadCustomer360(id);
  const ids = [...new Set([id, ...(customer?.profileIds || [])])].filter((pid) => isCustomerId(pid));
  let closed = 0;
  for (const pid of ids) {
    const current = await readCustomerProfile(pid);
    if (!current || (!current.followUpAt && !(current.followUpReason || '').trim())) continue;
    const first = closed === 0;
    await updateCustomerProfile(pid, (p) => {
      const reason = (p.followUpReason || '').trim();
      p.followUpAt = null;
      p.followUpReason = '';
      if (first) {
        p.activity.unshift({ at: nowIso(), kind: 'promemoria', text: `Promemoria fatto${reason ? ` · ${reason}` : ''}`.slice(0, 300) });
      }
    });
    closed += 1;
  }
  finish(form, id, closed > 0 ? 'Promemoria segnato come fatto' : 'Nessun promemoria da chiudere su questa scheda');
}

// ---------- Nuovo cliente ----------

/**
 * Nuovo cliente inserito a mano (stessa funzione del «+ Nuovo lead» del percorso lead): se email o WhatsApp
 * sono già nel CRM si aggiorna quella scheda. Errore → elenco con il modulo aperto; riuscita → scheda.
 */
export async function createClientAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const base = crmBase(field(form, 'locale'));
  const id = await createManualCustomer({
    fullName: field(form, 'fullName'),
    email: field(form, 'email'),
    phone: field(form, 'phone'),
    request: field(form, 'request'),
    leadStage: field(form, 'leadStage') || undefined,
  });
  if (!id) {
    const url = new URL(clientiBack(form), 'https://crm.invalid');
    url.searchParams.set('nuovo', '1');
    url.searchParams.set('esito', 'Cliente non salvato: servono il nome e almeno un’email o un numero WhatsApp.');
    redirect(`${url.pathname}${url.search}#nuovo`);
  }
  revalidatePath(base);
  revalidatePath(`${base}/clienti`);
  const sp = new URLSearchParams({
    back: clientiBack(form),
    esito: 'Cliente salvato. Se l’email o il WhatsApp erano già nel CRM, qui trovi anche i suoi dati di prima.',
  });
  redirect(`${base}/customer/${id}?${sp.toString()}`);
}

// ---------- Recapito tolto dalla scheda ----------

/**
 * Toglie un'email o un WhatsApp salvato sui profili della persona. Solo se `removableContacts` lo permette:
 * mai un recapito presente in un ordine o in un carrello, mai l'ultimo della persona o di un profilo unito.
 */
export async function removeContactAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = customerIdOf(form);
  const kind = field(form, 'kind') === 'email' ? 'email' : 'phone';
  const raw = field(form, 'value');
  const value = kind === 'email' ? normalizeCustomerEmail(raw) : normalizeWhatsappDigits(raw);
  const { customer } = await loadCustomer360(id);
  if (!customer || !value) finish(form, id, 'Recapito non trovato su questa scheda: nessuna modifica.', 'anagrafica');

  const profileIds = [...new Set([customer.profile?.id, ...(customer.profileIds || [])].filter((pid): pid is string => Boolean(pid && isCustomerId(pid))))];
  const profiles = (await Promise.all(profileIds.map((pid) => readCustomerProfile(pid)))).filter(
    (p): p is CrmCustomerProfile => Boolean(p),
  );
  if (field(form, 'confirmDelete') !== '1') finish(form, id, 'Recapito non tolto: serve la conferma.', 'anagrafica');
  const check = removableContacts(
    customer,
    profiles.map((p) => ({ id: p.id, emails: p.emails, phones: p.phones, fromConcierge: Boolean(p.conciergeLead) })),
  ).find((c) => c.kind === kind && c.value === value);
  if (!check) finish(form, id, 'Recapito non trovato su questa scheda: nessuna modifica.', 'anagrafica');
  if (!check.removable) finish(form, id, `Recapito non tolto: ${check.reason}.`, 'anagrafica');

  const label = kind === 'phone' ? `WhatsApp +${value}` : value;
  const holders = profiles.filter((p) =>
    kind === 'email'
      ? p.emails.some((e) => normalizeCustomerEmail(e) === value)
      : p.phones.some((ph) => normalizeWhatsappDigits(ph) === value),
  );
  let first = true;
  for (const holder of holders) {
    const writeActivity = first;
    first = false;
    await updateCustomerProfile(holder.id, (p) => {
      if (kind === 'email') p.emails = p.emails.filter((e) => normalizeCustomerEmail(e) !== value);
      else p.phones = p.phones.filter((ph) => normalizeWhatsappDigits(ph) !== value);
      if (writeActivity) {
        p.activity.unshift({ at: nowIso(), kind: 'anagrafica', text: `Recapito ${label} tolto dalla scheda dallo staff`.slice(0, 300) });
      }
    });
  }
  finish(form, id, `Recapito ${label} tolto dalla scheda`, 'anagrafica');
}

// ---------- Scheda eliminata ----------

/**
 * Elimina per sempre la scheda di una persona. Solo scrivendo ELIMINA e solo se `cardRemovalBlock` lo permette.
 * Gli ordini si ricontrollano sull'indice completo: la scheda legge i più recenti e può averne uno non letto.
 * I blocchi «mai contattare» restano nel loro registro.
 */
export async function deleteCustomerCardAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = customerIdOf(form);
  const keep = (reason: string): never => finish(form, id, `Scheda non eliminata: ${reason}.`, 'anagrafica');
  if (field(form, 'confirmDelete') !== 'ELIMINA') keep('scrivi ELIMINA per confermare');

  // Un secondo profilo della stessa persona fuori dall'elenco la farebbe ricomparire.
  await ensureCustomerIndexSwept({ force: true });
  const [{ workspace, customer }, summaries] = await Promise.all([loadCustomer360(id), readIndexedOrderSummariesOnly()]);
  if (!customer?.profile) return keep('non c’è una scheda salvata');
  // Scheda già eliminata in un'altra finestra: la ricerca può aver trovato un'altra persona con gli stessi recapiti.
  if (customer.profile.id !== id) return keep('la scheda è cambiata, ricaricala');
  if (workspace.unreadOrders) return keep('un ordine non si è letto, riprova tra poco');
  const inOrders = summaries.some(
    (o) =>
      customer.emails.includes(normalizeCustomerEmail(o.email)) || customer.phones.includes(normalizeWhatsappDigits(o.whatsapp)),
  );
  if (inOrders) return keep('compare in un ordine');
  const saved = await readCustomerProfile(id);
  const reason = cardRemovalBlock(customer, saved ? [saved] : []);
  if (reason) return keep(reason);
  await removeCustomerFromIndex(id);

  const base = crmBase(field(form, 'locale'));
  revalidatePath(base);
  revalidatePath(`${base}/clienti`);
  const url = new URL(clientiBack(form), 'https://crm.invalid');
  url.searchParams.set('esito', 'Scheda eliminata');
  redirect(`${url.pathname}${url.search}`);
}
