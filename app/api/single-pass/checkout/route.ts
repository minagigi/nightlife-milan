import crypto from 'node:crypto';
import { parseEventDateToIso } from '@/lib/eventDateParse';
import {
  checkOriginOrReject,
  isValidEmail,
  isValidWhatsapp,
  jsonError,
  jsonOk,
  sanitizeSinglePassLocale,
  sanitizeWhatsapp,
} from '@/lib/single-pass/apiHelpers';
import {
  applySessionCookie,
  createSessionToken,
  readSessionFromRequest,
  verifyPassword,
} from '@/lib/single-pass/auth';
import {
  SINGLE_PASS_FEE_RATE,
  VENUE_BY_ID,
  computeSinglePassPrice,
  getSkuFeeRate,
  getSkuMaxQuantity,
  getSkuMinQuantity,
  isCheckoutItemAllowed,
  isSinglePassStorefrontPath,
  isStandalonePrivateTableSku,
  resolveCatalogSku,
  validateAddonRequiresBaseCart,
  validateAgeForSkus,
  validateApricaCart,
  validateCarlsbergKidsCart,
  validateTerrazzaDuomoCart,
} from '@/lib/single-pass/catalog';
import {
  convertEurBreakdown,
  defaultCurrencyForLocaleAndCountry,
  fetchEurExchangeRates,
  normalizeSupportedCurrency,
} from '@/lib/single-pass/currency';
import { getSinglePassCopy, localizeSinglePassSku } from '@/lib/single-pass/i18n35';
import {
  generateAccessPin,
  generateOrderId,
  getMemberByEmail,
  markCartDraftConverted,
  normalizeEmail,
  recordOrderPaymentFailure,
  sanitizeCartSessionId,
  saveMember,
  saveOrder,
} from '@/lib/single-pass/store';
import {
  PUBLIC_PAYMENT_PUBLISHABLE_KEY,
  createEmbeddedPaymentIntentForOrder,
} from '@/lib/single-pass/stripe';
import { CURRENT_TERMS_VERSION } from '@/lib/single-pass/mandateCopy35';
import { isSoldOutSinglePassVenue } from '@/lib/capodanno/soldOutPricesVisibleNye';
import type {
  CheckoutFieldKey,
  OrderAttribution,
  SinglePassApiErrorCode,
  SinglePassCartItemInput,
  SinglePassOrder,
  SinglePassOrderItem,
  SinglePassSku,
} from '@/lib/single-pass/types';
import { clientIpHashFromRequest } from '@/lib/clientIp';
import { cleanFbCookie } from '@/lib/metaCapi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type CheckoutBody = {
  cartSessionId?: string;
  locale?: string;
  currency?: string;
  items?: SinglePassCartItemInput[];
  fullName?: string;
  email?: string;
  whatsapp?: string;
  age?: number | string;
  country?: string;
  password?: string;
  spokenLanguages?: string[];
  dietaryNotes?: string;
  acceptedTerms?: boolean;
  termsVersion?: string;
  attribution?: Partial<OrderAttribution>;
};

