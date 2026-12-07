import { cookies, headers } from 'next/headers';
import {
  ANALYTICS_MASTER_COOKIE,
  verifyAnalyticsMasterCookie,
  verifyBasicAuthHeader,
} from '@/lib/analyticsMasterAuth';

// Controllo d'accesso della dashboard /analytics fatto dal server, a ogni
// richiesta. Non ci si affida solo al middleware: una variante del percorso
// che il middleware non riconosce (es. /ANALYTICS) non deve mai mostrare dati.
export async function isAnalyticsRequestAuthorized(): Promise<boolean> {
  const [ck, hd] = await Promise.all([cookies(), headers()]);
  if (await verifyAnalyticsMasterCookie(ck.get(ANALYTICS_MASTER_COOKIE)?.value)) {
    return true;
  }
  return verifyBasicAuthHeader(hd.get('authorization'));
}
