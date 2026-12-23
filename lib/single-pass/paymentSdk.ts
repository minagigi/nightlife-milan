/**
 * Payment SDK addresses, shared by the server hints and the browser loaders: the preload is
 * reused only when both sides ask for exactly the same URL.
 */
export const CART_PAYMENT_SDK_URL = 'https://js.stripe.com/v3/';
export const PAYMENT_SDK_ORIGIN = 'https://js.stripe.com';
/** The Checkout Sessions card fields of the payment links need this versioned SDK. */
export const PAY_LINK_SDK_URL = 'https://js.stripe.com/clover/stripe.js';
