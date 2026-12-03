export type LegalDocKind = 'terms' | 'privacy' | 'cookies' | 'refund';

export type LegalSectionInput = {
  id?: string;
  heading: string;
  paragraphs: readonly string[];
};

export type LegalSection = {
  id?: string;
  heading: string;
  body: string;
  paragraphs: readonly string[];
};

export type LegalLocaleBundle = {
  eyebrow: string;
  updatedLabel: string;
  brandOwnershipNotice: string;
  corporateBlockTitle: string;
  entityLabel: string;
  entityTypeLabel: string;
  einLabel: string;
  officeLabel: string;
  contactLabel: string;
  crossLinksLabel: string;
  navLabels: Record<LegalDocKind, string>;
  metaDescriptions: Record<LegalDocKind, string>;
  termsSections: readonly LegalSectionInput[];
  privacySections: readonly LegalSectionInput[];
  cookiesSections: readonly LegalSectionInput[];
  refundSections: readonly LegalSectionInput[];
};

export type LegalDocumentPack = {
  kind: LegalDocKind;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  updatedLabel: string;
  brandOwnershipNotice: string;
  corporateBlockTitle: string;
  entityLabel: string;
  entityTypeLabel: string;
  officeLabel: string;
  einLabel: string;
  contactLabel: string;
  crossLinksLabel: string;
  navLabels: Record<LegalDocKind, string>;
  sections: LegalSection[];
};

export const LEGAL_ADDRESS_FULL = '447 Broadway, 2nd Floor #2242, New York, NY 10013, USA';
export const LEGAL_EIN_CODE = '36-5071848';
export const LEGAL_CONCIERGE_EMAIL = 'concierge@nightlifemilan.com';
export const LEGAL_WHATSAPP_PHONE = '+39 351 912 7047';

export const MAGISTER_MIDA_COMPANY = {
  legalName: 'Magister Mida LLC',
  ein: LEGAL_EIN_CODE,
  principalAddress: LEGAL_ADDRESS_FULL,
  conciergeEmail: LEGAL_CONCIERGE_EMAIL,
  phone: LEGAL_WHATSAPP_PHONE,
  domain: 'nightlifemilan.com',
  lastUpdatedIso: '2026-12-04',
} as const;

function materializeSections(inputs: readonly LegalSectionInput[]): LegalSection[] {
  return inputs.map((s) => ({
    ...(s.id ? { id: s.id } : {}),
    heading: s.heading,
    paragraphs: s.paragraphs,
    body: s.paragraphs.join('\n\n'),
  }));
}

export type CompactLocaleLegalSpec = {
  eyebrow: string;
  updatedLabel: string;
  brandOwnershipNotice: string;
  corporateBlockTitle: string;
  entityLabel: string;
  entityTypeLabel: string;
  einLabel: string;
  officeLabel: string;
  contactLabel: string;
  crossLinksLabel: string;
  navLabels: Record<LegalDocKind, string>;
  metaDescriptions: Record<LegalDocKind, string>;
  terms: {
    h1: string; p1: readonly string[];
    h2: string; p2: readonly [string, string, string, string, string, string, string];
    h3: string; p3: readonly string[];
    h4: string; p4: readonly string[];
    h5: string; p5: readonly string[];
    h6: string; p6: readonly string[];
    h7: string; p7: readonly string[];
  };
  privacy: {
    h1: string; p1: readonly string[];
    h2: string; p2: readonly string[];
    h3: string; p3: readonly string[];
    h4: string; p4: readonly string[];
  };
  cookies: {
    h1: string; p1: readonly string[];
    h2: string; p2: readonly string[];
    h3: string; p3: readonly string[];
  };
  refund: {
    h1: string; p1: readonly string[];
    h2: string; p2: readonly string[];
    h3: string; p3: readonly string[];
    h4: string; p4: readonly string[];
  };
};

