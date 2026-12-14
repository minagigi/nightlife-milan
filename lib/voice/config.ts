/** Chiamata a voce con Alex dentro il sito. Pagina di prova non collegata da nessuna parte. */
export const VOICE_TEST_SLUG = 'prova-alex-k7m4x';
export const VOICE_MAX_SECONDS = 180;
/** A questo punto il client avvisa Alex che deve chiudere. */
export const VOICE_WARN_SECONDS = 145;
/** Id pubblico: senza URL firmato dal server l'agente rifiuta la chiamata. */
export const VOICE_AGENT_ID = 'agent_4501m9v0fvd5e049amesq53wppq8';

const VOICE_PATH_RE = new RegExp(`^(?:/[a-z]{2})?/${VOICE_TEST_SLUG}/?$`, 'i');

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
