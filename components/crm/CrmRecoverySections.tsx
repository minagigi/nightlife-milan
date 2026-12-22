import Link from 'next/link';
import {
  Ban,
  Clock,
  Mail,
  MessageCircle,
  PauseCircle,
  PlayCircle,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  RECOVERY_STEPS,
  UNRECOVERABLE_REASON_META,
  type AbandonedRecoveryStateDoc,
  type ClassifiedAbandonedEntry,
  type EcommerceRecoveryClassification,
  type UnrecoverableReason,
} from '@/lib/crmAbandonedRecovery';
import { formatEurFromCents } from '@/lib/single-pass/catalog';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import {
  markCheckoutUnrecoverableAction,
  runAbandonedRecoveryNowAction,
  toggleRecoveryFlowPauseAction,
} from '@/app/(crm)/[locale]/crm/actions';

function fmtDateTime(value: string | null | undefined): string {
  if (!value) return '-';
  try {
    return new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value));
  } catch {
    return value.slice(0, 16).replace('T', ' ');
  }
}

/** Esito di un canale del recupero in parole (mai il codice interno). */
function outcomeLabel(value: string | null | undefined): string {
  if (!value) return 'non inviato';
  if (value === 'sent') return 'inviato';
  if (value === 'queued') return 'in coda';
  if (value === 'dry_run') return 'prova senza invio';
  if (value === 'failed') return 'non riuscito';
  if (value === 'skipped_no_channel') return 'recapito mancante';
  if (value === 'skipped_opted_out') return 'cliente disiscritto';
  if (value === 'skipped_concierge_15m') return 'seguito dal Concierge';
  if (value === 'skipped_window') return 'rinviato alla fascia diurna';
  if (value === 'skipped_catchup') return 'saltato perché superato';
  if (value === 'skipped_by_bot') return 'non inviato dal Concierge';
  if (value.startsWith('skipped')) return 'saltato';
  if (value.startsWith('failed')) return 'non riuscito, chiuso';
  return 'altro esito';
}

function fmtRemainingWindow(hours: number): string {
  if (hours <= 0) return 'Scaduta';
  const days = Math.floor(hours / 24);
  const remH = Math.floor(hours % 24);
  if (days > 0) return `${days}g ${remH}h rimasti su 7gg`;
  return `${Math.max(1, remH)}h rimaste su 7gg`;
}

const ORDERED_UNRECOVERABLE_REASONS: readonly UnrecoverableReason[] = [
  'missing_contact',
  'already_converted',
  'superseded_duplicate',
  'past_event',
  'window_7d_expired',
  'technical_test',
  'cancelled_or_opted_out',
  'do_not_contact',
  'suspected_abuse',
] as const;

