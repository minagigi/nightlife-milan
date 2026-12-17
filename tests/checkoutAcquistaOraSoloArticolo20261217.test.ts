import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { BUY_NOW_PARKED_COPY_35 } from '../lib/single-pass/buyNowParkedCopy35';
import { enabledLocaleCodes } from '../lib/i18n/locales';

/**
 * 17 dic 2026, GA4 ultimi 28 giorni: 87 utenti con begin_checkout, 12 con
 * add_payment_info. «Acquista ora» sommava l'articolo al carrello vecchio: chi
 * aveva guardato un altro evento arrivava al checkout con un totale diverso dal
 * prezzo appena visto. Ora «Acquista ora» porta al checkout solo l'articolo
 * scelto e mette da parte il resto.
 */

const ROOT = path.resolve(__dirname, '..');

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.tsx?$/.test(name)) out.push(full);
  }
  return out;
}

test('ogni «Acquista ora» verso il checkout usa buyNow, mai addItem + router.push', () => {
  const files = [...walk(path.join(ROOT, 'components')), ...walk(path.join(ROOT, 'app'))];
  const offenders: string[] = [];
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    const re = /router\.push\(`\$\{lp\}\/checkout`\)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(src))) {
      const before = src.slice(Math.max(0, m.index - 1200), m.index);
      const lastBuy = before.lastIndexOf('buyNow(');
      const lastAdd = before.lastIndexOf('addItem(');
      if (lastBuy === -1 || lastAdd > lastBuy) offenders.push(path.relative(ROOT, f));
    }
  }
  assert.deepEqual(offenders, []);
});

test('il contesto del carrello mette da parte le altre righe e non somma le quantità', () => {
  const src = readFileSync(path.join(ROOT, 'components/single-pass/SinglePassCartContext.tsx'), 'utf8');
  assert.match(src, /const buyNow = \(lines: BuyNowLine\[\]\)/);
  assert.match(src, /PARKED_STORAGE_KEY/);
  assert.match(src, /setItems\(\[\]\);\s*for \(const l of valid\)/);
  assert.match(src, /restoreParkedItems/);
});

test('il checkout mostra le righe salvate e misura i passi intermedi', () => {
  const src = readFileSync(path.join(ROOT, 'components/single-pass/SinglePassCheckoutView.tsx'), 'utf8');
  assert.match(src, /data-buy-now-parked="true"/);
  for (const ev of ['checkout_form_start', 'checkout_pay_click', 'checkout_blocked']) {
    assert.ok(src.includes(`'${ev}'`), ev);
  }
  assert.match(src, /shouldSendBeginCheckout\(sig\)/);
});

test('avviso «Acquista ora» presente e completo in tutte le 35 lingue', () => {
  const codes = enabledLocaleCodes;
  assert.equal(codes.length, 35);
  const seenNotes = new Set<string>();
  for (const code of codes) {
    const c = (BUY_NOW_PARKED_COPY_35 as Record<string, { note: string; addCta: string }>)[code];
    assert.ok(c, code);
    assert.ok(c.note.length > 20, code);
    assert.ok(c.addCta.includes('{n}'), code);
    assert.ok(!/[!—]/.test(c.note + c.addCta), code);
    assert.ok(!/diritti di prenotazione|Stripe/i.test(c.note + c.addCta), code);
    seenNotes.add(c.note);
  }
  assert.equal(seenNotes.size, 35, 'ogni lingua ha il suo testo, nessuna copia inglese');
});
