import Link from '@/components/LocalizedLink';
import { capodannoPath } from '@/lib/capodanno/routes';
import { getCapodannoPillarLink } from '@/lib/capodanno/pillarMilano2027';

/**
 * Rimando contestuale alla pagina pilastro «Capodanno Milano 2027» da schede
 * evento, hub di categoria e guide. L'ancora cambia da pagina a pagina (hash
 * stabile di `seed`), cosi' il testo del link non e' identico ovunque.
 */
export default function CapodannoPillarContextLink({
  locale,
  seed,
  tone = 'dark',
  className = '',
}: {
  locale: string;
  seed: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const { lead, anchor } = getCapodannoPillarLink(locale, seed);
  const textClass = tone === 'dark' ? 'text-[#C2B9AA]' : 'text-[#3D3830]';
  const linkClass =
    tone === 'dark'
      ? 'font-semibold text-[#F6F1E7] underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]'
      : 'font-semibold text-[#050505] underline decoration-[#050505]/50 underline-offset-2 hover:decoration-[#050505]';
  return (
    <p data-capodanno-pillar-link="true" className={`text-sm leading-relaxed sm:text-base ${textClass} ${className}`}>
      {lead ? <>{lead} </> : null}
      <Link href={capodannoPath(locale)} locale={locale} prefetch={false} className={linkClass}>
        {anchor}
      </Link>
      {lead ? '.' : ' →'}
    </p>
  );
}