export function CrmUnrecoverableBreakdownPanel({
  recovery,
  crmPath,
  activeSub,
  channelFilter,
  venueFilter,
  query,
}: {
  recovery: EcommerceRecoveryClassification;
  crmPath: string;
  activeSub: string;
  channelFilter: string;
  venueFilter: string;
  query: string;
}) {
  const m = recovery.metrics;
  const makeHref = (subVal: string) => {
    const sp = new URLSearchParams();
    sp.set('vista', 'unrecoverable');
    if (subVal && subVal !== 'all') sp.set('sub', subVal);
    if (channelFilter !== 'all') sp.set('channel', channelFilter);
    if (venueFilter !== 'all') sp.set('venue', venueFilter);
    if (query) sp.set('q', query);
    return `${crmPath}?${sp.toString()}`;
  };

  return (
    <section
      data-unrecoverable-section="true"
      className="border border-zinc-400/30 bg-zinc-900/55 p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-zinc-300 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505]">
              <Ban className="h-3.5 w-3.5" aria-hidden="true" />
              Sezione Separata · Non Recuperabili
            </span>
            <span className="font-mono text-xs text-white/70">
              Esclusi dal recupero automatico 7gg e dai numeri recuperabili
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
            Pagamenti Avviati &amp; Carrelli Non Recuperabili: {m.unrecoverableCount} record (
            {formatEurFromCents(m.unrecoverableCents, 'it')})
          </h2>
          <p className="mt-1 text-xs text-white/65">
            {m.unrecoverableCheckoutsCount} pagamenti avviati non saldati + {m.unrecoverableCartsCount}{' '}
            carrelli prima del pagamento usciti dal perimetro recuperabile (nessun recapito, cliente già
            pagante, tentativo duplicato, evento passato, oltre i 7 giorni o prova tecnica).
          </p>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {ORDERED_UNRECOVERABLE_REASONS.map((reason) => {
          const meta = UNRECOVERABLE_REASON_META[reason];
          const stat = recovery.unrecoverableCountsByReason[reason];
          const subKey = `reason_${reason}`;
          const isSelected = activeSub === subKey;
          return (
            <Link
              key={reason}
              href={makeHref(isSelected ? 'all' : subKey)}
              prefetch={false}
              className={`block border p-3 transition ${
                isSelected
                  ? 'border-[#E8C068] bg-[#E8C068]/15'
                  : 'border-white/15 bg-black/35 hover:border-white/40'
              }`}
            >
              <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.badgeCls}`}>
                {meta.shortIt}
              </span>
              <p className="mt-2 font-mono text-xl font-semibold text-white">{stat.count}</p>
              <p className="font-mono text-[11px] text-white/75">
                {formatEurFromCents(stat.totalCents, 'it')}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-white/50">{meta.labelIt}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function CrmRecoveryFlow7dPanel({
  recovery,
  recoveryState,
  locale,
  vista,
  back,
}: {
  recovery: EcommerceRecoveryClassification;
  recoveryState: AbandonedRecoveryStateDoc;
  locale: string;
  vista: string;
  back?: string;
}) {
  const m = recovery.metrics;
  const dueNowCount = recovery.allFlowCandidates.filter((e) => e.isDueNow).length;

  return (
    <section
      data-recovery-flow-section="true"
      className="border border-amber-300/35 bg-amber-950/15 p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-amber-300 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Automazione Attiva · Max 7 Giorni (168h)
            </span>
            <span className="font-mono text-xs text-amber-100/85">
              Email transazionale + WhatsApp Concierge (+39 351 912 7047 · fascia 10:00–19:30)
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
            Recupero dei Pagamenti Abbandonati (Email + WhatsApp · Stop Tassativo al 7° Giorno)
          </h2>
          <p className="mt-1 text-xs text-white/70">
            Uscita automatica istantanea appena il cliente paga su qualsiasi ordine; superati i 7
            giorni senza conversione la richiesta si chiude senza altri messaggi e resta conservata
            solo nell&apos;archivio dati.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form action={runAbandonedRecoveryNowAction}>
            <input type="hidden" name="locale" value={locale} />
            <input type="hidden" name="vista" value={vista} />
            {back ? <input type="hidden" name="back" value={back} /> : null}
            <CrmSubmitButton
              className="inline-flex min-h-[44px] items-center gap-2 bg-amber-300 px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-amber-200"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Esegui recupero ora ({dueNowCount} pronti)
            </CrmSubmitButton>
          </form>
        </div>
      </div>

      {/* 4-Step 7-Day Timeline */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {RECOVERY_STEPS.map((step) => (
          <div key={step.id} className="border border-white/15 bg-black/35 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="bg-[#E8C068] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#050505]">
                Passo {step.index}/4 · {step.shortTagIt}
              </span>
              <span className="font-mono text-[11px] text-white/55">
                {step.minAgeHours}h–{step.maxAgeHours}h
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-white/90">{step.labelIt.replace(/^Step /, 'Passo ')}</p>
            <p className="mt-1 text-[11px] text-white/55">
              {step.index === 1
                ? 'Link 1-clic sessione attiva + metodi Carta, Apple/Google Pay e rate BNPL'
                : step.index === 2
                  ? 'Chiarimenti su tavolo, menù/allergie o bonifico diretto senza commissioni'
                  : step.index === 3
                    ? 'Aggiornamento disponibilità serate/Capodanno e alternative top'
                    : 'Ultimo promemoria cortese al 6° giorno · archiviazione a 168h (7gg)'}
            </p>
          </div>
        ))}
      </div>

      {/* Live Telemetry Bar */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="border border-white/12 bg-white/[0.03] p-3">
          <p className="text-[11px] uppercase tracking-wider text-white/55">Nel Recupero 7gg</p>
          <p className="mt-1 font-mono text-lg font-semibold text-white">
            {m.activeFlowsCount} attivi
            {m.pausedFlowsCount > 0 ? ` · ${m.pausedFlowsCount} in pausa` : ''}
          </p>
        </div>
        <div className="border border-white/12 bg-white/[0.03] p-3">
          <p className="text-[11px] uppercase tracking-wider text-white/55">Valore Recuperabile</p>
          <p className="mt-1 font-mono text-lg font-semibold text-amber-200">
            {formatEurFromCents(m.recoverableCents, 'it')}
          </p>
        </div>
        <div className="border border-white/12 bg-white/[0.03] p-3">
          <p className="text-[11px] uppercase tracking-wider text-white/55">Email di Recupero Inviate</p>
          <p className="mt-1 font-mono text-lg font-semibold text-white">{m.totalEmailsSentCount}</p>
        </div>
        <div className="border border-white/12 bg-white/[0.03] p-3">
          <p className="text-[11px] uppercase tracking-wider text-white/55">WhatsApp di Recupero</p>
          <p className="mt-1 font-mono text-lg font-semibold text-emerald-300">
            {m.totalWhatsappSentOrQueuedCount} invii
          </p>
        </div>
        <div className="border border-emerald-400/25 bg-emerald-950/25 p-3">
          <p className="text-[11px] uppercase tracking-wider text-emerald-200">Ordini Recuperati</p>
          <p className="mt-1 font-mono text-lg font-semibold text-emerald-300">
            {m.recoveredViaFlowCount} ({formatEurFromCents(m.recoveredViaFlowCents, 'it')})
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-white/50">
            Ultimo giro: {fmtDateTime(recoveryState.lastRunAt)}
          </p>
        </div>
      </div>
    </section>
  );
}

export function CrmRowRecoveryStatusBox({
  entry,
}: {
  entry: ClassifiedAbandonedEntry | undefined;
}) {
  if (!entry) return null;

  if (!entry.recoverable && entry.unrecoverableReason) {
    const meta = UNRECOVERABLE_REASON_META[entry.unrecoverableReason];
    return (
      <div className="border border-zinc-400/35 bg-zinc-900/70 p-2.5 text-zinc-100 space-y-1">
        <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.badgeCls}`}>
          NON RECUPERABILE · {meta.shortIt}
        </span>
        <p className="text-[11px] leading-snug text-white/80">{meta.descriptionIt}</p>
        {entry.convertedByOrderId && (
          <p className="font-mono text-[11px] text-emerald-300">
            Ordine pagato collegato: {entry.convertedByOrderId}
          </p>
        )}
        {entry.supersededByTargetKey && (
          <p className="font-mono text-[11px] text-sky-300">
            Sostituito da: {entry.supersededByTargetKey.replace(/^(ord|cart):/, '')}
          </p>
        )}
        {entry.flowState?.manualReason && (
          <p className="text-[11px] text-rose-200">{entry.flowState.manualReason}</p>
        )}
      </div>
    );
  }

  const paused = Boolean(entry.flowState?.paused);
  return (
    <div className="border border-amber-300/40 bg-amber-950/25 p-2.5 text-amber-100 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
            paused ? 'bg-zinc-600 text-white' : 'bg-amber-300 text-[#050505]'
          }`}
        >
          <Clock className="h-3 w-3" aria-hidden="true" />
          {paused ? 'RECUPERO 7GG IN PAUSA' : `RECUPERO 7GG · ${entry.completedStepsCount}/4 PASSI`}
        </span>
        <span className="font-mono text-[10px] text-amber-200/90">
          {fmtRemainingWindow(entry.remainingHoursIn7d)}
        </span>
      </div>

      <div className="flex flex-wrap gap-1">
        {RECOVERY_STEPS.map((s) => {
          const ex = entry.flowState?.steps?.[s.id];
          const sentEmail = ex?.emailOutcome === 'sent' || ex?.emailOutcome === 'dry_run';
          const sentWa =
            ex?.whatsappOutcome === 'sent' ||
            ex?.whatsappOutcome === 'queued' ||
            ex?.whatsappOutcome === 'dry_run';
          const skippedCatchup =
            ex?.emailOutcome === 'skipped_catchup' && ex?.whatsappOutcome === 'skipped_catchup';
          const conciergeDelegated = ex?.whatsappOutcome === 'skipped_concierge_15m';
          const activeDone = sentEmail || sentWa || conciergeDelegated;

          return (
            <span
              key={s.id}
              title={
                ex
                  ? `${s.shortTagIt}: Email ${outcomeLabel(ex.emailOutcome)}, WhatsApp ${outcomeLabel(ex.whatsappOutcome)} (${fmtDateTime(ex.at)})`
                  : `${s.shortTagIt}: non ancora inviato`
              }
              className={`inline-flex items-center gap-1 border px-1.5 py-0.5 font-mono text-[10px] ${
                activeDone
                  ? 'border-emerald-400/50 bg-emerald-950/50 text-emerald-200'
                  : skippedCatchup
                    ? 'border-white/15 bg-white/[0.03] text-white/40 line-through'
                    : 'border-white/15 bg-black/30 text-white/60'
              }`}
            >
              {s.shortTagIt}
              {sentEmail && <Mail className="h-2.5 w-2.5 text-sky-300" aria-hidden="true" />}
              {(sentWa || conciergeDelegated) && (
                <MessageCircle className="h-2.5 w-2.5 text-emerald-300" aria-hidden="true" />
              )}
            </span>
          );
        })}
      </div>

      <p className="text-[11px] text-white/80">
        Canali attivi:{' '}
        <strong className="text-white">
          {[entry.canSendEmail ? 'Email' : null, entry.canSendWhatsapp ? 'WhatsApp' : null]
            .filter(Boolean)
            .join(' + ') || '-'}
        </strong>
      </p>

      {!paused && entry.nextStepSpec && entry.nextStepDueAtIso && (
        <p className="font-mono text-[10px] text-amber-200">
          {entry.isDueNow
            ? `Pronto ora: ${entry.nextStepSpec.shortTagIt}`
            : `Prossimo (${entry.nextStepSpec.shortTagIt}): ${fmtDateTime(entry.nextStepDueAtIso)}`}
        </p>
      )}
      {!paused && !entry.nextStepSpec && entry.completedStepsCount >= 4 && (
        <p className="font-mono text-[10px] text-white/65">
          Tutti i 4 passi inviati · attesa scadenza 7gg
        </p>
      )}
    </div>
  );
}

export function CrmRowRecoveryActions({
  entry,
  locale,
  back,
}: {
  entry: ClassifiedAbandonedEntry | undefined;
  locale: string;
  back?: string;
}) {
  if (!entry) return null;

  if (!entry.recoverable) {
    if (!entry.flowState?.markedUnrecoverable) return null;
    return (
      <form action={markCheckoutUnrecoverableAction}>
        <input type="hidden" name="targetKey" value={entry.targetKey} />
        <input type="hidden" name="mark" value="0" />
        <input type="hidden" name="locale" value={locale} />
        {back ? <input type="hidden" name="back" value={back} /> : null}
        <CrmSubmitButton
          className="inline-flex min-h-[44px] items-center gap-1 border border-amber-300/45 bg-amber-950/30 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200 hover:bg-amber-900/45"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Riporta in Recuperabili
        </CrmSubmitButton>
      </form>
    );
  }

  const paused = Boolean(entry.flowState?.paused);
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <form action={toggleRecoveryFlowPauseAction}>
        <input type="hidden" name="targetKey" value={entry.targetKey} />
        <input type="hidden" name="paused" value={paused ? '0' : '1'} />
        <input type="hidden" name="locale" value={locale} />
        {back ? <input type="hidden" name="back" value={back} /> : null}
        <CrmSubmitButton
          className="inline-flex min-h-[44px] items-center gap-1 border border-white/25 bg-white/[0.06] px-2 text-[10px] font-semibold uppercase tracking-wider text-white/85 hover:bg-white/15"
        >
          {paused ? (
            <>
              <PlayCircle className="h-3 w-3 text-emerald-300" aria-hidden="true" />
              Riprendi recupero
            </>
          ) : (
            <>
              <PauseCircle className="h-3 w-3 text-amber-300" aria-hidden="true" />
              Pausa recupero
            </>
          )}
        </CrmSubmitButton>
      </form>

      <form action={markCheckoutUnrecoverableAction}>
        <input type="hidden" name="targetKey" value={entry.targetKey} />
        <input type="hidden" name="mark" value="1" />
        <input type="hidden" name="locale" value={locale} />
        {back ? <input type="hidden" name="back" value={back} /> : null}
        <CrmSubmitButton
          className="inline-flex min-h-[44px] items-center gap-1 border border-zinc-400/40 bg-zinc-900/60 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-800"
        >
          <Ban className="h-3 w-3" aria-hidden="true" />
          Non Recuperabile
        </CrmSubmitButton>
      </form>
    </div>
  );
}