export function makeLocaleBundle(s: CompactLocaleLegalSpec): LegalLocaleBundle {
  return {
    eyebrow: s.eyebrow,
    updatedLabel: s.updatedLabel,
    brandOwnershipNotice: s.brandOwnershipNotice,
    corporateBlockTitle: s.corporateBlockTitle,
    entityLabel: s.entityLabel,
    entityTypeLabel: s.entityTypeLabel,
    einLabel: s.einLabel,
    officeLabel: s.officeLabel,
    contactLabel: s.contactLabel,
    crossLinksLabel: s.crossLinksLabel,
    navLabels: s.navLabels,
    metaDescriptions: s.metaDescriptions,
    termsSections: [
      { id: 'scope-and-age', heading: s.terms.h1, paragraphs: s.terms.p1 },
      { id: 'service-nature-mandate', heading: s.terms.h2, paragraphs: s.terms.p2 },
      { id: 'mandate-execution-payments', heading: s.terms.h3, paragraphs: s.terms.p3 },
      { id: 'venue-rules-admission', heading: s.terms.h4, paragraphs: s.terms.p4 },
      { id: 'cancellations-refunds-reference', heading: s.terms.h5, paragraphs: s.terms.p5 },
      { id: 'image-license', heading: s.terms.h6, paragraphs: s.terms.p6 },
      { id: 'governing-law-consumers', heading: s.terms.h7, paragraphs: s.terms.p7 },
    ],
    privacySections: [
      { id: 'privacy-controller', heading: s.privacy.h1, paragraphs: s.privacy.p1 },
      { id: 'privacy-data-purposes', heading: s.privacy.h2, paragraphs: s.privacy.p2 },
      { id: 'privacy-recipients-venues', heading: s.privacy.h3, paragraphs: s.privacy.p3 },
      { id: 'privacy-retention-rights', heading: s.privacy.h4, paragraphs: s.privacy.p4 },
    ],
    cookiesSections: [
      { id: 'cookies-controller', heading: s.cookies.h1, paragraphs: s.cookies.p1 },
      { id: 'cookies-technical', heading: s.cookies.h2, paragraphs: s.cookies.p2 },
      { id: 'cookies-management', heading: s.cookies.h3, paragraphs: s.cookies.p3 },
    ],
    refundSections: [
      { id: 'refund-scope-mandate', heading: s.refund.h1, paragraphs: s.refund.p1 },
      { id: 'refund-cancellation-unavailability', heading: s.refund.h2, paragraphs: s.refund.p2 },
      { id: 'refund-withdrawal-venue-rules', heading: s.refund.h3, paragraphs: s.refund.p3 },
      { id: 'refund-request-procedure', heading: s.refund.h4, paragraphs: s.refund.p4 },
    ],
  };
}

export function buildLegalDocumentFromBundle(
  bundle: LegalLocaleBundle,
  kind: LegalDocKind,
): LegalDocumentPack {
  const title = bundle.navLabels[kind];
  const metaTitle =
    kind === 'terms'
      ? `${title} · Magister Mida LLC | Nightlife Milan`
      : `${title} | Nightlife Milan`;

  const rawSections =
    kind === 'terms'
      ? bundle.termsSections
      : kind === 'privacy'
        ? bundle.privacySections
        : kind === 'cookies'
          ? bundle.cookiesSections
          : bundle.refundSections;

  return {
    kind,
    eyebrow: bundle.eyebrow,
    title,
    metaTitle,
    metaDescription: bundle.metaDescriptions[kind],
    updatedLabel: bundle.updatedLabel,
    brandOwnershipNotice: bundle.brandOwnershipNotice,
    corporateBlockTitle: bundle.corporateBlockTitle,
    entityLabel: bundle.entityLabel,
    entityTypeLabel: bundle.entityTypeLabel,
    officeLabel: bundle.officeLabel,
    einLabel: bundle.einLabel,
    contactLabel: bundle.contactLabel,
    crossLinksLabel: bundle.crossLinksLabel,
    navLabels: bundle.navLabels,
    sections: materializeSections(rawSections),
  };
}
