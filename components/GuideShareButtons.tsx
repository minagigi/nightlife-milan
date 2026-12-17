'use client';

import { Share2, Link as LinkIcon } from 'lucide-react';
import { useState } from 'react';

const SHARE_LABELS_35: Record<string, { share: string; wa: string; copy: string; copied: string }> = {
  en: { share: 'Share', wa: 'Share on WhatsApp', copy: 'Copy link', copied: 'Copied' },
  it: { share: 'Condividi', wa: 'Condividi su WhatsApp', copy: 'Copia link', copied: 'Copiato' },
  es: { share: 'Compartir', wa: 'Compartir en WhatsApp', copy: 'Copiar enlace', copied: 'Copiado' },
  fr: { share: 'Partager', wa: 'Partager sur WhatsApp', copy: 'Copier le lien', copied: 'Copié' },
  de: { share: 'Teilen', wa: 'Auf WhatsApp teilen', copy: 'Link kopieren', copied: 'Kopiert' },
  pt: { share: 'Partilhar', wa: 'Partilhar no WhatsApp', copy: 'Copiar ligação', copied: 'Copiado' },
  nl: { share: 'Delen', wa: 'Delen via WhatsApp', copy: 'Link kopiëren', copied: 'Gekopieerd' },
  ru: { share: 'Поделиться', wa: 'Поделиться в WhatsApp', copy: 'Копировать ссылку', copied: 'Скопировано' },
  tr: { share: 'Paylaş', wa: 'WhatsApp ile paylaş', copy: 'Bağlantıyı kopyala', copied: 'Kopyalandı' },
  zh: { share: '分享', wa: '分享到 WhatsApp', copy: '复制链接', copied: '已复制' },
  ar: { share: 'مشاركة', wa: 'مشاركة عبر واتساب', copy: 'نسخ الرابط', copied: 'تم النسخ' },
  pl: { share: 'Udostępnij', wa: 'Udostępnij na WhatsApp', copy: 'Kopiuj link', copied: 'Skopiowano' },
  ro: { share: 'Distribuie', wa: 'Distribuie pe WhatsApp', copy: 'Copiază linkul', copied: 'Copiat' },
  bg: { share: 'Сподели', wa: 'Сподели в WhatsApp', copy: 'Копирай връзката', copied: 'Копирано' },
  hr: { share: 'Podijeli', wa: 'Podijeli na WhatsAppu', copy: 'Kopiraj poveznicu', copied: 'Kopirano' },
  cs: { share: 'Sdílet', wa: 'Sdílet na WhatsAppu', copy: 'Kopírovat odkaz', copied: 'Zkopírováno' },
  da: { share: 'Del', wa: 'Del på WhatsApp', copy: 'Kopiér link', copied: 'Kopieret' },
  et: { share: 'Jaga', wa: 'Jaga WhatsAppis', copy: 'Kopeeri link', copied: 'Kopeeritud' },
  fi: { share: 'Jaa', wa: 'Jaa WhatsAppissa', copy: 'Kopioi linkki', copied: 'Kopioitu' },
  el: { share: 'Κοινοποίηση', wa: 'Κοινοποίηση στο WhatsApp', copy: 'Αντιγραφή συνδέσμου', copied: 'Αντιγράφηκε' },
  hu: { share: 'Megosztás', wa: 'Megosztás WhatsAppon', copy: 'Link másolása', copied: 'Másolva' },
  ga: { share: 'Roinn', wa: 'Roinn ar WhatsApp', copy: 'Cóipeáil nasc', copied: 'Cóipeáilte' },
  lv: { share: 'Dalīties', wa: 'Dalīties WhatsApp', copy: 'Kopēt saiti', copied: 'Nokopēts' },
  lt: { share: 'Dalintis', wa: 'Dalintis per WhatsApp', copy: 'Kopijuoti nuorodą', copied: 'Nukopijuota' },
  mt: { share: 'Aqsam', wa: 'Aqsam fuq WhatsApp', copy: 'Ikkopja l-link', copied: 'Ikkupjat' },
  sk: { share: 'Zdieľať', wa: 'Zdieľať cez WhatsApp', copy: 'Kopírovať odkaz', copied: 'Skopírované' },
  sl: { share: 'Deli', wa: 'Deli na WhatsAppu', copy: 'Kopiraj povezavo', copied: 'Kopirano' },
  sv: { share: 'Dela', wa: 'Dela på WhatsApp', copy: 'Kopiera länk', copied: 'Kopierad' },
  no: { share: 'Del', wa: 'Del på WhatsApp', copy: 'Kopier lenke', copied: 'Kopiert' },
  is: { share: 'Deila', wa: 'Deila á WhatsApp', copy: 'Afrita tengil', copied: 'Afritað' },
  uk: { share: 'Поділитися', wa: 'Поділитися у WhatsApp', copy: 'Копіювати посилання', copied: 'Скопійовано' },
  sq: { share: 'Ndaj', wa: 'Ndaj në WhatsApp', copy: 'Kopjo lidhjen', copied: 'Kopjuar' },
  sr: { share: 'Подели', wa: 'Подели на WhatsApp', copy: 'Копирај линк', copied: 'Копирано' },
  bs: { share: 'Podijeli', wa: 'Podijeli na WhatsApp', copy: 'Kopiraj link', copied: 'Kopirano' },
  mk: { share: 'Сподели', wa: 'Сподели на WhatsApp', copy: 'Копирај линк', copied: 'Копирано' },
};

export default function GuideShareButtons({
  url,
  title,
  locale = 'en',
  variant = 'dark',
}: {
  url: string;
  title: string;
  locale?: string;
  variant?: 'dark' | 'light';
}) {
  const [copied, setCopied] = useState(false);
  const lb = SHARE_LABELS_35[locale] || SHARE_LABELS_35.en;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
  };

  const isLight = variant === 'light';
  const wrapClass = isLight
    ? 'flex items-center gap-3'
    : 'flex items-center gap-4 mt-8 pt-8';
  const labelClass = isLight
    ? 'text-sm text-[#050505] font-semibold'
    : 'text-sm text-[#C9C7C2] font-semibold';
  const btnClass = isLight
    ? 'min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#EAE3D5] text-[#050505] hover:bg-[#050505] hover:text-[#FFFFFF] transition-colors'
    : 'min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#141311] text-[#F6F1E7] hover:bg-[#FFFFFF] hover:text-[#050505] transition-colors';

  return (
    <div className={wrapClass}>
      <span className={labelClass}>{lb.share}</span>
      <button
        type="button"
        onClick={handleWhatsApp}
        className={btnClass}
        aria-label={lb.wa}
      >
        <Share2 className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className={`${btnClass} relative`}
        aria-label={lb.copy}
      >
        <LinkIcon className="w-4 h-4" />
        {copied && (
          <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-[14px] font-semibold bg-[#25D366] text-[#050505] px-2.5 py-1 whitespace-nowrap">
            {lb.copied}
          </span>
        )}
      </button>
    </div>
  );
}
