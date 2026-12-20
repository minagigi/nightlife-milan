import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const vercelUrl = process.env.VERCEL_URL || '';
  if (
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') ||
    baseUrl.includes('vercel.app') ||
    (vercelUrl.endsWith('.vercel.app') && process.env.VERCEL_ENV === 'preview')
  ) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  // Aree private: valgono per tutti, anche per i bot con un gruppo proprio
  // (un bot con un gruppo suo ignora quello di '*', quindi vanno ripetute).
  const privatePaths = [
    '/api/',
    '/crm$',
    '/crm/',
    '/*/crm$',
    '/*/crm/',
    '/analytics$',
    '/analytics/',
    '/*/analytics$',
    '/*/analytics/',
    '/private/',
    '/cart$',
    '/cart/',
    '/cart?*',
    '/*/cart$',
    '/*/cart/',
    '/*/cart?*',
    '/checkout$',
    '/checkout/',
    '/checkout?*',
    '/*/checkout$',
    '/*/checkout/',
    '/*/checkout?*',
    '/account$',
    '/account/',
    '/account?*',
    '/*/account$',
    '/*/account/',
    '/*/account?*',
    '/thank-you$',
    '/thank-you/',
    '/thank-you?*',
    '/*/thank-you$',
    '/*/thank-you/',
    '/*/thank-you?*',
  ];
  const open = ['/', '/llms.txt', '/llms-full.txt', '/api/event-poster/'];

  // Bot di ricerca e AI con gruppo esplicito (regola 6 dic 2026, controllo:
  // flotta-siti-vercel-gsc-ga4/scripts/controlla_accesso_crawler_ai.py).
  const namedBots = [
    // motori di ricerca
    'Googlebot',
    'Bingbot',
    'Slurp',
    // OpenAI
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    // Anthropic
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'anthropic-ai',
    'Claude-Web',
    // Perplexity
    'PerplexityBot',
    'Perplexity-User',
    // altri assistenti
    'Google-Extended',
    'Applebot',
    'Applebot-Extended',
    'Meta-ExternalAgent',
    'Amazonbot',
    'CCBot',
    'YouBot',
  ];

  return {
    rules: [
      { userAgent: '*', allow: open, disallow: privatePaths },
      ...namedBots.map((userAgent) => ({ userAgent, allow: open, disallow: privatePaths })),
    ],
    sitemap: [
      `${baseUrl}/sitemap-index.xml`,
      `${baseUrl}/sitemap.xml`,
      `${baseUrl}/sitemap-core.xml`,
      `${baseUrl}/sitemap-clubs.xml`,
      `${baseUrl}/sitemap-capodanno.xml`,
      `${baseUrl}/sitemap-events.xml`,
      `${baseUrl}/sitemap-guides.xml`,
    ],
  };
}
