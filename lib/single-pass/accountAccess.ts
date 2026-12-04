import crypto from 'node:crypto';
import { localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { sendAttendeeEmail } from '@/lib/emailTransport';
import { SITE_CONTACT } from '@/config/contact';
import { createPasswordResetToken } from './auth';
import { getCustomerCopy35 } from './customerCopy35';
import {
  createCrmBlobJsonIfAbsent,
  getMemberByEmail,
  getOrderById,
  listAllOrderSummaries,
  listCrmBlobPaths,
  normalizeEmail,
  saveMember,
  writeCrmBlobJson,
} from './store';
import type { SinglePassMember } from './types';

const THROTTLE_PREFIX = 'crm/v1/auth-throttle/';
const SITE = () => (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
const emailHash = (email: string) => crypto.createHash('sha256').update(normalizeEmail(email)).digest('hex').slice(0, 32);

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** At most ten wrong passwords every ten minutes for one email. */
const loginBucket = (email: string, now: number) =>
  `${THROTTLE_PREFIX}login/${emailHash(email)}/${Math.floor(now / 600_000)}/`;

export async function loginBlocked(email: string, now = Date.now()): Promise<boolean> {
  return (await listCrmBlobPaths(loginBucket(email, now), 20)).length >= 10;
}

export async function recordLoginFailure(email: string, now = Date.now()): Promise<void> {
  await writeCrmBlobJson(`${loginBucket(email, now)}${crypto.randomBytes(6).toString('hex')}.json`, { at: now });
}

/** Customers who paid a concierge link have orders but no profile yet. */
export async function memberFromOrders(email: string): Promise<SinglePassMember | null> {
  const clean = normalizeEmail(email);
  const found = await getMemberByEmail(clean);
  if (found) return found;
  const summary = (await listAllOrderSummaries()).find((s) => normalizeEmail(s.email) === clean);
  const order = summary ? await getOrderById(summary.id) : null;
  if (!order) return null;
  const nowIso = new Date().toISOString();
  return saveMember({
    id: `mbr_${crypto.randomBytes(6).toString('hex')}`,
    email: clean,
    fullName: order.customer.fullName,
    whatsapp: order.customer.whatsapp,
    age: order.customer.age,
    ...(order.customer.country ? { country: order.customer.country } : {}),
    spokenLanguages: order.customer.spokenLanguages || [],
    orderIds: [order.id],
    createdAt: nowIso,
    updatedAt: nowIso,
  });
}

/** One access email every two minutes; the link only reaches the mailbox of the customer. */
export async function sendAccessEmail(member: SinglePassMember, locale: LocaleCode): Promise<boolean> {
  const now = Date.now();
  const claimed = await createCrmBlobJsonIfAbsent(
    `${THROTTLE_PREFIX}mail/${emailHash(member.email)}/${Math.floor(now / 120_000)}.json`,
    { at: now },
  );
  if (!claimed) return true;
  const c = getCustomerCopy35(locale);
  const token = createPasswordResetToken(member.email, member.passwordHash);
  // After "#", so the token never reaches server logs or analytics.
  const url = `${SITE()}${localePrefix(locale)}/account#reset=${token}`;
  const dir = locale === 'ar' ? ' dir="rtl"' : '';
  const result = await sendAttendeeEmail({
    to: member.email,
    subject: `Nightlife Milan · ${c.resetSubject}`,
    html: `<!doctype html><html lang="${esc(locale)}"${dir}><body style="margin:0;padding:24px;background:#050505;color:#F6F1E7;font-family:Arial,Helvetica,sans-serif;">
<div${dir} style="max-width:600px;margin:0 auto;border:1px solid #2B2720;background:#0B0A09;padding:28px;">
<h1 style="margin:0 0 16px;font-size:24px;">${esc(c.resetSubject)}</h1>
<p style="margin:0 0 22px;font-size:15px;line-height:1.55;color:#EAE3D5;">${esc(c.resetIntro)}</p>
<p style="margin:0 0 22px;"><a href="${esc(url)}" style="display:inline-block;background:#F6F1E7;color:#050505;padding:14px 22px;font-weight:bold;text-decoration:none;">${esc(c.resetCta)}</a></p>
<p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#C2B9AA;">${esc(c.resetExpiry)}</p>
<p style="margin:0;font-size:12px;color:#8E8577;">Nightlife Milan · <span dir="ltr">${esc(SITE_CONTACT.whatsapp.number)}</span></p>
</div></body></html>`,
    text: [c.resetSubject, '', c.resetIntro, '', url, '', c.resetExpiry, '', `Nightlife Milan · ${SITE_CONTACT.whatsapp.number}`].join('\n'),
  });
  return result.outcome === 'sent';
}
