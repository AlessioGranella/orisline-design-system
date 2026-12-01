const LIVELLI: [string, string, React.CSSProperties, string][] = [
  ['Titolo · SemiBold', '64/68 · −3%', { fontSize: 'var(--ol-fs-h1)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1.06 }, 'Tu ti prendi cura dei pazienti.'],
  ['Sottotitolo · SemiBold', '32/40 · −1,5%', { fontSize: 'var(--ol-fs-h2)', fontWeight: 600, letterSpacing: '-.015em' }, 'OrisDent si prende cura dello studio.'],
  ['Testo · Light', '18–20 / 1,6', { fontSize: 'var(--ol-fs-body)', fontWeight: 300, color: 'var(--ol-fg-muted)' }, 'Agenda, cartella clinica, preventivi, fatture e adempimenti in un unico flusso, con i numeri dello studio sempre sotto controllo.'],
  ['Etichetta · Medium', '14 · maiuscolo +12%', {}, ''],
  ['Pulsante · Medium', '17', { fontSize: '1.0625rem', fontWeight: 500 }, 'Prenota una demo'],
  ['Dato · SemiBold', '72 · segno colorato', { fontSize: 'var(--ol-fs-dato)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1 }, ''],
];

export function Tipografia() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Fondamenta</span>
          <h1>Prompt</h1>
          <p className="ol-lead">Le lettere tonde riprendono il cerchio del simbolo: accogliente senza perdere autorevolezza. Gratuito (Google Fonts, licenza OFL), si usa ovunque.</p>
        </div>
        <div className="dx-demo" style={{ display: 'flex', gap: 48, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 180, lineHeight: .9, fontWeight: 600, letterSpacing: '-.04em' }}>Aa</span>
          <span style={{ fontSize: 180, lineHeight: .9, fontWeight: 300, letterSpacing: '-.04em', color: 'var(--ol-blu)' }}>Aa</span>
          <p style={{ fontSize: 22, lineHeight: 1.4, color: 'var(--ol-fg)', margin: 0 }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 · € % &amp; @ ( ) ?</p>
        </div>
        <table className="dx-tabella">
          <thead><tr><th>Peso</th><th>Uso</th></tr></thead>
          <tbody>
            <tr><td><span style={{ fontWeight: 600 }}>SemiBold 600</span></td><td>Titoli, «Oris», dati</td></tr>
            <tr><td><span style={{ fontWeight: 500 }}>Medium 500</span></td><td>Etichette, pulsanti, voci di menu</td></tr>
            <tr><td><span style={{ fontWeight: 400 }}>Regular 400</span></td><td>Elenchi, interfaccia</td></tr>
            <tr><td><span style={{ fontWeight: 300 }}>Light 300</span></td><td>Testi, sottotitoli, «Line»</td></tr>
          </tbody>
        </table>
      </section>
      <section className="dx-section">
        <h2>Gerarchie ◈</h2>
        {LIVELLI.map(([n, m, st, t]) => (
          <div className="dx-campione" key={n}>
            <small>{n}<br />{m}</small>
            {n.startsWith('Etichetta') ? <span className="ol-etichetta" style={{ margin: 0 }}>Per lo studio dentistico</span>
              : n.startsWith('Dato') ? <span style={st}>7.000<span style={{ color: 'var(--ol-blu)' }}>+</span></span>
              : <span style={st}>{t}</span>}
          </div>
        ))}
        <p className="ol-small" style={{ marginTop: 16 }}>Nei titoli la parola chiave può andare in Blu OrisLine (giallo su fondo scuro), mai più di una per titolo.</p>
      </section>
    </>
  );
}
