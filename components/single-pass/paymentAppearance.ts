/** Card fields look like the other fields of the site checkout. */
export const PAYMENT_APPEARANCE = {
  theme: 'flat',
  variables: {
    colorPrimary: '#050505',
    colorBackground: '#FFFFFF',
    colorText: '#050505',
    colorTextSecondary: '#4A453E',
    colorDanger: '#991B1B',
    borderRadius: '0px',
    fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    fontSizeBase: '16px',
  },
  rules: {
    '.Input': { border: '1px solid #050505', backgroundColor: '#FFFFFF', boxShadow: 'none', padding: '12px 14px' },
    '.Input:focus': { border: '2px solid #050505', boxShadow: 'none' },
    '.Input--invalid': { border: '2px solid #991B1B', backgroundColor: '#FEF2F2', boxShadow: 'none' },
    '.Label': { color: '#050505', fontSize: '14px', fontWeight: '700' },
    '.Tab': { border: '1px solid #050505', backgroundColor: '#FFFFFF', boxShadow: 'none' },
    '.AccordionItem': { border: '1px solid #050505', backgroundColor: '#FFFFFF', boxShadow: 'none', fontWeight: '700' },
    '.Tab--selected': { backgroundColor: '#050505', color: '#F6F1E7', boxShadow: 'none' },
  },
} as const;

/** Every method in full view, instalments right after the card, nothing behind a "more" menu. */
export const PAYMENT_METHODS = {
  layout: { type: 'accordion', defaultCollapsed: false, radios: true, spacedAccordionItems: true, visibleAccordionItemsCount: 0 },
  paymentMethodOrder: ['apple_pay', 'google_pay', 'card', 'klarna', 'scalapay', 'afterpay_clearpay', 'affirm', 'paypal', 'satispay'],
};

const ELEMENT_LOCALES = new Set(
  'ar bg cs da de el en es et fi fr hr hu it lt lv mt nl pl pt ro ru sk sl sv tr zh'.split(' '),
);
export const paymentLocale = (locale: string) => (ELEMENT_LOCALES.has(locale) ? locale : 'auto');
