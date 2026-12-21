import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  VERIFIED_WHATSAPP_REVIEW_MEDIA,
  getEventLayoutSectionsCopy35,
  getOrderedVerifiedWhatsappReviews35,
} from '../lib/i18n/eventLayoutSections35';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  resolveSinglePassReferralForCapodannoSlug,
  resolveSinglePassReferralForInventoryEvent,
  resolveSinglePassReferralForSpecialVenue,
} from '../lib/single-pass/eventReferralAnchor';

const REPO_ROOT = path.resolve(__dirname, '..');

test('7 verified WhatsApp review WebP assets exist on disk and venue-priority ordering works across 35 languages', () => {
  assert.equal(
    VERIFIED_WHATSAPP_REVIEW_MEDIA.length,
    7,
    'Must include strictly the 7 privacy-approved reconstructed WhatsApp screenshots',
  );

  for (const item of VERIFIED_WHATSAPP_REVIEW_MEDIA) {
    const absPath = path.join(REPO_ROOT, 'public', item.src.replace(/^\//, ''));
    assert.equal(fs.existsSync(absPath), true, `Missing review WebP asset: ${absPath}`);
    const stat = fs.statSync(absPath);
    assert.ok(stat.size > 15_000, `Review WebP unexpectedly small: ${item.src}`);
    assert.equal(
      item.src.includes('07') || item.id.includes('07'),
      false,
      'Excluded screenshot #7 must never appear in VERIFIED_WHATSAPP_REVIEW_MEDIA',
    );
  }

  assert.equal(getOrderedVerifiedWhatsappReviews35('it', 'Pineta Milano')[0]?.id, 'rg-pineta');
  assert.equal(getOrderedVerifiedWhatsappReviews35('it', 'STK Milan')[0]?.id, 'kz-stk');
  assert.equal(
    getOrderedVerifiedWhatsappReviews35('it', 'JustMe Milano Torre Branca')[0]?.id,
    'tl-justme',
  );
  assert.equal(getOrderedVerifiedWhatsappReviews35('it', "Philipp's Milano")[0]?.id, 'pj-philipps');
  assert.equal(getOrderedVerifiedWhatsappReviews35('it', '55 Milano').length, 7);
});

test('35-language event layout copy pack satisfies native translation, zero calques/slop, and paragraph density gates', () => {
  const enPack = getEventLayoutSectionsCopy35('en');

  for (const loc of ALL_35_LOCALES) {
    const pack = getEventLayoutSectionsCopy35(loc);
    const reviews = getOrderedVerifiedWhatsappReviews35(loc, 'JustMe Milano');
    assert.equal(reviews.length, 7);

    if (loc !== 'en') {
      assert.notEqual(
        pack.reviews.heading,
        enPack.reviews.heading,
        `Locale ${loc} fell back to English on reviews.heading`,
      );
      assert.notEqual(
        pack.singlePass.bodyTpl,
        enPack.singlePass.bodyTpl,
        `Locale ${loc} fell back to English on singlePass.bodyTpl`,
      );
      assert.notEqual(
        pack.concierge.rightHeading,
        enPack.concierge.rightHeading,
        `Locale ${loc} fell back to English on concierge.rightHeading`,
      );
    }

    const blob = JSON.stringify({ pack, reviews });
    assert.equal(blob.includes('!'), false, `Exclamation mark found in ${loc}`);
    assert.equal(blob.includes('\u2014'), false, `Em-dash found in ${loc}`);
    assert.equal(/\bxceed/i.test(blob), false, `Forbidden Xceed token in ${loc}`);
    assert.equal(/\bstripe\b/i.test(blob), false, `Forbidden Stripe token in ${loc}`);
    assert.equal(/\bbonific[oi]\b/i.test(blob), false, `Forbidden bonifico token in ${loc}`);
    assert.equal(
      /diritti\s+di\s+prenotazione/i.test(blob),
      false,
      `Forbidden diritti di prenotazione in ${loc}`,
    );

    const paragraphs = [
      pack.reviews.subtitleTpl,
      pack.reviews.privacyNote,
      pack.singlePass.bodyTpl,
      pack.concierge.feeLeadTpl,
      pack.concierge.resLeadTpl,
      pack.concierge.rightLeadTpl,
      pack.faqFallback.a1Tpl,
      pack.faqFallback.a2Tpl,
    ];
    for (const p of paragraphs) {
      assert.ok(p.length < 285, `Paragraph exceeds 285 chars in ${loc}: ${p}`);
      const words = p.trim().split(/\s+/).filter(Boolean);
      assert.ok(words.length < 45, `Paragraph exceeds 45 words in ${loc}: ${p}`);
    }
  }
});

test('Single Pass referral anchor resolver matches /single-pass active storefront filters without dead anchors', () => {
  const justMe = resolveSinglePassReferralForCapodannoSlug(
    'capodanno-justme-milano-torre-branca',
    'it',
  );
  assert.ok(justMe);
  assert.equal(justMe.anchorId, 'single-pass-justme');
  assert.equal(justMe.href, '/it/single-pass#single-pass-justme');

  const superG = resolveSinglePassReferralForCapodannoSlug(
    'capodanno-super-g-madonna-di-campiglio',
    'en',
  );
  assert.ok(superG);
  assert.equal(superG.anchorId, 'single-pass-super-g-campiglio');
  assert.equal(superG.href, '/single-pass#single-pass-super-g-campiglio');

  // Bormio Chalet Le Orchidee has only venueOfficialOnly SKUs -> must NOT render dead Single Pass referral
  const bormioOrchidee = resolveSinglePassReferralForCapodannoSlug(
    'capodanno-in-baita-bormio-2000-chalet-le-orchidee',
    'it',
  );
  assert.equal(bormioOrchidee, null);

  // Non-Single-Pass Capodanno venue -> null
  assert.equal(resolveSinglePassReferralForCapodannoSlug('capodanno-55-milano', 'it'), null);

  // Special holiday venues active in /single-pass
  const voya = resolveSinglePassReferralForSpecialVenue('voya-christmas', 'it');
  assert.ok(voya);
  assert.equal(voya.anchorId, 'single-pass-voya-christmas');

  const orthodox = resolveSinglePassReferralForSpecialVenue('justme-orthodox', 'ru');
  assert.ok(orthodox);
  assert.equal(orthodox.anchorId, 'single-pass-justme-orthodox');
  assert.equal(orthodox.href, '/ru/single-pass#single-pass-justme-orthodox');

  // Regular non-Courmayeur inventory event -> null
  assert.equal(resolveSinglePassReferralForInventoryEvent('non-existent-event-id', 'it'), null);
});

test('Universal vertical layout order and Single Pass checkout isolation across all 11 event detail surfaces', () => {
  const carouselSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/EventImagesCarousel2s.tsx'),
    'utf8',
  );
  assert.equal(carouselSrc.includes('const AUTO_DWELL_MS = 2000;'), true);
  assert.equal(carouselSrc.includes('data-auto-interval-ms="2000"'), true);
  assert.equal(carouselSrc.includes('<figcaption'), false, 'Zero figcaptions inside SEO gallery');

  const pricingTableSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/single-pass/CapodannoOfficialPricingTable.tsx'),
    'utf8',
  );
  assert.equal(
    pricingTableSrc.includes('data-fee-explanation-panel'),
    false,
    'Fee transparency panel must be moved out of top of CapodannoOfficialPricingTable',
  );
  assert.equal(
    pricingTableSrc.includes('data-personal-concierge-panel'),
    false,
    'Personal concierge panel must be moved out of top of CapodannoOfficialPricingTable',
  );

  for (const spRel of [
    'components/single-pass/CapodannoDedicatedSinglePassSection.tsx',
    'components/single-pass/SinglePassEventReferralSection.tsx',
  ]) {
    const spSrc = fs.readFileSync(path.join(REPO_ROOT, spRel), 'utf8');
    assert.equal(spSrc.includes('useSinglePassCart'), false, `${spRel} must not use cart context`);
    assert.equal(spSrc.includes('addItem('), false, `${spRel} must not inline addItem`);
    assert.equal(spSrc.includes('buyNow('), false, `${spRel} must not inline buyNow`);
    assert.equal(spSrc.includes('data-single-pass-referral-only="true"'), true);
  }

  const templateOrderChecks: Array<{
    file: string;
    tokensInOrder: string[];
  }> = [
    {
      file: 'components/CapodannoDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="menu-ufficiale"',
        'id="programma-serata"',
        '<VerifiedClientReviewsSection',
        '<CapodannoOfficialPricingTable',
        '<CapodannoDedicatedSinglePassSection',
        'id="faq-evento"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/OctoberEventPage.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="october-overview"',
        '<VerifiedClientReviewsSection',
        'id="october-booking"',
        '<ConfirmedEventTicketsBox',
        '<SinglePassEventReferralSection',
        'id="october-faq"',
        '<EventConciergeEndSection',
      ],
    },
    {
      file: 'app/[locale]/events/[slug]/page.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="programma-dettagli"',
        '<VerifiedClientReviewsSection',
        'id="tariffe-tavoli"',
        'id="faq-serata"',
        '<EventConciergeEndSection',
        // Second branch (dated event / GoldEventContent / AstonMadison)
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'part="editorial"',
        'id="dettagli-evento"',
        '<VerifiedClientReviewsSection',
        'id="sintesi-prezzi"',
        'id="booking"',
        'part="offers"',
        'part="faqs"',
        'id="faq-evento-standard"',
        '<EventConciergeEndSection',
        'part="map"',
      ],
    },
    {
      file: 'components/ChristmasVoyaDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="menu-natale"',
        'id="programma-natale"',
        '<VerifiedClientReviewsSection',
        'id="prezzi-natale"',
        '<SinglePassVenueModule',
        '<SinglePassEventReferralSection',
        'id="faq-evento"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/OrthodoxNyeJustMeDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="menus"',
        'id="overview"',
        '<VerifiedClientReviewsSection',
        'id="tickets-vip"',
        '<CapodannoOfficialPricingTable',
        '<SinglePassEventReferralSection',
        'id="faq"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/JustSingingJustMeDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="overview"',
        'id="evening-timeline"',
        '<VerifiedClientReviewsSection',
        'id="how-to-enter"',
        'id="three-formats"',
        'id="faqs"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/PartenopeaJustMeDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="dinner-show-menu"',
        'id="overview"',
        '<VerifiedClientReviewsSection',
        'id="official-xceed-booking"',
        'id="tables-vip-pricing"',
        'id="faqs"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/ThanksgivingJustMeDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="buffet-culinary"',
        'id="overview"',
        '<VerifiedClientReviewsSection',
        'id="official-xceed-booking"',
        'id="tables-vip-pricing"',
        'id="faqs"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/BergamoBresciaEventDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="panoramica"',
        '<VerifiedClientReviewsSection',
        'id="formule-tavoli"',
        '<BergamoBresciaListinoSection',
        'id="faq-evento"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
    {
      file: 'components/AxelGroupDatedEventDetailView.tsx',
      tokensInOrder: [
        '<BnplPaymentStrip',
        '<EventImagesCarousel2s',
        'id="overview"',
        '<VerifiedClientReviewsSection',
        'id="how-to-book"',
        'id="formulas-vip"',
        'id="faqs"',
        '<EventConciergeEndSection',
        '<EventVenueMap',
      ],
    },
  ];

  for (const check of templateOrderChecks) {
    const src = fs.readFileSync(path.join(REPO_ROOT, check.file), 'utf8');
    let cursor = 0;
    for (const token of check.tokensInOrder) {
      const idx = src.indexOf(token, cursor);
      assert.notEqual(
        idx,
        -1,
        `Expected "${token}" after offset ${cursor} in ${check.file}`,
      );
      cursor = idx + token.length;
    }
  }
});
