import crypto from 'node:crypto';

// IP del visitatore come lo vede Vercel. Su Vercel `x-forwarded-for` e
// `x-real-ip` li scrive la piattaforma (un valore mandato dal client viene
// sostituito), quindi il primo indirizzo è affidabile.
export function clientIpFromRequest(request: Request): string {
  const forwarded = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const real = (request.headers.get('x-real-ip') || '').trim();
  return (forwarded || real).slice(0, 64);
}

// Impronta dell'IP da salvare nei record: serve solo a riconoscere che più
// carrelli arrivano dalla stessa connessione, senza conservare l'indirizzo.
export function hashClientIp(ip: string): string | undefined {
  const clean = ip.trim().toLowerCase();
  if (!clean) return undefined;
  return crypto.createHash('sha256').update(`nlm-client-ip:${clean}`).digest('hex').slice(0, 24);
}

export function clientIpHashFromRequest(request: Request): string | undefined {
  return hashClientIp(clientIpFromRequest(request));
}
