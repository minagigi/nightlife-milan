import type { EmailMessage } from '@/lib/attendeeEmailTypes';
import { localePrefix } from '@/lib/i18n/locales';
import { SITE_CONTACT } from '@/config/contact';
import {
  SINGLE_PASS_FEE_RATE,
  STOREFRONT_VENUE_ID_SET,
  formatEurFromCents,
  isSinglePassMiniGroupOrder,
} from './catalog';
import { formatMinorCurrency } from './currency';
import { getOrderEmailCopy35 } from './emailCopy35';
import {
  formatZeroGuestAddonBadge35,
  getSinglePassCopy,
  getTerrazzaCheckoutUi35,
} from './i18n35';
import type { SinglePassOrder } from './types';

export const STAFF_ACTIVATION_EMAIL = 'staff@nightlifemilan.com';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getOrderFeeInfo(order: SinglePassOrder): { rate: number; isMixed: boolean } {
  const rates = new Set(
    order.items.map((item) =>
      typeof item.feeRate === 'number'
        ? item.feeRate
        : item.venueId === 'terrazza-duomo-21'
          ? 0.2
          : SINGLE_PASS_FEE_RATE,
    ),
  );
  if (rates.size > 1) {
    return {
      rate: typeof order.feeRate === 'number' ? order.feeRate : SINGLE_PASS_FEE_RATE,
      isMixed: true,
    };
  }
  const singleRate =
    rates.size === 1
      ? Array.from(rates)[0]
      : typeof order.feeRate === 'number'
        ? order.feeRate
        : SINGLE_PASS_FEE_RATE;
  return { rate: singleRate, isMixed: false };
}

function resolveOrderHeadcount(order: SinglePassOrder): number {
  if (typeof order.totalHeadcount === 'number' && order.totalHeadcount > 0) {
    return order.totalHeadcount;
  }
  return order.items.reduce(
    (sum, item) => sum + (typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity),
    0,
  );
}

