'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

/**
 * Pulsante d'invio dei moduli CRM: mentre l'azione è in corso resta disattivato, così un secondo
 * clic non ripete l'operazione (doppia email, doppia eliminazione). Le classi arrivano da fuori.
 */
export default function CrmSubmitButton({
  children,
  className,
  style,
  name,
  value,
  ariaLabel,
  title,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  name?: string;
  value?: string;
  ariaLabel?: string;
  title?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className}
      style={pending ? { ...style, opacity: 0.6, cursor: 'progress' } : style}
      name={name}
      value={value}
      aria-label={ariaLabel}
      title={title}
      disabled={pending}
      aria-busy={pending}
    >
      {children}
    </button>
  );
}
