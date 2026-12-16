'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  LogOut,
  MessageCircle,
  QrCode,
  ShoppingBag,
} from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import Link from '@/components/LocalizedLink';
import { localePrefix } from '@/lib/i18n/locales';
import {
  SINGLE_PASS_FEE_RATE,
  VENUE_BY_ID,
  formatEurFromCents,
  isSinglePassMiniGroupOrder,
} from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import {
  formatFeeLabel35,
  getCheckoutUxCopy,
  getSinglePassCopy,
  getTerrazzaCheckoutUi35,
} from '@/lib/single-pass/i18n35';
import { getMandateCopy35 } from '@/lib/single-pass/mandateCopy35';
import type { CustomerCopy } from '@/lib/single-pass/customerCopyTypes';
import type { SinglePassOrder } from '@/lib/single-pass/types';
import { cartRowKey, useSinglePassCart } from './SinglePassCartContext';

type MemberView = {
  email: string;
  fullName: string;
  whatsapp: string;
  hasPassword: boolean;
};

function isEmailValid(raw: string): boolean {
  const email = raw.trim();
  return email.length >= 5 && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isWhatsappValid(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 18;
}

type AccountOrderView = Omit<SinglePassOrder, 'documents'> & {
  documents?: Array<{ id: string; filename: string; contentType: string; url: string }>;
};

export default function SinglePassAccountView({
  locale,
  c,
  initialCheckoutState,
  initialOrderId,
  initialSessionId,
  initialTab,
}: {
  locale: string;
  c: CustomerCopy;
  initialCheckoutState?: string;
  initialOrderId?: string;
  initialSessionId?: string;
  initialTab?: 'login' | 'register' | 'lookup' | 'forgot' | 'reset';
}) {
  const { clearCart } = useSinglePassCart();
  const copy = getSinglePassCopy(locale);
  const uxCopy = getCheckoutUxCopy(locale);
  const terrazzaUi = getTerrazzaCheckoutUi35(locale);
  const lp = localePrefix(locale);
  const isIt = locale === 'it';

  const [loading, setLoading] = useState(true);
  const [member, setMember] = useState<MemberView | null>(null);
  const [orders, setOrders] = useState<AccountOrderView[]>([]);
  const [paymentReady, setPaymentReady] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [authTab, setAuthTab] = useState<'login' | 'register' | 'lookup' | 'forgot' | 'reset'>(initialTab || 'login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regAge, setRegAge] = useState('');
  const [regWhatsapp, setRegWhatsapp] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [limited, setLimited] = useState(false);
  const [busy, setBusy] = useState(false);

  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupOrderId, setLookupOrderId] = useState(initialOrderId || '');

  const [payingOrderId, setPayingOrderId] = useState<string | null>(null);

  const clearErr = (k: string) => {
    setFieldErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  };

  const loadAccount = async () => {
    try {
      const res = await fetch('/api/single-pass/me', { cache: 'no-store' });
      if (!res.ok) {
        setMember(null);
        setOrders([]);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        member?: MemberView;
        orders?: AccountOrderView[];
        paymentReady?: boolean;
        limited?: boolean;
      };
      if (data.ok && data.member) {
        setMember(data.member);
        setOrders(data.orders || []);
        setPaymentReady(Boolean(data.paymentReady));
        setLimited(Boolean(data.limited));
      } else {
        setMember(null);
      }
    } catch {
      setMember(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (initialCheckoutState === 'success' && initialOrderId && initialSessionId) {
        try {
          const vRes = await fetch(
            `/api/single-pass/verify?order=${encodeURIComponent(initialOrderId)}&session_id=${encodeURIComponent(initialSessionId)}`,
            { cache: 'no-store' },
          );
          const vData = (await vRes.json()) as { ok?: boolean; status?: string };
          if (vRes.ok && vData.ok && vData.status === 'paid' && active) {
            clearCart({ converted: true });
            setStatusBanner(copy.passStatusPaid);
          }
        } catch {
          // ignore transient network error and fall through to /me
        }
      }
      const fromMail = new URLSearchParams(window.location.hash.slice(1)).get('reset');
      if (fromMail) {
        setResetToken(fromMail);
        setAuthTab('reset');
        window.history.replaceState(null, '', window.location.pathname);
        if (active) setLoading(false);
        return;
      }
      if (active) await loadAccount();
    };
    init();
    return () => {
      active = false;
    };
  }, [initialCheckoutState, initialOrderId, initialSessionId, copy.passStatusPaid, clearCart]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const errs: Record<string, string> = {};
    if (!isEmailValid(loginEmail)) errs.loginEmail = uxCopy.errEmail;
    if (!loginPassword) errs.loginPassword = c.errLogin;
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await fetch('/api/single-pass/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
    });
    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    if (!res.ok || !data?.ok) {
      setErrorMsg(res.status === 429 ? c.tooMany : res.status < 500 ? c.errLogin : c.errGeneric);
      return;
    }
    setFieldErrors({});
    await loadAccount();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const errs: Record<string, string> = {};
    const parsedAge = Number(regAge);
    if (regName.trim().length < 2) errs.regName = uxCopy.errFullName;
    if (!regAge.trim() || !Number.isFinite(parsedAge) || parsedAge < 18 || parsedAge > 99) {
      errs.regAge = parsedAge > 0 && parsedAge < 18 ? uxCopy.errUnder18 : uxCopy.errAgeInvalid;
    }
    if (!isWhatsappValid(regWhatsapp)) errs.regWhatsapp = uxCopy.errWhatsapp;
    if (!isEmailValid(regEmail)) errs.regEmail = uxCopy.errEmail;
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await fetch('/api/single-pass/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: regName.trim(),
        age: parsedAge,
        whatsapp: regWhatsapp.trim(),
        email: regEmail.trim(),
        locale,
      }),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) {
      setErrorMsg(c.errGeneric);
      return;
    }
    setFieldErrors({});
    setStatusBanner(c.registerSent);
    setAuthTab('login');
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const errs: Record<string, string> = {};
    if (!isEmailValid(lookupEmail)) errs.lookupEmail = uxCopy.errEmail;
    if (!lookupOrderId.trim()) errs.lookupOrderId = copy.orderCodeLabel;
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const res = await fetch('/api/single-pass/auth/order-lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: lookupEmail.trim(), orderId: lookupOrderId.trim() }),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) {
      setErrorMsg(c.errOrder);
      return;
    }
    setFieldErrors({});
    await loadAccount();
  };

  const handleLogout = async () => {
    await fetch('/api/single-pass/auth/logout', { method: 'POST' });
    setMember(null);
    setOrders([]);
  };

  const handlePayExistingOrder = async (orderId: string) => {
    setPayingOrderId(orderId);
    window.location.assign(`${lp}/checkout?order=${encodeURIComponent(orderId)}`);
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isEmailValid(loginEmail)) return setFieldErrors({ loginEmail: uxCopy.errEmail });
    setFieldErrors({});
    setBusy(true);
    try {
      const res = await fetch('/api/single-pass/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), locale }),
      });
      if (!res.ok) return setErrorMsg(c.errGeneric);
      setStatusBanner(c.linkSent);
      setAuthTab('login');
    } catch {
      setErrorMsg(c.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (newPassword.trim().length < 8) return setFieldErrors({ newPassword: c.errPassword });
    setFieldErrors({});
    setBusy(true);
    try {
      const res = await fetch('/api/single-pass/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, password: newPassword.trim() }),
      });
      if (!res.ok) {
        setErrorMsg(res.status === 401 ? c.linkExpired : c.errGeneric);
        if (res.status === 401) setAuthTab('forgot');
        return;
      }
      setNewPassword('');
      setResetToken('');
      setAuthTab('login');
      setStatusBanner(c.passwordSaved);
      await loadAccount();
    } catch {
      setErrorMsg(c.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const openTab = (tab: 'login' | 'register' | 'lookup' | 'forgot') => {
    setAuthTab(tab);
    setFieldErrors({});
    setErrorMsg(null);
  };
  const emailField = (
    <div>
      <label htmlFor="acc-login-email" className="block text-sm font-bold">
        Email *
      </label>
      <input
        id="acc-login-email"
        name="email"
        type="email"
        autoComplete={authTab === 'login' ? 'username' : 'email'}
        spellCheck={false}
        enterKeyHint={authTab === 'login' ? 'next' : 'send'}
        dir="ltr"
        value={loginEmail}
        onChange={(e) => {
          setLoginEmail(e.target.value);
          clearErr('loginEmail');
        }}
        aria-invalid={Boolean(fieldErrors.loginEmail)}
        className={`mt-1.5 h-12 w-full px-3 text-base ${
          fieldErrors.loginEmail ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]' : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
        }`}
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-[#0A0A0C]/16 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase text-[#0A0A0C] sm:text-5xl">
            {copy.accountTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[#4F4D48]">{c.tyArea}</p>
        </div>
        {member && (
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A0A0C] bg-[#FFFFFF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-[#FFFFFF]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            {copy.logoutCta}
          </button>
        )}
      </div>

      {statusBanner && (
        <div className="mb-6 flex items-start gap-3 border border-[#15803D] bg-[#FFFFFF] p-4 text-sm font-medium text-[#0A0A0C]">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
          <p>{statusBanner}</p>
        </div>
      )}

      {(errorMsg || Object.keys(fieldErrors).length > 0) && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-sm font-semibold text-[#B91C1C]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            {errorMsg && <p>{errorMsg}</p>}
            {Object.values(fieldErrors).map((m, i) => (
              <p key={i}>{m}</p>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="border border-[#0A0A0C]/16 bg-[#FFFFFF] p-12 text-center text-sm font-semibold text-[#4F4D48]">
          {c.loading}
        </div>
      ) : !member ? (
        <div className="mx-auto max-w-xl border border-[#0A0A0C]/18 bg-[#FFFFFF] p-6 text-[#0A0A0C] sm:p-8">
          {authTab !== 'forgot' && authTab !== 'reset' && (
          <div className="grid grid-cols-3 border-b border-[#0A0A0C]/15 pb-3 text-center text-xs font-bold uppercase">
            <button
              type="button"
              onClick={() => openTab('login')}
              className={`min-h-[44px] py-2.5 transition ${
                authTab === 'login' ? 'bg-[#0A0A0C] text-[#FFFFFF]' : 'text-[#4F4D48] hover:bg-[#EDEBE6]'
              }`}
            >
              {copy.tabLogin}
            </button>
            <button
              type="button"
              onClick={() => openTab('register')}
              className={`min-h-[44px] py-2.5 transition ${
                authTab === 'register'
                  ? 'bg-[#0A0A0C] text-[#FFFFFF]'
                  : 'text-[#4F4D48] hover:bg-[#EDEBE6]'
              }`}
            >
              {copy.tabRegister}
            </button>
            <button
              type="button"
              onClick={() => openTab('lookup')}
              className={`min-h-[44px] py-2.5 transition ${
                authTab === 'lookup'
                  ? 'bg-[#0A0A0C] text-[#FFFFFF]'
                  : 'text-[#4F4D48] hover:bg-[#EDEBE6]'
              }`}
            >
              {copy.tabOrderLookup}
            </button>
          </div>
          )}

          {authTab === 'login' && (
            <form noValidate onSubmit={handleLogin} className="mt-6 space-y-4">
              {emailField}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="acc-login-pwd" className="text-sm font-bold">
                    Password *
                  </label>
                </div>
                <input
                  id="acc-login-pwd"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    clearErr('loginPassword');
                  }}
                  aria-invalid={Boolean(fieldErrors.loginPassword)}
                  className={`mt-1.5 h-12 w-full px-3 text-base ${
                    fieldErrors.loginPassword
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
                {fieldErrors.loginPassword && (
                  <p className="mt-1 text-sm font-semibold text-[#B91C1C]">
                    {fieldErrors.loginPassword}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[50px] w-full bg-[#050505] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F6F1E7] hover:bg-[#1E1C19]"
              >
                {copy.loginCta}
              </button>
              <button
                type="button"
                onClick={() => openTab('forgot')}
                className="min-h-[44px] text-sm font-bold underline underline-offset-4"
              >
                {c.forgot}
              </button>
            </form>
          )}

          {authTab === 'forgot' && (
            <form noValidate onSubmit={handleForgot} className="space-y-4">
              <p className="text-base leading-relaxed text-[#0A0A0C]">{c.firstAccess}</p>
              {emailField}
              <button
                type="submit"
                disabled={busy}
                className="min-h-[50px] w-full bg-[#050505] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F6F1E7] hover:bg-[#1E1C19] disabled:opacity-60"
              >
                {busy ? c.loading : c.sendLink}
              </button>
              <button
                type="button"
                onClick={() => openTab('login')}
                className="min-h-[44px] text-sm font-bold underline underline-offset-4"
              >
                {c.back}
              </button>
            </form>
          )}

          {authTab === 'reset' && (
            <form noValidate onSubmit={handleReset} className="space-y-4">
              <div>
                <label htmlFor="acc-new-pwd" className="block text-sm font-bold">
                  {c.newPassword} *
                </label>
                <input
                  id="acc-new-pwd"
                  name="new-password"
                  type="password"
                  autoComplete="new-password"
                  enterKeyHint="done"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    clearErr('newPassword');
                  }}
                  aria-invalid={Boolean(fieldErrors.newPassword)}
                  placeholder={uxCopy.passwordPlaceholder}
                  className={`mt-1.5 h-12 w-full px-3 text-base ${
                    fieldErrors.newPassword
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="min-h-[50px] w-full bg-[#050505] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F6F1E7] hover:bg-[#1E1C19] disabled:opacity-60"
              >
                {busy ? c.loading : c.savePassword}
              </button>
            </form>
          )}

          {authTab === 'register' && (
            <form noValidate onSubmit={handleRegister} className="mt-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="acc-reg-name" className="block text-sm font-bold">
                    {copy.formFullName} *
                  </label>
                  <input
                    id="acc-reg-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={regName}
                    onChange={(e) => {
                      setRegName(e.target.value);
                      clearErr('regName');
                    }}
                    aria-invalid={Boolean(fieldErrors.regName)}
                    className={`mt-1.5 h-12 w-full px-3 text-base ${
                      fieldErrors.regName
                        ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                        : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                    }`}
                  />
                  {fieldErrors.regName && (
                    <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{fieldErrors.regName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="acc-reg-age" className="block text-sm font-bold">
                    {copy.formAge} *
                  </label>
                  <input
                    id="acc-reg-age"
                    name="age"
                    type="number"
                    inputMode="numeric"
                    enterKeyHint="next"
                    min={18}
                    max={99}
                    value={regAge}
                    onChange={(e) => {
                      setRegAge(e.target.value);
                      clearErr('regAge');
                    }}
                    aria-invalid={Boolean(fieldErrors.regAge)}
                    placeholder="28"
                    className={`mt-1.5 h-12 w-full px-3 text-base ${
                      fieldErrors.regAge
                        ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                        : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                    }`}
                  />
                  {fieldErrors.regAge && (
                    <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{fieldErrors.regAge}</p>
                  )}
                </div>
              </div>
              <div>
                <label htmlFor="acc-reg-wa" className="block text-sm font-bold">
                  {copy.formWhatsapp} *
                </label>
                <input
                  id="acc-reg-wa"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  dir="ltr"
                  enterKeyHint="next"
                  value={regWhatsapp}
                  onChange={(e) => {
                    setRegWhatsapp(e.target.value);
                    clearErr('regWhatsapp');
                  }}
                  aria-invalid={Boolean(fieldErrors.regWhatsapp)}
                  placeholder={uxCopy.whatsappPlaceholder}
                  className={`mt-1.5 h-12 w-full px-3 text-base ${
                    fieldErrors.regWhatsapp
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
                {fieldErrors.regWhatsapp && (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {fieldErrors.regWhatsapp}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="acc-reg-email" className="block text-sm font-bold">
                  Email *
                </label>
                <input
                  id="acc-reg-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  dir="ltr"
                  enterKeyHint="done"
                  value={regEmail}
                  onChange={(e) => {
                    setRegEmail(e.target.value);
                    clearErr('regEmail');
                  }}
                  aria-invalid={Boolean(fieldErrors.regEmail)}
                  placeholder={uxCopy.emailPlaceholder}
                  className={`mt-1.5 h-12 w-full px-3 text-base ${
                    fieldErrors.regEmail
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
                {fieldErrors.regEmail && (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{fieldErrors.regEmail}</p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[50px] w-full bg-[#050505] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F6F1E7] hover:bg-[#1E1C19]"
              >
                {copy.registerCta}
              </button>
            </form>
          )}

          {authTab === 'lookup' && (
            <form noValidate onSubmit={handleLookup} className="mt-6 space-y-4">
              <div>
                <label htmlFor="acc-lookup-email" className="block text-sm font-bold">
                  Email *
                </label>
                <input
                  id="acc-lookup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  dir="ltr"
                  enterKeyHint="next"
                  value={lookupEmail}
                  onChange={(e) => {
                    setLookupEmail(e.target.value);
                    clearErr('lookupEmail');
                  }}
                  aria-invalid={Boolean(fieldErrors.lookupEmail)}
                  className={`mt-1.5 h-12 w-full px-3 text-base ${
                    fieldErrors.lookupEmail
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
                {fieldErrors.lookupEmail && (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {fieldErrors.lookupEmail}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="acc-lookup-id" className="block text-sm font-bold">
                  {copy.orderCodeLabel} *
                </label>
                <input
                  id="acc-lookup-id"
                  name="orderId"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  value={lookupOrderId}
                  onChange={(e) => {
                    setLookupOrderId(e.target.value);
                    clearErr('lookupOrderId');
                  }}
                  aria-invalid={Boolean(fieldErrors.lookupOrderId)}
                  placeholder="NLM-SP-2026..."
                  className={`mt-1.5 h-12 w-full px-3 text-base uppercase ${
                    fieldErrors.lookupOrderId
                      ? 'border-2 border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border border-[#0A0A0C]/30 bg-[#FFFFFF]'
                  }`}
                />
                {fieldErrors.lookupOrderId && (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {fieldErrors.lookupOrderId}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[50px] w-full bg-[#050505] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F6F1E7] hover:bg-[#1E1C19]"
              >
                {copy.lookupCta}
              </button>
            </form>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          <section className="border border-[#0A0A0C]/16 bg-[#FFFFFF] p-6 text-[#0A0A0C] sm:p-8">
            <p className="text-lg font-bold">{member.fullName}</p>
            <p className="mt-1 break-words text-sm text-[#4F4D48]" dir="ltr">
              {member.email} · {member.whatsapp}
            </p>
            {limited && (
              <p className="mt-4 text-sm leading-relaxed text-[#0A0A0C]">
                {c.limited}{' '}
                <button
                  type="button"
                  className="font-bold underline underline-offset-4"
                  onClick={() => {
                    setLoginEmail(member.email);
                    setMember(null);
                    openTab('login');
                  }}
                >
                  {copy.loginCta}
                </button>
              </p>
            )}
            <p
              data-account-change-notice="true"
              className="mt-5 border border-[#0A0A0C]/20 bg-[#EDEBE6] p-4 text-sm font-semibold leading-relaxed"
            >
              {c.changeNotice}{' '}
              <a className="underline" href={`mailto:${SITE_CONTACT.email}`} dir="ltr">
                {SITE_CONTACT.email}
              </a>{' '}
              ·{' '}
              <a className="underline" href={SITE_CONTACT.whatsapp.link} target="_blank" rel="noopener noreferrer" dir="ltr">
                WhatsApp {SITE_CONTACT.whatsapp.number}
              </a>
            </p>
            {orders.some((o) => isSinglePassMiniGroupOrder(o.items)) && (
              <div className="mt-5">
                <p className="text-sm font-bold">{copy.miniGroupHeading}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#4F4D48]">
                  {orders.some((o) => o.whatsappGroupInviteUrl) ? copy.miniGroupActiveBody : copy.miniGroupScheduledBody}
                </p>
              </div>
            )}
          </section>

          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-3xl font-bold uppercase text-[#0A0A0C]">
                {c.myBookings} ({orders.length})
              </h2>
              <Link
                href={`${lp}/single-pass`}
                locale={locale}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A0A0C] bg-[#FFFFFF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0C] hover:bg-[#0A0A0C] hover:text-[#FFFFFF]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                + {copy.filterAllVenues}
              </Link>
            </div>

            {orders.length === 0 ? (
              <div className="border border-[#0A0A0C]/16 bg-[#FFFFFF] p-8 text-center">
                <p className="text-base text-[#4F4D48]">{c.noBookings}</p>
                <Link
                  href={`${lp}/single-pass`}
                  locale={locale}
                  className="mt-4 inline-flex min-h-[46px] items-center bg-[#D9381E] px-6 py-2.5 text-sm font-bold text-[#FFFFFF]"
                >
                  {copy.drawerExploreCta}
                </Link>
              </div>
            ) : (
              orders.map((order) => {
                const isPaid = order.status === 'paid';
                const isPaymentFailed = order.status === 'payment_failed';
                const isTerminalUnpaid =
                  order.status === 'cancelled' || order.status === 'expired';
                const isTerrazzaOrder = order.items.some((i) => i.venueId === 'terrazza-duomo-21');
                const feeRates = new Set(
                  order.items.map((i) =>
                    typeof i.feeRate === 'number'
                      ? i.feeRate
                      : i.venueId === 'terrazza-duomo-21'
                        ? 0.2
                        : SINGLE_PASS_FEE_RATE,
                  ),
                );
                const orderFeeLabel = formatFeeLabel35(
                  locale,
                  typeof order.feeRate === 'number'
                    ? order.feeRate
                    : feeRates.size === 1
                      ? Array.from(feeRates)[0]
                      : SINGLE_PASS_FEE_RATE,
                  feeRates.size > 1,
                );
                return (
                  <article
                    key={order.id}
                    className="border border-[#0A0A0C]/16 bg-[#FFFFFF] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0C]/14 pb-4">
                      <div>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-bold uppercase ${
                            isPaid
                              ? 'bg-[#15803D] text-[#FFFFFF]'
                              : isPaymentFailed
                                ? 'bg-[#B91C1C] text-[#FFFFFF]'
                                : 'bg-[#0A0A0C] text-[#FFFFFF]'
                          }`}
                        >
                          {isPaid
                            ? copy.passStatusPaid
                            : isPaymentFailed
                              ? c.failed
                              : isTerminalUnpaid
                                ? c.cancelled
                                : copy.passStatusPending}
                        </span>
                        <p className="mt-2 text-sm font-bold tabular-nums text-[#0A0A0C]">
                          {order.id} · {c.pin} {order.accessPin}
                        </p>
                        <p className="mt-1 text-sm tabular-nums text-[#4F4D48]">
                          {[
                            order.eventDate && /^\d{4}-\d{2}-\d{2}/.test(order.eventDate)
                              ? new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' }).format(
                                  new Date(`${order.eventDate.slice(0, 10)}T12:00:00Z`),
                                )
                              : order.eventDate,
                            order.totalHeadcount > 0
                              ? `${order.totalHeadcount} ${order.totalHeadcount === 1 ? uxCopy.guestUnitSingular : uxCopy.guestsUnit}`
                              : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#4F4D48]">
                        <QrCode className="h-5 w-5 text-[#0A0A0C]" aria-hidden="true" />
                        <span>Lista NIGHTLIFE MILAN</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      {order.items.map((item) => {
                        const venueSpec = VENUE_BY_ID[item.venueId];
                        return (
                          <div
                            key={`${order.id}-${cartRowKey(item)}`}
                            className="flex flex-col justify-between gap-2 border border-[#0A0A0C]/12 bg-[#EDEBE6] p-4 sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="font-display text-xl font-bold text-[#0A0A0C]">
                                  {item.venueName} · {item.title} x {item.quantity}
                                </p>
                                {item.channel === 'single-pass' && (
                                  <span className="border border-[#0A0A0C]/25 bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0A0A0C]">
                                    Single Pass
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs text-[#4F4D48]">
                                {venueSpec?.address} · {copy.arrivalLabel}: {item.arrivalTime}
                                {item.dietaryChoice ? ` · ${item.dietaryChoice}` : ''}
                              </p>
                              {venueSpec && (
                                <p className="mt-0.5 text-xs text-[#4F4D48]">
                                  Dress code: {isIt ? venueSpec.dressCodeIt : venueSpec.dressCodeEn}
                                </p>
                              )}
                            </div>
                            <p className="text-base font-extrabold tabular-nums text-[#0A0A0C]">
                              {formatEurFromCents(item.lineBaseCents, locale)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 grid gap-2 border-t border-[#0A0A0C]/12 pt-4 text-xs tabular-nums sm:grid-cols-3">
                      <div className="text-[#4F4D48]">
                        {getMandateCopy35(locale).venuePriceLabel}: {formatEurFromCents(order.subtotalBaseCents, locale)}
                      </div>
                      <div className="text-[#4F4D48]">
                        {getMandateCopy35(locale).bookingFeeLabel}: {formatEurFromCents(order.feeCents, locale)}
                      </div>
                      <div className="font-bold text-[#0A0A0C] sm:text-right">
                        {getMandateCopy35(locale).totalLabel}: {formatEurFromCents(order.totalCents, locale)}
                        {order.presentmentCurrency && order.presentmentCurrency !== 'EUR' && (
                          <span className="ml-2 text-[#D9381E]">
                            (
                            {formatMinorCurrency(
                              order.presentmentTotalMinor,
                              order.presentmentCurrency,
                              locale,
                            )}
                            )
                          </span>
                        )}
                      </div>
                    </div>

                    {order.documents && order.documents.length > 0 && (
                      <div className="mt-4 border border-[#0A0A0C]/20 bg-[#EDEBE6] p-4">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0C]">
                          {c.docsTitle}
                        </p>
                        <ul className="mt-2 space-y-2">
                          {order.documents.map((doc) => (
                            <li key={doc.id} className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#0A0A0C]">{doc.filename}</span>
                              <div className="flex flex-wrap gap-2">
                                <a
                                  href={doc.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex min-h-[38px] items-center bg-[#0A0A0C] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#D9381E]"
                                >
                                  {c.open}
                                </a>
                                <a
                                  href={`${doc.url}&download=1`}
                                  className="inline-flex min-h-[38px] items-center border border-[#0A0A0C] bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0C] hover:bg-[#FFFFFF]/80"
                                >
                                  {c.download}
                                </a>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {!isPaid && !isTerminalUnpaid && paymentReady && (
                        <button
                          type="button"
                          onClick={() => handlePayExistingOrder(order.id)}
                          disabled={payingOrderId === order.id}
                          className="inline-flex min-h-[46px] items-center gap-2 bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] hover:bg-[#2EE472]"
                        >
                          <CreditCard className="h-4 w-4" aria-hidden="true" />
                          {payingOrderId === order.id ? '...' : copy.completePaymentCta}
                        </button>
                      )}
                      {order.whatsappGroupInviteUrl && (
                        <a
                          href={order.whatsappGroupInviteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center gap-2 bg-[#25D366] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0C]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {copy.openMiniGroupCta}
                        </a>
                      )}
                      {isTerrazzaOrder && (
                        <p className="w-full border border-[#0A0A0C]/16 bg-[#EDEBE6] p-3 text-xs text-[#0A0A0C]">
                          {terrazzaUi.confirmationRefundNotice}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>
      )}
    </div>
  );
}
