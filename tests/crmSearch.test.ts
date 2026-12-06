import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSearchIndex,
  isPhoneLikeQuery,
  matchesSearch,
  matchesSearchIndex,
  normalizeSearchText,
  parseSearchQuery,
  searchTokens,
} from '../lib/crmSearch';
import {
  paginateRows,
  parseSortParam,
  safeCrmBackHref,
  tagsWithVipLevel,
  vipFilterMatches,
  vipLevelFromTags,
} from '../lib/crmListParams';
import { emptyCrmDatabase, filterCrmContacts, mergeCrmAttendances } from '../lib/crmModel';
import { eventbriteStatusLabel } from '../lib/crmEventbriteLabels';
import { normalizeInstagramHandle } from '../lib/crmProfileExtra';

test('normalizza minuscole, accenti e spazi', () => {
  assert.equal(normalizeSearchText('  José   NICOLÒ  Façade '), 'jose nicolo facade');
  assert.deepEqual(searchTokens('Rossi  rossi Mario'), ['rossi', 'mario']);
});

test('accenti: la query senza accento trova il nome accentato e viceversa', () => {
  assert.equal(matchesSearch('jose', ['José García']), true);
  assert.equal(matchesSearch('Nicolò', ['Nicolo Bianchi']), true);
  assert.equal(matchesSearch('GARCIA', ['José García']), true);
  assert.equal(matchesSearch('garcio', ['José García']), false);
});

test('parole invertite: tutte devono comparire, in qualsiasi ordine', () => {
  assert.equal(matchesSearch('Rossi Mario', ['Mario Rossi']), true);
  assert.equal(matchesSearch('mario rossi', ['Rossi', 'Mario']), true);
  assert.equal(matchesSearch('Rossi Luigi', ['Mario Rossi']), false);
  assert.equal(matchesSearch('rossi just me', ['Mario Rossi', 'Just Me Friday']), true);
});

test('telefono: con spazi, solo cifre, con 0039, +39 o senza prefisso', () => {
  const phones = ['+393331234567'];
  for (const q of ['333 123 4567', '3331234567', '00393331234567', '+39 333 123 4567', '393331234567', '333-123-4567']) {
    assert.equal(matchesSearch(q, ['Mario Rossi'], phones), true, `"${q}" deve trovare +393331234567`);
  }
  assert.equal(matchesSearch('333 999 0000', ['Mario Rossi'], phones), false);
  // Numero salvato senza prefisso: la query col prefisso lo trova lo stesso.
  assert.equal(matchesSearch('+39 333 1234567', ['Anna'], ['333 1234567']), true);
  assert.equal(matchesSearch('0039 333 1234567', ['Anna'], ['0039 333 1234567']), true);
  // Parte finale del numero.
  assert.equal(matchesSearch('4567', ['Anna'], ['+39 333 123 4567']), true);
});

test('il prefisso 39 non viene tolto dai numeri corti e la query testuale non è telefonica', () => {
  assert.equal(isPhoneLikeQuery('NLM-SP-123'), false);
  assert.equal(isPhoneLikeQuery('12345'), false);
  assert.equal(isPhoneLikeQuery('+39 333 12'), true);
  assert.equal(matchesSearch('NLM-SP-1234', ['NLM-SP-1234 Mario']), true);
});

test('telefono parziale: prefisso scritto, trattini, parentesi e forma nazionale con lo 0', () => {
  // «+39 333»: il prefisso scritto si toglie anche dalle query corte.
  assert.equal(isPhoneLikeQuery('+39 333'), true);
  assert.equal(matchesSearch('+39 333', ['Anna'], ['333 1234567']), true);
  assert.equal(matchesSearch('+39 333', ['Anna'], ['+393331234567']), true);
  assert.equal(matchesSearch('0039 333', ['Anna'], ['3331234567']), true);
  assert.equal(matchesSearch('+39 333', ['Anna'], ['+39 347 000 1111']), false);
  // «333-12»: poche cifre con un trattino, cercate dentro il numero.
  assert.equal(isPhoneLikeQuery('333-12'), false);
  assert.equal(matchesSearch('333-12', ['Anna'], ['+39 333 123 4567']), true);
  assert.equal(matchesSearch('(333) 12', ['Anna'], ['+39 333 123 4567']), true);
  assert.equal(matchesSearch('333-99', ['Anna'], ['+39 333 123 4567']), false);
  assert.equal(matchesSearch('rossi 333-12', ['Mario Rossi'], ['+39 333 123 4567']), true);
  assert.equal(matchesSearch('rossi +39 333', ['Mario Rossi'], ['333 123 4567']), true);
  assert.equal(matchesSearch('bianchi 333-12', ['Mario Rossi'], ['+39 333 123 4567']), false);
  // «0044…»: prefisso estero con 00 e numero nazionale con lo 0 davanti.
  const uk = ['+44 7700 900123'];
  assert.equal(matchesSearch('0044 7700 900123', ['Emma'], uk), true);
  assert.equal(matchesSearch('0044 77', ['Emma'], uk), true);
  assert.equal(matchesSearch('07700 900123', ['Emma'], uk), true);
  assert.equal(matchesSearch('07700', ['Emma'], uk), true);
  assert.equal(matchesSearch('0044 7711', ['Emma'], uk), false);
  // I separatori restano validi nel testo: date, codici ordine ed email non cambiano.
  assert.equal(matchesSearch('31/12', ['Capodanno 31/12 Just Me']), true);
  assert.equal(matchesSearch('2026-12-31', ['Evento 2026-12-31']), true);
  assert.equal(matchesSearch('+39', ['Anna senza telefono']), false);
});

