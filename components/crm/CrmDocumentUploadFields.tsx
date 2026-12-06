'use client';

import { useEffect, useRef, useState } from 'react';

const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 10;

function megabytes(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',');
}

/**
 * Campo file e pulsante del modulo «Carica documenti» (il modulo resta quello della scheda). Prima
 * dell'invio controlla nel browser i due limiti del caricamento: 4 MB in totale e 10 file per volta.
 * Senza questo controllo un invio troppo grande falliva con una pagina d'errore del server.
 */
export default function CrmDocumentUploadFields() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [warning, setWarning] = useState('');
  const [chosen, setChosen] = useState(0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;
    const onSubmit = () => setSending(true);
    form.addEventListener('submit', onSubmit);
    return () => form.removeEventListener('submit', onSubmit);
  }, []);

  function check(files: FileList | null): void {
    const list = files ? Array.from(files) : [];
    const total = list.reduce((sum, f) => sum + f.size, 0);
    setChosen(list.length);
    if (list.length > MAX_FILES) {
      setWarning(`Hai scelto ${list.length} file: se ne possono caricare al massimo ${MAX_FILES} per volta. Togline qualcuno e carica gli altri dopo.`);
    } else if (total > MAX_TOTAL_BYTES) {
      setWarning(`I file scelti pesano ${megabytes(total)} MB in tutto: il limite è 4 MB per caricamento. Caricane meno per volta o riduci il peso.`);
    } else {
      setWarning('');
    }
  }

  return (
    <>
      <label style={{ flex: '1 1 260px' }}>
        Carica PDF, PNG, JPG o WebP (fino a 4 MB in tutto e 10 file per volta)
        <input
          ref={inputRef}
          type="file"
          name="files"
          multiple
          required
          accept="application/pdf,image/png,image/jpeg,image/webp"
          aria-invalid={warning ? true : undefined}
          onChange={(e) => check(e.currentTarget.files)}
          style={{ minHeight: 44 }}
        />
      </label>
      <button
        type="submit"
        className="c360-btn"
        disabled={Boolean(warning) || sending}
        aria-busy={sending}
        style={sending ? { opacity: 0.6, cursor: 'progress' } : undefined}
      >
        {sending ? 'Caricamento in corso' : chosen > 1 ? `Carica ${chosen} documenti` : 'Carica documenti'}
      </button>
      {warning && (
        <p role="alert" style={{ flex: '1 1 100%', margin: 0, fontWeight: 600, color: '#b52d16' }}>
          {warning}
        </p>
      )}
    </>
  );
}