export function buildSinglePassOrderEmail(
  order: SinglePassOrder,
  baseUrl = (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, ''),
): EmailMessage {
  const lp = localePrefix(order.locale);
  const copy = getSinglePassCopy(order.locale);
  const terrazzaUi = getTerrazzaCheckoutUi35(order.locale);
  const strings = getOrderEmailCopy35(order.locale);
  const isRtl = order.locale === 'ar';
  const dirAttr = isRtl ? ' dir="rtl"' : '';
  const alignStart = isRtl ? 'right' : 'left';
  const alignEnd = isRtl ? 'left' : 'right';
  const accountUrl = `${baseUrl}${lp}/account?tab=forgot`;
  const thankYouUrl = `${baseUrl}${lp}/thank-you?order=${encodeURIComponent(order.id)}`;
  const paidCur = (order.presentmentCurrency || 'EUR').toUpperCase();
  const paidStr = formatMinorCurrency(
    order.presentmentTotalMinor ?? order.totalCents,
    paidCur,
    order.locale,
  );
  const eurStr = formatEurFromCents(order.totalCents, order.locale);
  const hasTerrazzaDuomo21 = order.items.some((i) => i.venueId === 'terrazza-duomo-21');
  const hasCapodannoPass = isSinglePassMiniGroupOrder(order.items);
  const headcount = resolveOrderHeadcount(order);
  const headingLine = `${strings.headingPrefix} ${order.customer.fullName}`.trim();

  const subject = `Nightlife Milan · ${strings.subjectPrefix} #${order.id}`;

  const linesHtml = order.items
    .map((item) => {
      const paxCount = typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity;
      const guestWord = paxCount === 1 ? strings.guestSingular : strings.guestPlural;
      const paxLabel =
        paxCount > 0
          ? `${paxCount} ${guestWord}`
          : formatZeroGuestAddonBadge35(order.locale, item.venueId, item.category);
      return `<tr>
          <td style="padding:10px 8px;border-bottom:1px solid #222;text-align:${alignStart};color:#F6F1E7;">
            <strong>${escapeHtml(item.venueName)}</strong><br/>
            <span style="color:#C2B9AA;font-size:13px;">${escapeHtml(item.title)} x ${item.quantity} (${escapeHtml(paxLabel)})${item.dietaryChoice ? ` · ${escapeHtml(item.dietaryChoice)}` : ''}</span>
          </td>
          <td style="padding:10px 8px;border-bottom:1px solid #222;text-align:${alignEnd};color:#F6F1E7;white-space:nowrap;">
            ${escapeHtml(formatEurFromCents(item.lineBaseCents, order.locale))}
          </td>
        </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="${escapeHtml(order.locale)}"${dirAttr}>
<body style="margin:0;padding:24px;background:#050505;color:#F6F1E7;font-family:Arial,Helvetica,sans-serif;">
  <div${dirAttr} style="max-width:600px;margin:0 auto;border:1px solid #2B2720;background:#0B0A09;padding:28px;">
    <p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#EAE3D5;">
      ${escapeHtml(strings.eyebrow)}
    </p>
    <h1 style="margin:0 0 16px;font-size:24px;color:#F6F1E7;">
      ${escapeHtml(headingLine)}
    </h1>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.55;color:#EAE3D5;">
      ${escapeHtml(strings.mandateIntro)}
    </p>
    ${
      hasTerrazzaDuomo21
        ? `<div style="background:#17130D;border-left:3px solid #D4AF37;padding:12px 14px;margin-bottom:18px;font-size:13px;line-height:1.55;color:#F6F1E7;">
      <strong>${escapeHtml(terrazzaUi.confirmationRefundNotice)}</strong><br/>
      <span style="color:#C2B9AA;display:block;margin-top:6px;">${escapeHtml(terrazzaUi.entryCheckpointNotice)}</span>
    </div>`
        : ''
    }
    <div style="background:#141210;border:1px solid #2B2720;padding:14px 16px;margin-bottom:20px;font-size:14px;line-height:1.6;">
      <div><strong>${escapeHtml(copy.orderIdLabel)}:</strong> <span dir="ltr">${escapeHtml(order.id)}</span></div>
      <div><strong>PIN:</strong> <span dir="ltr">${escapeHtml(order.accessPin)}</span></div>
      <div><strong>${escapeHtml(strings.guestLabel)}:</strong> ${escapeHtml(order.customer.fullName)}</div>
      <div><strong>${escapeHtml(strings.guestsCountLabel)}:</strong> ${headcount}</div>
      <div><strong>Email:</strong> <span dir="ltr">${escapeHtml(order.customer.email)}</span></div>
      <div><strong>WhatsApp / Tel:</strong> <span dir="ltr">${escapeHtml(order.customer.whatsapp)}</span></div>
      ${
        order.customer.dietaryNotes
          ? `<div><strong>${escapeHtml(strings.allergiesLabel)}:</strong> ${escapeHtml(order.customer.dietaryNotes)}</div>`
          : ''
      }
    </div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:14px;">
      <thead>
        <tr>
          <th style="text-align:${alignStart};padding:8px;border-bottom:1px solid #333;color:#8E8577;">${escapeHtml(strings.colPackage)}</th>
          <th style="text-align:${alignEnd};padding:8px;border-bottom:1px solid #333;color:#8E8577;">${escapeHtml(strings.colVenuePrice)}</th>
        </tr>
      </thead>
      <tbody>${linesHtml}</tbody>
      <tfoot>
        <tr>
          <td style="padding:10px 8px;border-top:1px solid #333;color:#C2B9AA;">${escapeHtml(strings.venuePriceLabel)}</td>
          <td style="padding:10px 8px;border-top:1px solid #333;text-align:${alignEnd};color:#EAE3D5;white-space:nowrap;">${escapeHtml(formatEurFromCents(order.subtotalBaseCents, order.locale))}</td>
        </tr>
        <tr>
          <td style="padding:10px 8px;color:#C2B9AA;">${escapeHtml(strings.bookingFeeLabel)}</td>
          <td style="padding:10px 8px;text-align:${alignEnd};color:#EAE3D5;white-space:nowrap;">${escapeHtml(formatEurFromCents(order.feeCents, order.locale))}</td>
        </tr>
        <tr>
          <td style="padding:12px 8px;border-top:1px solid #444;font-weight:bold;color:#F6F1E7;">${escapeHtml(strings.totalLabel)} (EUR)</td>
          <td style="padding:12px 8px;border-top:1px solid #444;text-align:${alignEnd};font-weight:bold;color:#F6F1E7;white-space:nowrap;">${escapeHtml(eurStr)}</td>
        </tr>
        ${
          paidCur !== 'EUR'
            ? `<tr>
          <td style="padding:8px;color:#C9A84C;font-weight:bold;">${escapeHtml(strings.chargedInLabel)} (${escapeHtml(paidCur)})</td>
          <td style="padding:8px;text-align:${alignEnd};color:#C9A84C;font-weight:bold;">${escapeHtml(paidStr)} (FX 1 EUR = ${order.fxRate?.toFixed(4)})</td>
        </tr>`
            : ''
        }
      </tfoot>
    </table>
    ${
      hasCapodannoPass
        ? `<div style="background:#141210;border-left:3px solid #25D366;padding:12px 14px;margin-bottom:22px;font-size:13px;line-height:1.5;color:#EAE3D5;">
      ${escapeHtml(copy.miniGroupNoticeBody)}
    </div>`
        : ''
    }
    <p style="margin:0 0 18px;">
      <a href="${escapeHtml(thankYouUrl)}" style="display:inline-block;background:#F6F1E7;color:#050505;padding:12px 20px;font-weight:bold;text-decoration:none;text-transform:uppercase;font-size:12px;letter-spacing:1px;margin-right:10px;">
        ${escapeHtml(strings.voucherLabel)}
      </a>
      <a href="${escapeHtml(accountUrl)}" style="display:inline-block;border:1px solid #F6F1E7;color:#F6F1E7;padding:11px 18px;font-weight:bold;text-decoration:none;text-transform:uppercase;font-size:12px;letter-spacing:1px;">
        ${escapeHtml(strings.reservedAreaLabel)}
      </a>
    </p>
    <p style="margin:0 0 10px;font-size:12px;color:#8E8577;">
      Concierge 24/7: <span dir="ltr">${escapeHtml(SITE_CONTACT.whatsapp.number)}</span> · <span dir="ltr">www.nightlifemilan.com</span>
    </p>
    <p style="margin:0;font-size:11px;line-height:1.45;color:#6E675C;border-top:1px solid #222;padding-top:10px;">
      Nightlife Milan · <span dir="ltr">${escapeHtml(baseUrl)}</span> · ${escapeHtml(strings.termsLinkLabel)}: <span dir="ltr">${escapeHtml(`${baseUrl}${lp}/terms`)}</span>
    </p>
  </div>
</body>
</html>`;

  const text = [
    `${strings.eyebrow} · ${order.id}`,
    headingLine,
    strings.mandateIntro,
    '',
    `${copy.orderIdLabel}: ${order.id}`,
    `PIN: ${order.accessPin}`,
    ...(hasTerrazzaDuomo21 ? ['', terrazzaUi.confirmationRefundNotice, terrazzaUi.entryCheckpointNotice, ''] : []),
    `${strings.guestLabel}: ${order.customer.fullName} (${order.customer.whatsapp}, ${order.customer.email})`,
    `${strings.guestsCountLabel}: ${headcount}`,
    ...(order.customer.dietaryNotes ? [`${strings.allergiesLabel}: ${order.customer.dietaryNotes}`] : []),
    ...order.items.map((i) => {
      const paxCount = typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity;
      const guestWord = paxCount === 1 ? strings.guestSingular : strings.guestPlural;
      const paxLabel =
        paxCount > 0
          ? `${paxCount} ${guestWord}`
          : formatZeroGuestAddonBadge35(order.locale, i.venueId, i.category);
      return `- ${i.venueName}: ${i.title} x${i.quantity} (${paxLabel})${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''} = ${formatEurFromCents(i.lineBaseCents, order.locale)}`;
    }),
    `${strings.venuePriceLabel}: ${formatEurFromCents(order.subtotalBaseCents, order.locale)}`,
    `${strings.bookingFeeLabel}: ${formatEurFromCents(order.feeCents, order.locale)}`,
    `${strings.totalLabel} (EUR): ${eurStr}`,
    ...(paidCur !== 'EUR' ? [`${strings.chargedInLabel} (${paidCur}): ${paidStr} (1 EUR = ${order.fxRate})`] : []),
    ...(hasCapodannoPass ? ['', copy.miniGroupNoticeBody] : []),
    '',
    `${strings.voucherLabel}: ${thankYouUrl}`,
    `${strings.reservedAreaLabel}: ${accountUrl}`,
    `Concierge 24/7: ${SITE_CONTACT.whatsapp.number} · www.nightlifemilan.com`,
    `Nightlife Milan · ${baseUrl} · ${strings.termsLinkLabel}: ${baseUrl}${lp}/terms`,
  ].join('\n');

  return {
    to: order.customer.email,
    subject,
    html,
    text,
    idempotencyKey: `nlm-sp-confirm-${order.id}`,
  };
}

export function buildStaffActivationEmail(
  order: SinglePassOrder,
  baseUrl = (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, ''),
): EmailMessage {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const headcount = resolveOrderHeadcount(order);
  const feeInfo = getOrderFeeInfo(order);
  const feePct = Math.round(feeInfo.rate * 100);
  const netVenueStr = formatEurFromCents(order.subtotalBaseCents, 'it');
  const feeEurStr = formatEurFromCents(order.feeCents, 'it');
  const totalEurStr = formatEurFromCents(order.totalCents, 'it');
  const paidCur = (order.presentmentCurrency || 'EUR').toUpperCase();
  const paidCurStr = formatMinorCurrency(
    order.presentmentTotalMinor ?? order.totalCents,
    paidCur,
    'it',
  );
  const crmUrl = `${cleanBase}/it/crm/single-pass`;

  const isPureTerrazza =
    order.items.length > 0 && order.items.every((i) => i.venueId === 'terrazza-duomo-21');

  if (isPureTerrazza) {
    const mainChoices = order.items
      .filter((i) => i.dietaryChoice)
      .map((i) => `${i.quantity}x ${i.dietaryChoice} (${i.title})`);

    const subject = `[ATTIVAZIONE CAPODANNO] Terrazza Duomo 21 / MA.RE · #${order.id} · ${order.customer.fullName} (${headcount} pax · Netto ${netVenueStr})`;

    const rowsHtml = order.items
      .map((item) => {
        const paxCount = typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity;
        const itemFeePct = Math.round((item.feeRate ?? feeInfo.rate) * 100);
        return `<tr>
        <td style="padding:8px;border-bottom:1px solid #2A2620;color:#F6F1E7;">
          <strong>${escapeHtml(item.title)}</strong><br/>
          <span style="font-size:12px;color:#C2B9AA;">SKU: ${escapeHtml(item.skuId)} · Orario: ${escapeHtml(item.arrivalTime)}${item.dietaryChoice ? ` · Secondo: ${escapeHtml(item.dietaryChoice)}` : ''}</span>
        </td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:center;color:#F6F1E7;">${item.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:center;color:#F6F1E7;">${paxCount > 0 ? `${paxCount} pax` : item.venueId === 'aprica-world-winter-week' ? 'Supplemento Aprica' : item.category === 'vip-table-full' && item.venueId !== 'terrazza-duomo-21' ? 'Tavolo VIP privato' : 'Tavolo add-on'}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#D4AF37;">${escapeHtml(formatEurFromCents(item.lineBaseCents, 'it'))}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#C2B9AA;">+${itemFeePct}% (${escapeHtml(formatEurFromCents(item.lineFeeCents, 'it'))})</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#F6F1E7;">${escapeHtml(formatEurFromCents(item.lineTotalCents, 'it'))}</td>
      </tr>`;
      })
      .join('');

    const html = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#050505;color:#F6F1E7;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:680px;margin:0 auto;border:1px solid #3A3224;background:#0B0A09;padding:28px;">
    <p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D4AF37;">
      NIGHTLIFE MILAN OPS · ATTIVAZIONE PRENOTAZIONE TERRAZZA DUOMO 21 / MA.RE
    </p>
    <h1 style="margin:0 0 14px;font-size:22px;color:#F6F1E7;">
      Nuovo ordine pagato #${escapeHtml(order.id)} (${headcount} pax)
    </h1>
    <p style="margin:0 0 18px;font-size:14px;line-height:1.5;color:#C2B9AA;">
      Verificare subito disponibilità con il referente Terrazza Duomo 21 / MA.RE, bloccare i posti con il locale e predisporre il bonifico della tariffa netta. In caso di indisponibilità, procedere a rimborso integrale del cliente.
    </p>

    <div style="background:#17130D;border:1px solid #D4AF37;padding:16px;margin-bottom:18px;font-size:14px;line-height:1.7;">
      <div style="font-size:16px;color:#D4AF37;"><strong>NETTO DA BONIFICARE AL LOCALE: ${escapeHtml(netVenueStr)}</strong></div>
      <div><strong>Commissione Nightlife Milan (${feeInfo.isMixed ? 'mista' : `${feePct}%`}):</strong> ${escapeHtml(feeEurStr)}</div>
      <div><strong>Totale incassato dal cliente (EUR):</strong> ${escapeHtml(totalEurStr)}${paidCur !== 'EUR' ? ` (${escapeHtml(paidCurStr)} ${escapeHtml(paidCur)})` : ''}</div>
    </div>

    <div style="background:#141210;border:1px solid #2B2720;padding:14px 16px;margin-bottom:18px;font-size:13px;line-height:1.65;">
      <div><strong>Cliente:</strong> ${escapeHtml(order.customer.fullName)} (Età: ${order.customer.age}${order.customer.country ? `, ${escapeHtml(order.customer.country)}` : ''})</div>
      <div><strong>Email:</strong> ${escapeHtml(order.customer.email)}</div>
      <div><strong>WhatsApp / Tel:</strong> ${escapeHtml(order.customer.whatsapp)}</div>
      <div><strong>Lingua ordine / parlate:</strong> ${escapeHtml(order.locale.toUpperCase())} · ${escapeHtml(order.customer.spokenLanguages.join(', '))}</div>
      <div><strong>Ospiti totali (pax):</strong> ${headcount}</div>
      <div><strong>Scelta secondo piatto (1° piano):</strong> ${escapeHtml(mainChoices.length > 0 ? mainChoices.join(' | ') : 'Non applicabile (nessuna cena placé 1° piano)')}</div>
      <div><strong>Allergie / Intolleranze (entro 28 dic):</strong> ${escapeHtml(order.customer.dietaryNotes || 'Non indicate')}</div>
      <div><strong>PIN ordine / ID pagamento:</strong> ${escapeHtml(order.accessPin)} · ${escapeHtml(order.stripePaymentIntentId || 'n/d')}</div>
    </div>

    <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:13px;">
      <thead>
        <tr>
          <th style="text-align:left;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Formula / Piano</th>
          <th style="text-align:center;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Qta</th>
          <th style="text-align:center;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Pax</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Netto Locale</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Fee</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Totale</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <p style="margin:0;">
      <a href="${escapeHtml(crmUrl)}" style="display:inline-block;background:#D4AF37;color:#050505;padding:10px 18px;font-weight:bold;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">
        Apri CRM Ordini Nightlife Milan
      </a>
    </p>
  </div>
</body>
</html>`;

    const text = [
      `ATTIVAZIONE PRENOTAZIONE TERRAZZA DUOMO 21 / MA.RE`,
      `Ordine: ${order.id} | PIN: ${order.accessPin} | Payment ID: ${order.stripePaymentIntentId || 'n/d'}`,
      `Cliente: ${order.customer.fullName} | Email: ${order.customer.email} | WhatsApp: ${order.customer.whatsapp}`,
      `Ospiti totali: ${headcount} pax | Lingua: ${order.locale.toUpperCase()}`,
      `Scelta secondo (1° piano): ${mainChoices.length > 0 ? mainChoices.join(' | ') : 'n/a'}`,
      `Allergie / Intolleranze (entro 28/12): ${order.customer.dietaryNotes || 'Non indicate'}`,
      '',
      'DETTAGLIO PACCHETTI:',
      ...order.items.map((i) => {
        const paxCount = typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity;
        return `- ${i.title} x${i.quantity} (${paxCount > 0 ? `${paxCount} pax` : 'Tavolo add-on'})${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''} | Netto locale: ${formatEurFromCents(i.lineBaseCents, 'it')} | Fee: ${formatEurFromCents(i.lineFeeCents, 'it')} | Totale: ${formatEurFromCents(i.lineTotalCents, 'it')}`;
      }),
      '',
      `NETTO DA BONIFICARE AL LOCALE: ${netVenueStr}`,
      `COMMISSIONE NIGHTLIFE MILAN (${feeInfo.isMixed ? 'mista' : `${feePct}%`}): ${feeEurStr}`,
      `TOTALE INCASSATO CLIENTE (EUR): ${totalEurStr}${paidCur !== 'EUR' ? ` (${paidCurStr} ${paidCur})` : ''}`,
      `CRM: ${crmUrl}`,
    ].join('\n');

    return {
      to: STAFF_ACTIVATION_EMAIL,
      subject,
      html,
      text,
      idempotencyKey: `nlm-sp-staff-${order.id}`,
    };
  }

  const hasSinglePassItems = order.items.some(
    (i) => i.channel === 'single-pass' || (!i.channel && STOREFRONT_VENUE_ID_SET.has(i.venueId)),
  );
  const hasVenueChannelItems = order.items.some((i) => i.channel === 'venue');
  const orderTags: string[] = [];
  if (hasSinglePassItems) orderTags.push('SINGLE PASS DA SOLI');
  if (order.items.some((i) => i.channel !== 'single-pass' && (i.lineFeeCents > 0 || (i.feeRate ?? 0) > 0))) {
    orderTags.push(`CONCIERGE +${feePct}%`);
  }
  if (order.items.some((i) => i.channel !== 'single-pass' && i.lineFeeCents === 0 && (i.feeRate ?? 0) === 0)) {
    orderTags.push('PARTNER 0%');
  }
  if (orderTags.length === 0) {
    orderTags.push(order.feeCents > 0 ? `CONCIERGE +${feePct}%` : 'PARTNER 0%');
  }
  const tagLabel = orderTags.join(' + ');
  const venueNames = Array.from(new Set(order.items.map((i) => i.venueName))).join(' / ') || 'Nightlife Milan';
  const dietaryChoices = order.items
    .filter((i) => i.dietaryChoice)
    .map((i) => `${i.venueName}: ${i.quantity}x ${i.dietaryChoice} (${i.title})`);

  const subject = `[${tagLabel}] ${venueNames} · #${order.id} · ${order.customer.fullName} (${headcount} pax · Netto ${netVenueStr})`;

  const rowsHtml = order.items
    .map((item) => {
      const paxCount = typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity;
      const itemFeePct = Math.round((item.feeRate ?? (item.lineBaseCents > 0 ? item.lineFeeCents / item.lineBaseCents : feeInfo.rate)) * 100);
      const itemChannelLabel =
        item.channel === 'single-pass'
          ? 'Single Pass da soli'
          : itemFeePct === 0
            ? 'Partner diretto 0%'
            : hasVenueChannelItems || item.channel === 'venue'
              ? `Concierge +${itemFeePct}%`
              : `Canale standard +${itemFeePct}%`;
      return `<tr>
        <td style="padding:8px;border-bottom:1px solid #2A2620;color:#F6F1E7;">
          <strong>${escapeHtml(item.venueName)} · ${escapeHtml(item.title)}</strong><br/>
          <span style="font-size:12px;color:#C2B9AA;">${escapeHtml(itemChannelLabel)} · SKU: ${escapeHtml(item.skuId)} · Orario: ${escapeHtml(item.arrivalTime)}${item.dietaryChoice ? ` · Menù: ${escapeHtml(item.dietaryChoice)}` : ''}</span>
        </td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:center;color:#F6F1E7;">${item.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:center;color:#F6F1E7;">${paxCount > 0 ? `${paxCount} pax` : item.venueId === 'aprica-world-winter-week' ? 'Supplemento Aprica' : item.category === 'vip-table-full' && item.venueId !== 'terrazza-duomo-21' ? 'Tavolo VIP privato' : 'Tavolo add-on'}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#D4AF37;">${escapeHtml(formatEurFromCents(item.lineBaseCents, 'it'))}</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#C2B9AA;">+${itemFeePct}% (${escapeHtml(formatEurFromCents(item.lineFeeCents, 'it'))})</td>
        <td style="padding:8px;border-bottom:1px solid #2A2620;text-align:right;color:#F6F1E7;">${escapeHtml(formatEurFromCents(item.lineTotalCents, 'it'))}</td>
      </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#050505;color:#F6F1E7;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:680px;margin:0 auto;border:1px solid #3A3224;background:#0B0A09;padding:28px;">
    <p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D4AF37;">
      NIGHTLIFE MILAN OPS · [${escapeHtml(tagLabel)}] ATTIVAZIONE ORDINE
    </p>
    <h1 style="margin:0 0 14px;font-size:22px;color:#F6F1E7;">
      Nuovo ordine pagato #${escapeHtml(order.id)} · ${escapeHtml(venueNames)} (${headcount} pax)
    </h1>
    <p style="margin:0 0 18px;font-size:14px;line-height:1.5;color:#C2B9AA;">
      Ordine online confermato e saldato. Registrare gli ospiti in lista / tavolo NIGHTLIFE MILAN presso ${escapeHtml(venueNames)}${hasSinglePassItems ? ' e gestire l’inserimento nel mini-gruppo WhatsApp Single Pass dal 20 dicembre 2026' : ''}.
    </p>

    <div style="background:#17130D;border:1px solid #D4AF37;padding:16px;margin-bottom:18px;font-size:14px;line-height:1.7;">
      <div style="font-size:16px;color:#D4AF37;"><strong>NETTO DA BONIFICARE AL LOCALE: ${escapeHtml(netVenueStr)}</strong></div>
      <div><strong>Commissione Nightlife Milan (${feeInfo.isMixed ? 'mista' : `${feePct}%`}):</strong> ${escapeHtml(feeEurStr)}</div>
      <div><strong>Totale incassato dal cliente (EUR):</strong> ${escapeHtml(totalEurStr)}${paidCur !== 'EUR' ? ` (${escapeHtml(paidCurStr)} ${escapeHtml(paidCur)})` : ''}</div>
    </div>

    <div style="background:#141210;border:1px solid #2B2720;padding:14px 16px;margin-bottom:18px;font-size:13px;line-height:1.65;">
      <div><strong>Canale / Tipo ordine:</strong> [${escapeHtml(tagLabel)}]</div>
      <div><strong>Cliente:</strong> ${escapeHtml(order.customer.fullName)} (Età: ${order.customer.age}${order.customer.country ? `, ${escapeHtml(order.customer.country)}` : ''})</div>
      <div><strong>Email:</strong> ${escapeHtml(order.customer.email)}</div>
      <div><strong>WhatsApp / Tel:</strong> ${escapeHtml(order.customer.whatsapp)}</div>
      <div><strong>Lingua ordine / parlate:</strong> ${escapeHtml(order.locale.toUpperCase())} · ${escapeHtml(order.customer.spokenLanguages.join(', '))}</div>
      <div><strong>Ospiti totali (pax):</strong> ${headcount}</div>
      ${dietaryChoices.length > 0 ? `<div><strong>Preferenze menù:</strong> ${escapeHtml(dietaryChoices.join(' | '))}</div>` : ''}
      <div><strong>Allergie / Note:</strong> ${escapeHtml(order.customer.dietaryNotes || 'Non indicate')}</div>
      <div><strong>PIN ordine / ID pagamento:</strong> ${escapeHtml(order.accessPin)} · ${escapeHtml(order.stripePaymentIntentId || 'n/d')}</div>
    </div>

    <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:13px;">
      <thead>
        <tr>
          <th style="text-align:left;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Locale / Formula / Canale</th>
          <th style="text-align:center;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Qta</th>
          <th style="text-align:center;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Pax</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Netto Locale</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Fee</th>
          <th style="text-align:right;padding:8px;border-bottom:1px solid #444;color:#8E8577;">Totale</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <p style="margin:0;">
      <a href="${escapeHtml(crmUrl)}" style="display:inline-block;background:#D4AF37;color:#050505;padding:10px 18px;font-weight:bold;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">
        Apri CRM Ordini Nightlife Milan
      </a>
    </p>
  </div>
</body>
</html>`;

  const text = [
    `[${tagLabel}] ATTIVAZIONE ORDINE ${venueNames}`,
    `Ordine: ${order.id} | PIN: ${order.accessPin} | Payment ID: ${order.stripePaymentIntentId || 'n/d'}`,
    `Cliente: ${order.customer.fullName} (Età ${order.customer.age}) | Email: ${order.customer.email} | WhatsApp: ${order.customer.whatsapp}`,
    `Ospiti totali: ${headcount} pax | Lingua: ${order.locale.toUpperCase()}`,
    ...(dietaryChoices.length > 0 ? [`Menù: ${dietaryChoices.join(' | ')}`] : []),
    `Allergie / Note: ${order.customer.dietaryNotes || 'Non indicate'}`,
    '',
    'DETTAGLIO PACCHETTI:',
    ...order.items.map((i) => {
      const paxCount = typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity;
      const itemFeePct = Math.round((i.feeRate ?? (i.lineBaseCents > 0 ? i.lineFeeCents / i.lineBaseCents : feeInfo.rate)) * 100);
      const itemChan = i.channel === 'single-pass' ? 'Single Pass' : itemFeePct === 0 ? 'Partner 0%' : `Concierge +${itemFeePct}%`;
      return `- [${itemChan}] ${i.venueName} · ${i.title} x${i.quantity} (${paxCount > 0 ? `${paxCount} pax` : i.venueId === 'aprica-world-winter-week' ? 'Supplemento Aprica' : i.category === 'vip-table-full' && i.venueId !== 'terrazza-duomo-21' ? 'Tavolo VIP privato' : 'Tavolo add-on'})${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''} | Netto locale: ${formatEurFromCents(i.lineBaseCents, 'it')} | Fee: ${formatEurFromCents(i.lineFeeCents, 'it')} | Totale: ${formatEurFromCents(i.lineTotalCents, 'it')}`;
    }),
    '',
    `NETTO DA BONIFICARE AL LOCALE: ${netVenueStr}`,
    `COMMISSIONE NIGHTLIFE MILAN (${feeInfo.isMixed ? 'mista' : `${feePct}%`}): ${feeEurStr}`,
    `TOTALE INCASSATO CLIENTE (EUR): ${totalEurStr}${paidCur !== 'EUR' ? ` (${paidCurStr} ${paidCur})` : ''}`,
    `CRM: ${crmUrl}`,
  ].join('\n');

  return {
    to: STAFF_ACTIVATION_EMAIL,
    subject,
    html,
    text,
    idempotencyKey: `nlm-sp-staff-${order.id}`,
  };
}
