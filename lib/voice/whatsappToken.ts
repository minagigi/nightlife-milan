import crypto from 'node:crypto';

// Il numero WhatsApp del cliente viaggia firmato dal server: il browser non può cambiarlo a metà chiamata.
// Nel gettone c'è anche l'id della chiamata, che lega i minuti prenotati, il link di pagamento e la scheda CRM.
const secret = () => process.env.VOICE_WA_SECRET || process.env.ELEVENLABS_API_KEY || '';
const sign = (body: string) => crypto.createHmac('sha256', secret()).update(body).digest('base64url');

export type VoiceCaller = { digits: string; lang: string; name: string; id: string; call: string };

export function makeVoiceWaToken(
  digits: string,
  lang: string,
  name: string,
  call = '',
  ttlMs = 3 * 60 * 60 * 1000,
): string {
  const body = Buffer.from(JSON.stringify({ d: digits, l: lang, n: name, c: call, e: Date.now() + ttlMs })).toString(
    'base64url',
  );
  return `${body}.${sign(body)}`;
}

export function readVoiceWaToken(token: string): VoiceCaller | null {
  const [body, mac] = String(token || '').split('.');
  if (!body || !mac || !secret()) return null;
  const want = Buffer.from(sign(body));
  const got = Buffer.from(mac);
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return null;
  try {
    const { d, l, n, c, e } = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (typeof d !== 'string' || typeof e !== 'number' || e < Date.now()) return null;
    return {
      digits: d,
      lang: typeof l === 'string' ? l : 'en',
      name: typeof n === 'string' ? n : '',
      call: typeof c === 'string' ? c : '',
      id: mac.slice(0, 16),
    };
  } catch {
    return null;
  }
}
