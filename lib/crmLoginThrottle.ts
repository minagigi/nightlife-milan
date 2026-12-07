import { createFailureThrottle } from '@/lib/failureThrottle';

// Limite ai tentativi sbagliati del login CRM. Il ritardo fisso dopo un errore
// non basta: richieste in parallelo lo aggirano.
//   - per connessione: oltre 5 errori in 15 minuti la connessione aspetta;
//   - in totale: oltre 300 errori da tutte le connessioni il login si ferma per
//     tutti fino alla finestra dopo. Il recupero credenziali resta disponibile.

export const CRM_LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const CRM_LOGIN_MAX_FAILURES_PER_IP = 5;
export const CRM_LOGIN_MAX_FAILURES_GLOBAL = 300;

const throttle = createFailureThrottle({
  name: 'crm-login',
  prefix: 'crm/v1/login-throttle/',
  windowMs: CRM_LOGIN_WINDOW_MS,
  maxPerKey: CRM_LOGIN_MAX_FAILURES_PER_IP,
  maxGlobal: CRM_LOGIN_MAX_FAILURES_GLOBAL,
});

export function crmLoginBlocked(ip: string, now = Date.now()): Promise<boolean> {
  return throttle.isBlocked(ip, now);
}

export function recordCrmLoginFailure(ip: string, now = Date.now()): Promise<void> {
  return throttle.recordFailure(ip, now);
}
