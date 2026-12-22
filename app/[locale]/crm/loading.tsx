/** Attesa con i colori delle pagine chiare: prima era nera e a ogni cambio pagina lo schermo lampeggiava. */
export default function CrmLoading() {
  return (
    <main className="crm-shell c360 c360-page" aria-busy="true">
      <div className="c360-wrap">
        <p className="c360-muted" role="status" style={{ margin: 0 }}>
          Caricamento…
        </p>
        <div className="crm-wait" aria-hidden="true" />
        <div className="crm-wait crm-wait--tall" aria-hidden="true" />
      </div>
    </main>
  );
}