test('indice riutilizzabile e query vuota', () => {
  const index = buildSearchIndex(['Giulia Ferré', 'giulia@example.com'], ['+39 347 000 1111']);
  assert.equal(matchesSearchIndex(index, parseSearchQuery('')), true);
  assert.equal(matchesSearchIndex(index, parseSearchQuery('ferre giulia')), true);
  assert.equal(matchesSearchIndex(index, parseSearchQuery('3470001111')), true);
  assert.equal(matchesSearchIndex(index, parseSearchQuery('EXAMPLE.COM')), true);
});

test('contatti Eventbrite: nome invertito, telefono e nome evento', () => {
  const { database } = mergeCrmAttendances(
    emptyCrmDatabase(),
    [
      {
        id: 'att-1',
        eventbriteEventId: 'ev-1',
        eventName: 'Capodanno Just Me 2027',
        eventStartUtc: '2026-12-31T22:00:00.000Z',
        eventLocale: 'it',
        venueName: 'Just Me',
        orderId: 'EB-998877',
        ticketClassName: 'Tavolo',
        quantity: 2,
        registeredAt: '2026-11-01T10:00:00.000Z',
        changedAt: '2026-11-01T10:00:00.000Z',
        status: 'Attending',
        checkedIn: false,
        cancelled: false,
        refunded: false,
        contact: {
          name: 'Mário Rossi',
          firstName: 'Mário',
          lastName: 'Rossi',
          email: 'mario@example.com',
          phone: '+39 333 123 4567',
          preferredLocale: 'it',
          emailMarketingStatus: 'opted_in',
          permissionUpdatedAt: '2026-11-01T10:00:00.000Z',
        },
      },
    ],
    '2026-11-02T10:00:00.000Z',
  );
  assert.equal(filterCrmContacts(database, { query: 'rossi mario' }).length, 1);
  assert.equal(filterCrmContacts(database, { query: '0039 333 1234567' }).length, 1);
  assert.equal(filterCrmContacts(database, { query: 'capodanno just me' }).length, 1);
  assert.equal(filterCrmContacts(database, { query: 'EB-998877' }).length, 1);
  assert.equal(filterCrmContacts(database, { query: 'rossi luigi' }).length, 0);
});

test('parametri lista: ordinamento, pagina, VIP e ritorno sicuro', () => {
  assert.equal(parseSortParam('importo'), 'importo');
  assert.equal(parseSortParam('qualsiasi'), 'recenti');

  const page = paginateRows(Array.from({ length: 120 }, (_, i) => i), 3);
  assert.equal(page.page, 3);
  assert.equal(page.pageCount, 3);
  assert.equal(page.rows.length, 20);
  assert.equal(page.from, 101);
  assert.equal(paginateRows([1, 2], 9).page, 1);

  assert.equal(vipLevelFromTags(['Capodanno', 'vvip']), 'vvip');
  assert.deepEqual(tagsWithVipLevel(['VIP', 'Capodanno'], 'vvip'), ['VVIP', 'Capodanno']);
  assert.deepEqual(tagsWithVipLevel(['VIP', 'Capodanno'], 'none'), ['Capodanno']);
  assert.equal(vipFilterMatches('vip', 'vvip'), true);
  assert.equal(vipFilterMatches('vvip', 'vip'), false);

  assert.equal(safeCrmBackHref('/it/crm?vista=paid&q=rossi', '/it/crm'), '/it/crm?vista=paid&q=rossi');
  assert.equal(safeCrmBackHref('/it/crm', '/it/crm'), '/it/crm');
  assert.equal(safeCrmBackHref('https://evil.example/it/crm', '/it/crm'), null);
  assert.equal(safeCrmBackHref('//evil.example', '/it/crm'), null);
  assert.equal(safeCrmBackHref('/it/crmx', '/it/crm'), null);
  assert.equal(safeCrmBackHref('/it/crm?next=//evil', '/it/crm'), null);
  assert.equal(safeCrmBackHref(['/it/crm'], '/it/crm'), null);
});

test('stati Eventbrite in italiano e Instagram normalizzato', () => {
  assert.equal(eventbriteStatusLabel({ status: 'Attending' }), 'Presente');
  assert.equal(eventbriteStatusLabel({ status: 'Checked In' }), 'Entrato');
  assert.equal(eventbriteStatusLabel({ status: 'Attending', refunded: true }), 'Rimborsato');
  assert.equal(normalizeInstagramHandle('https://www.instagram.com/Nome.Utente_1/?hl=it'), 'nome.utente_1');
  assert.equal(normalizeInstagramHandle('@pippo'), 'pippo');
  assert.equal(normalizeInstagramHandle('non valido!'), '');
});
