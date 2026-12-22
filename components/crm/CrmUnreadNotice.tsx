/** Un ordine presente ma non letto non deve sparire in silenzio dai totali. */
export default function CrmUnreadNotice({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <p role="alert" className="crm-unread">
      {count === 1 ? 'Un ordine non si è letto' : `${count} ordini non si sono letti`} dall&apos;archivio: i totali di questa
      pagina non sono completi. Ricarica tra qualche secondo.
    </p>
  );
}
