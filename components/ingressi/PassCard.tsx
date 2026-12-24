import { DOOR_URL, QR_BOX, qrPath } from '@/lib/qr';

/** Il biglietto da mostrare alla porta: QR nero su bianco, nome e avviso. */
export default function PassCard({ code, name, note }: { code: string; name: string; note: string }) {
  return (
    <figure className="mx-auto w-full max-w-sm border border-[#050505] bg-white text-[#050505]" data-pass-card>
      <svg viewBox={`0 0 ${QR_BOX} ${QR_BOX}`} role="img" aria-label={`QR · ${name}`} shapeRendering="crispEdges" className="block w-full">
        <rect width={QR_BOX} height={QR_BOX} fill="#fff" />
        <path d={qrPath(DOOR_URL + code)} fill="#050505" />
      </svg>
      <figcaption className="px-5 pb-5 text-center">
        <span className="block break-words font-display text-2xl font-bold leading-tight">{name}</span>
        <span className="mt-1 block text-sm font-semibold"><bdi>Aston × Circle · Madison Milano · 26/12</bdi></span>
        <span className="mt-1 block font-mono text-xs tracking-[0.08em] text-[#4A453E]"><bdi>{code}</bdi></span>
        <span className="mt-3 block text-sm leading-relaxed text-[#24201B]">{note}</span>
      </figcaption>
    </figure>
  );
}