export async function POST(request: Request) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return jsonError('Invalid JSON payload', 'INVALID_JSON', 400);
  }

  const locale = sanitizeSinglePassLocale(body.locale);
  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return jsonError('Your cart is empty', 'EMPTY_CART', 400);
  }

  const nowMs = Date.now();
  const merged = new Map<
    string,
    {
      sku: SinglePassSku;
      qty: number;
      dietary?: string;
      addedFromPath?: string;
      addedFromTitle?: string;
      channel: 'single-pass' | 'venue';
    }
  >();

  for (const rawItem of rawItems.slice(0, 20)) {
    const skuId = String(rawItem?.skuId || '').trim();
    const resolvedSku = resolveCatalogSku(skuId, nowMs);
    if (!resolvedSku) {
      return jsonError(`Confirmed package not available: ${skuId}`, 'INVALID_SKU', 400);
    }
    // Riapertura solo-WhatsApp (21 dic 2026): il listino resta visibile sul sito, ma l'acquisto passa dal Concierge WhatsApp.
    if (isSoldOutSinglePassVenue(resolvedSku.venueId)) {
      return jsonError(
        `Booked via WhatsApp Concierge (+39 351 912 7047): ${skuId}`,
        'VENUE_DIRECT_CHECKOUT_DISABLED',
        409,
      );
    }
    const maxQty = getSkuMaxQuantity(resolvedSku);
    const qty = Math.max(1, Math.min(maxQty, Math.floor(Number(rawItem.quantity) || 1)));
    const dietary = rawItem.dietaryChoice
      ? String(rawItem.dietaryChoice).trim().slice(0, 60)
      : resolvedSku.dietaryPreset;
    const addedFromPath = rawItem.addedFromPath
      ? String(rawItem.addedFromPath).trim().slice(0, 200)
      : undefined;
    const addedFromTitle = rawItem.addedFromTitle
      ? String(rawItem.addedFromTitle).trim().slice(0, 140)
      : undefined;
    const itemChannel: 'single-pass' | 'venue' =
      rawItem.channel === 'single-pass'
        ? 'single-pass'
        : rawItem.channel === 'venue'
          ? 'venue'
          : isSinglePassStorefrontPath(addedFromPath)
            ? 'single-pass'
            : 'venue';

    const allowedCheck = isCheckoutItemAllowed(resolvedSku, itemChannel);
    if (!allowedCheck.ok) {
      return jsonError(allowedCheck.message, allowedCheck.code, 400);
    }

    const mergeKey = `${resolvedSku.id}::${itemChannel}`;
    const prev = merged.get(mergeKey);

    merged.set(mergeKey, {
      sku: resolvedSku,
      qty: Math.min(maxQty, (prev?.qty || 0) + qty),
      dietary: dietary || prev?.dietary,
      addedFromPath: addedFromPath || prev?.addedFromPath,
      addedFromTitle: addedFromTitle || prev?.addedFromTitle,
      channel: itemChannel,
    });
  }

  const resolvedPairs = Array.from(merged.values());
  for (const pair of resolvedPairs) {
    const minQty = getSkuMinQuantity(pair.sku);
    if (pair.qty < minQty) {
      return jsonError(
        `Package ${pair.sku.id} requires at least ${minQty} units per order.`,
        'MIN_QUANTITY_NOT_MET',
        400,
        { field: 'cart', fieldErrors: { cart: 'MIN_QUANTITY_NOT_MET' } },
      );
    }
  }
  const terrazzaValidation = validateTerrazzaDuomoCart(
    resolvedPairs.map((p) => ({ sku: p.sku, quantity: p.qty })),
  );
  if (!terrazzaValidation.ok) {
    return jsonError(
      terrazzaValidation.errorCode === 'TABLE_REQUIRES_FORMULA'
        ? 'Every terrace table or private terrace must be paired with at least 1 per-person formula on the same floor.'
        : `Selected per-person formulas (${terrazzaValidation.perPersonCount}) exceed the maximum guest capacity (${terrazzaValidation.maxCapacity}) of your terrace table.`,
      terrazzaValidation.errorCode,
      400,
      {
        field: 'cart',
        fieldErrors: { cart: terrazzaValidation.errorCode },
        floorGroup: terrazzaValidation.floorGroup,
        perPersonCount: terrazzaValidation.perPersonCount,
        maxCapacity: terrazzaValidation.maxCapacity,
      },
    );
  }
  const apricaValidation = validateApricaCart(
    resolvedPairs.map((p) => ({ sku: p.sku, quantity: p.qty })),
  );
  if (!apricaValidation.ok) {
    const apricaMsg =
      apricaValidation.errorCode === 'APRICA_HALF_BOARD_REQUIRES_HOTEL'
        ? 'The Hotel Half-Board Supplement requires at least 1 Gold or Platinum Hotel B&B package in your cart.'
        : apricaValidation.errorCode === 'APRICA_HALF_BOARD_MAX_EXCEEDED'
          ? `Hotel Half-Board supplements (${apricaValidation.addonQty}) cannot exceed selected Hotel B&B guests (${apricaValidation.allowedMax}).`
          : apricaValidation.errorCode === 'APRICA_BUS_REQUIRES_PACKAGE'
            ? 'The Round-Trip Coach Supplement requires at least 1 base Aprica package (Apartment or Hotel B&B) in your cart.'
            : `Round-Trip Coach seats (${apricaValidation.addonQty}) cannot exceed total base Aprica package guests (${apricaValidation.allowedMax}).`;
    return jsonError(apricaMsg, apricaValidation.errorCode, 400, {
      field: 'cart',
      fieldErrors: { cart: apricaValidation.errorCode },
      addonQty: apricaValidation.addonQty,
      allowedMax: apricaValidation.allowedMax,
    });
  }
  const carlsbergValidation = validateCarlsbergKidsCart(
    resolvedPairs.map((p) => ({ sku: p.sku, quantity: p.qty })),
  );
  if (!carlsbergValidation.ok) {
    return jsonError(
      carlsbergValidation.errorCode === 'VOYA_KIDS_REQUIRES_ADULT'
        ? 'The Kids Menu up to 11 years at Voya Rooftop requires at least 1 adult New Year\'s Eve dinner place in the same order.'
        : 'Children up to 12 years tickets at Carlsberg Øl Milano require at least 1 Adult Seated Gala Dinner ticket in the same order.',
      carlsbergValidation.errorCode,
      400,
      {
        field: 'cart',
        fieldErrors: { cart: carlsbergValidation.errorCode },
        kidsQty: carlsbergValidation.kidsQty,
        adultQty: carlsbergValidation.adultQty,
      },
    );
  }
  const addonValidation = validateAddonRequiresBaseCart(
    resolvedPairs.map((p) => ({ sku: p.sku, quantity: p.qty })),
  );
  if (!addonValidation.ok) {
    return jsonError(
      `${addonValidation.addonSkuId} is a supplement and requires a dinner, entry or package from the same venue in the same order.`,
      addonValidation.errorCode,
      400,
      { field: 'cart', fieldErrors: { cart: addonValidation.errorCode } },
    );
  }
  const fullName = String(body.fullName || '').trim().slice(0, 120);
  const email = normalizeEmail(String(body.email || ''));
  const whatsapp = sanitizeWhatsapp(String(body.whatsapp || ''));
  const age = Number(body.age);
  const ipCountry =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    undefined;
  const ipCity = request.headers.get('x-vercel-ip-city') || undefined;
  const hasExplicitCountry = Object.prototype.hasOwnProperty.call(body, 'country');
  const rawCountry = String(body.country ?? '').trim().slice(0, 80);
  const country = (hasExplicitCountry ? rawCountry : String(ipCountry || '').trim().slice(0, 80)) || undefined;
  const password = String(body.password || '').trim();
  const dietaryNotes = String(body.dietaryNotes || '').trim().slice(0, 400);
  const spokenLanguages = Array.isArray(body.spokenLanguages)
    ? body.spokenLanguages.map((v) => String(v).trim().slice(0, 40)).filter(Boolean).slice(0, 10)
    : ['Italiano', 'English'];

  const fieldErrors: Partial<Record<CheckoutFieldKey, SinglePassApiErrorCode>> = {};
  const fieldMessages: Partial<Record<CheckoutFieldKey, string>> = {};

  if (!fullName || fullName.length < 2) {
    fieldErrors.fullName = 'INVALID_FULL_NAME';
    fieldMessages.fullName = 'Full name is required (at least 2 characters)';
  }
  const ageCheck = validateAgeForSkus(
    resolvedPairs.map((p) => p.sku),
    age,
  );
  if (!ageCheck.ok) {
    fieldErrors.age = ageCheck.errorCode;
    fieldMessages.age =
      ageCheck.errorCode === 'PINETA_STRICT_UNDER_30'
        ? 'Pineta Milano strictly admits Under 30 guests only (18-29).'
        : ageCheck.errorCode === 'UNDER_21_JUSTME'
          ? 'JustMe Milano strictly admits guests aged 21 and over for this special event.'
          : 'All bookings require attendees to be at least 18 years old.';
  }
  if (hasExplicitCountry && rawCountry.length < 2) {
    fieldErrors.country = 'INVALID_COUNTRY';
    fieldMessages.country = 'Country of residence is required';
  }
  if (!isValidWhatsapp(whatsapp)) {
    fieldErrors.whatsapp = 'INVALID_WHATSAPP';
    fieldMessages.whatsapp = 'Valid telephone / WhatsApp number is required';
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = 'INVALID_EMAIL';
    fieldMessages.email = 'Valid email address is required';
  }
  if (password && password.length < 8) {
    fieldErrors.password = 'INVALID_PASSWORD';
    fieldMessages.password = 'Password must be at least 8 characters long';
  }
  const rawTermsVersion =
    typeof body.termsVersion === 'string' ? body.termsVersion.trim() : undefined;
  if (
    body.acceptedTerms !== true ||
    (rawTermsVersion !== undefined &&
      rawTermsVersion !== '' &&
      rawTermsVersion !== CURRENT_TERMS_VERSION)
  ) {
    fieldErrors.acceptedTerms = 'TERMS_REQUIRED';
    fieldMessages.acceptedTerms = 'Purchase mandate and Terms & Conditions acceptance is required';
  }

  const orderedFieldKeys: CheckoutFieldKey[] = [
    'fullName',
    'age',
    'country',
    'whatsapp',
    'email',
    'password',
    'acceptedTerms',
  ];
  const firstField = orderedFieldKeys.find((k) => Boolean(fieldErrors[k]));
  if (firstField && fieldErrors[firstField]) {
    return jsonError(
      fieldMessages[firstField] || 'Please check the highlighted form fields.',
      fieldErrors[firstField]!,
      400,
      {
        field: firstField,
        fieldErrors,
        ...(!ageCheck.ok && ageCheck.suggestedVenueIds ? { suggestedVenueIds: ageCheck.suggestedVenueIds } : {}),
      },
    );
  }

  const existingSession = readSessionFromRequest(request);
  const existingMember = await getMemberByEmail(email);

  if (existingMember?.passwordHash && existingMember.passwordSalt) {
    const alreadySignedInAsMember =
      existingSession && normalizeEmail(existingSession.email) === email;
    if (!alreadySignedInAsMember && password) {
      const okPwd = verifyPassword(password, existingMember.passwordSalt, existingMember.passwordHash);
      if (!okPwd) {
        return jsonError(
          'An account with this email already exists. Use your existing password or leave password blank.',
          'INVALID_CREDENTIALS',
          401,
          {
            field: 'password',
            fieldErrors: { password: 'INVALID_CREDENTIALS' },
          },
        );
      }
    }
  }

  const orderItems: SinglePassOrderItem[] = [];
  let subtotalBaseCents = 0;
  let feeCents = 0;
  let totalHeadcount = 0;
  const distinctFeeRates = new Set<number>();

  for (const pair of resolvedPairs) {
    const skuFeeRate = getSkuFeeRate(pair.sku, pair.channel);
    distinctFeeRates.add(skuFeeRate);
    const breakdown = computeSinglePassPrice(pair.sku.basePriceCents, pair.qty, skuFeeRate);
    const venue = VENUE_BY_ID[pair.sku.venueId];
    const guestsPerUnit = Math.max(0, pair.sku.guestsPerUnit ?? 1);
    const totalGuests = guestsPerUnit * pair.qty;
    subtotalBaseCents += breakdown.lineBaseCents;
    feeCents += breakdown.lineFeeCents;
    totalHeadcount += totalGuests;

    orderItems.push({
      skuId: pair.sku.id,
      venueId: pair.sku.venueId,
      venueName: pair.sku.venueNameOverride || venue?.name || 'Nightlife Milan Venue',
      eventSlug: pair.sku.eventSlugOverride || venue?.eventSlug || 'events',
      category: pair.sku.category,
      title: localizeSinglePassSku(
        pair.sku,
        locale,
        getSinglePassCopy(locale),
        pair.sku.venueNameOverride || venue?.name,
      ).title,
      arrivalTime: pair.sku.arrivalTime,
      ...(pair.dietary ? { dietaryChoice: pair.dietary } : {}),
      guestsPerUnit,
      totalGuests,
      ...(pair.addedFromPath ? { addedFromPath: pair.addedFromPath } : {}),
      ...(pair.addedFromTitle ? { addedFromTitle: pair.addedFromTitle } : {}),
      channel: pair.channel,
      feeRate: skuFeeRate,
      unitBaseCents: breakdown.unitBaseCents,
      unitFeeCents: breakdown.unitFeeCents,
      unitTotalCents: breakdown.unitTotalCents,
      quantity: pair.qty,
      lineBaseCents: breakdown.lineBaseCents,
      lineFeeCents: breakdown.lineFeeCents,
      lineTotalCents: breakdown.lineTotalCents,
      ...(pair.sku.eventDateLabel ? { eventDateLabel: pair.sku.eventDateLabel } : {}),
      ...(() => {
        const inferred =
          parseEventDateToIso(pair.sku.eventDateLabel) ||
          parseEventDateToIso(pair.sku.eventSlugOverride || venue?.eventSlug) ||
          parseEventDateToIso(pair.sku.titleIt);
        return inferred ? { eventDate: inferred } : {};
      })(),
    });
  }

  const standaloneTableUnits = resolvedPairs.reduce(
    (sum, p) => sum + (isStandalonePrivateTableSku(p.sku) ? p.qty : 0),
    0,
  );
  if (totalHeadcount < 1 && standaloneTableUnits < 1) {
    return jsonError(
      'At least 1 guest formula is required in the order.',
      'TABLE_REQUIRES_FORMULA',
      400,
    );
  }
  if (totalHeadcount < 1 && standaloneTableUnits > 0) {
    totalHeadcount = standaloneTableUnits;
  }

  const orderFeeRate =
    distinctFeeRates.size === 1
      ? Array.from(distinctFeeRates)[0]
      : subtotalBaseCents > 0
        ? Math.round((feeCents / subtotalBaseCents) * 10000) / 10000
        : SINGLE_PASS_FEE_RATE;

  const totalCents = subtotalBaseCents + feeCents;
  const fxData = await fetchEurExchangeRates();
  const requestedCurrency = body.currency
    ? normalizeSupportedCurrency(body.currency)
    : defaultCurrencyForLocaleAndCountry(locale, ipCountry);
  const fxRate = fxData.rates[requestedCurrency] || 1;
  const quote = convertEurBreakdown(subtotalBaseCents, feeCents, requestedCurrency, fxRate);

  const rawAttr = body.attribution || {};
  const addedFromPaths = Array.from(
    new Set(
      [
        ...resolvedPairs.map((p) => p.addedFromPath).filter((x): x is string => Boolean(x)),
        ...(Array.isArray(rawAttr.addedFromPaths) ? rawAttr.addedFromPaths : []),
      ]
        .map((p) => String(p).trim().slice(0, 200))
        .filter(Boolean),
    ),
  ).slice(0, 12);

  const ua = request.headers.get('user-agent') || '';
  const clientIpHash = clientIpHashFromRequest(request);
  const deviceType: 'mobile' | 'desktop' = /mobile|iphone|android|ipad/i.test(ua)
    ? 'mobile'
    : 'desktop';

  const cookieValue = (name: string) =>
    (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
  const metaOptOut = request.headers.get('sec-gpc') === '1';
  const fbp = metaOptOut ? undefined : cleanFbCookie(cookieValue('_fbp'));
  const fbc = metaOptOut ? undefined : cleanFbCookie(cookieValue('_fbc'));

  const attribution: OrderAttribution = {
    firstLandingPath: String(rawAttr.firstLandingPath || addedFromPaths[0] || `/${locale}`).slice(0, 200),
    firstLandingAt: String(rawAttr.firstLandingAt || new Date(nowMs).toISOString()).slice(0, 60),
    initialReferrer: String(rawAttr.initialReferrer || request.headers.get('referer') || 'direct').slice(0, 300),
    ...(rawAttr.utmSource ? { utmSource: String(rawAttr.utmSource).slice(0, 80) } : {}),
    ...(rawAttr.utmMedium ? { utmMedium: String(rawAttr.utmMedium).slice(0, 80) } : {}),
    ...(rawAttr.utmCampaign ? { utmCampaign: String(rawAttr.utmCampaign).slice(0, 100) } : {}),
    ...(rawAttr.utmTerm ? { utmTerm: String(rawAttr.utmTerm).slice(0, 100) } : {}),
    ...(rawAttr.utmContent ? { utmContent: String(rawAttr.utmContent).slice(0, 100) } : {}),
    ...(rawAttr.clickId ? { clickId: String(rawAttr.clickId).slice(0, 100) } : {}),
    addedFromPaths,
    checkoutPath: String(rawAttr.checkoutPath || `/${locale}/checkout`).slice(0, 200),
    journeyPaths: Array.isArray(rawAttr.journeyPaths)
      ? rawAttr.journeyPaths.map((p) => String(p).slice(0, 200)).slice(-12)
      : addedFromPaths,
    ...(ipCountry ? { ipCountry } : {}),
    ...(ipCity ? { ipCity: decodeURIComponent(ipCity).slice(0, 80) } : {}),
    ...(ua ? { userAgent: ua.slice(0, 200) } : {}),
    ...(clientIpHash ? { clientIpHash } : {}),
    ...(metaOptOut ? { metaOptOut } : {}),
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
    deviceType,
    ...(rawAttr.browserLanguage ? { browserLanguage: String(rawAttr.browserLanguage).slice(0, 40) } : {}),
  };

  const nowIso = new Date().toISOString();
  const memberId = existingMember?.id || `mbr_${crypto.randomBytes(6).toString('hex')}`;
  const orderId = generateOrderId();
  const accessPin = generateAccessPin();

  // A password is only ever set through a link sent to the mailbox.
  const passwordSalt = existingMember?.passwordSalt;
  const passwordHash = existingMember?.passwordHash;

  // Chi non ha dimostrato di possedere l'email (sessione piena o password giusta)
  // non può cambiare il profilo di un cliente esistente: i dati del modulo
  // restano sull'ordine, il profilo riceve solo il nuovo ordine.
  const provedOwnership =
    Boolean(existingSession?.full && normalizeEmail(existingSession.email) === email) ||
    Boolean(
      password &&
        existingMember?.passwordHash &&
        existingMember.passwordSalt &&
        verifyPassword(password, existingMember.passwordSalt, existingMember.passwordHash),
    );
  const member = existingMember && !provedOwnership
    ? await saveMember({
        ...existingMember,
        orderIds: [...(existingMember.orderIds || []), orderId],
        updatedAt: nowIso,
      })
    : await saveMember({
        id: memberId,
        email,
        fullName,
        whatsapp,
        age,
        ...(country ? { country } : existingMember?.country ? { country: existingMember.country } : {}),
        spokenLanguages:
          spokenLanguages.length > 0 ? spokenLanguages : existingMember?.spokenLanguages || ['Italiano'],
        dietaryNotes: dietaryNotes || existingMember?.dietaryNotes,
        ...(passwordSalt ? { passwordSalt } : {}),
        ...(passwordHash ? { passwordHash } : {}),
        orderIds: [...(existingMember?.orderIds || []), orderId],
        createdAt: existingMember?.createdAt || nowIso,
        updatedAt: nowIso,
      });

  const order: SinglePassOrder = {
    id: orderId,
    accessPin,
    memberId: member.id,
    status: 'awaiting_payment',
    createdAt: nowIso,
    updatedAt: nowIso,
    paidAt: null,
    salesSource: 'website_checkout',
    eventDate: orderItems.map((i) => i.eventDate).filter(Boolean).sort()[0] || null,
    locale,
    customer: {
      fullName,
      email,
      whatsapp,
      age,
      ...(country ? { country } : {}),
      spokenLanguages: spokenLanguages.length > 0 ? spokenLanguages : member.spokenLanguages,
      ...(dietaryNotes ? { dietaryNotes } : {}),
    },
    items: orderItems,
    totalHeadcount,
    subtotalBaseCents,
    feeRate: orderFeeRate,
    feeCents,
    totalCents,
    currency: 'eur',
    presentmentCurrency: quote.currency,
    presentmentSubtotalMinor: quote.subtotalMinor,
    presentmentFeeMinor: quote.feeMinor,
    presentmentTotalMinor: quote.totalMinor,
    fxRate: quote.rate,
    fxTimestamp: fxData.updatedAt,
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    attribution,
    termsAcceptedAt: nowIso,
    termsVersion: CURRENT_TERMS_VERSION,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    ...(sanitizeCartSessionId(body.cartSessionId)
      ? { cartSessionId: sanitizeCartSessionId(body.cartSessionId) }
      : {}),
  };

  await saveOrder(order);
  const cleanCartId = sanitizeCartSessionId(body.cartSessionId);
  if (cleanCartId) {
    await markCartDraftConverted(cleanCartId, order.id);
  }

  let clientSecret = '';
  let paymentIntentId = '';
  let finalCurrency: string = quote.currency;
  let finalAmountMinor = quote.totalMinor;

  try {
    const pi = await createEmbeddedPaymentIntentForOrder(order);
    if (!pi) {
      return jsonError(
        'Online payment gateway is temporarily unavailable. Contact Concierge +39 351 912 7047.',
        'PAYMENT_SESSION_ERROR',
        503,
      );
    }
    paymentIntentId = pi.paymentIntentId;
    clientSecret = pi.clientSecret;
    finalCurrency = pi.currencyUsed;
    finalAmountMinor = pi.amountMinorUsed;

    if (finalCurrency !== order.presentmentCurrency || finalAmountMinor !== order.presentmentTotalMinor) {
      order.presentmentCurrency = finalCurrency;
      order.presentmentTotalMinor = finalAmountMinor;
      if (finalCurrency === 'EUR') {
        order.presentmentSubtotalMinor = order.subtotalBaseCents;
        order.presentmentFeeMinor = order.feeCents;
        order.fxRate = 1;
      }
    }
    order.stripePaymentIntentId = paymentIntentId;
    order.updatedAt = new Date().toISOString();
    await saveOrder(order);
  } catch (error) {
    const msg = (error instanceof Error ? error.message : String(error)).replace(/stripe/gi, 'payment gateway');
    await recordOrderPaymentFailure(order.id, {
      code: 'gateway_init_error',
      type: 'api_error',
      message: msg,
      source: 'checkout_init',
    });
    return jsonError(`Unable to initialize secure payment: ${msg}`, 'PAYMENT_SESSION_ERROR', 502, {
      orderId: order.id,
    });
  }

  const response = jsonOk({
    orderId: order.id,
    accessPin: order.accessPin,
    clientSecret,
    publishableKey: PUBLIC_PAYMENT_PUBLISHABLE_KEY,
    totalEurCents: order.totalCents,
    subtotalBaseCents: order.subtotalBaseCents,
    feeRate: order.feeRate,
    feeCents: order.feeCents,
    presentmentCurrency: finalCurrency,
    presentmentSubtotalMinor: order.presentmentSubtotalMinor,
    presentmentFeeMinor: order.presentmentFeeMinor,
    presentmentTotalMinor: finalAmountMinor,
    fxRate: order.fxRate,
    fxTimestamp: order.fxTimestamp,
    totalHeadcount: order.totalHeadcount,
    termsAcceptedAt: order.termsAcceptedAt,
    termsVersion: order.termsVersion,
    ageAdvisory: ageCheck.ok ? ageCheck.advisoryCode : undefined,
    suggestedVenueIds: ageCheck.ok ? undefined : ageCheck.suggestedVenueIds,
  });

  if (!(existingSession?.full && normalizeEmail(existingSession.email) === email)) {
    applySessionCookie(response, createSessionToken(member.email, member.id, undefined, { orderId: order.id }));
  }
  return response;
}
