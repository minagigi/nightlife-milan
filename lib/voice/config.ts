/** Chiamata a voce con Luis dentro il sito. Pagina di prova non collegata da nessuna parte. */
export const VOICE_TEST_SLUG = 'prova-alex-k7m4x';
/** Id pubblico: senza URL firmato dal server l'agente rifiuta la chiamata. */
export const VOICE_AGENT_ID = 'agent_4501m9v0fvd5e049amesq53wppq8';

// Pagina di prova e pagina pubblica `concierge-call` (lib/voice/callLink.ts). 16 dic: la pubblica mancava, quindi
// la sua CSP non permetteva wss://*.elevenlabs.io e ogni chiamata finiva in «Luis non è raggiungibile».
const VOICE_PATH_RE = new RegExp(`^(?:/[a-z]{2})?/(?:${VOICE_TEST_SLUG}|concierge-call)/?$`, 'i');

export function isVoiceCallPath(pathname: string): boolean {
  return VOICE_PATH_RE.test(pathname);
}

export type VoiceLang = 'it' | 'en';

export type VoiceCard = {
  slug: string;
  name: string;
  from: number;
  fee: number;
  image: string;
  href: string;
};
