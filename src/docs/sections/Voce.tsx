import { messaggi, architettura } from '../../tokens';
import { Logo } from '../../components/Logo';
import { Pulsante } from '../../components/Base';

const chip = (t: string, no = false) => (
  <span key={t} style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 999, fontSize: 'var(--ol-fs-small)', margin: '0 8px 8px 0',
    background: no ? 'transparent' : 'var(--ol-nebbia)', border: no ? '1px solid var(--ol-border)' : 0, color: no ? 'var(--ol-ardesia)' : 'var(--ol-notte)',
    textDecoration: no ? 'line-through' : 'none', textDecorationColor: 'var(--ol-errore)' }}>{t}</span>
);

export function Architettura() {
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">Partire da qui · proposta</span>
        <h1>Una marca madre, <em>due famiglie</em></h1>
        <p className="ol-lead">Modello a sub-brand: OrisLine firma l'offerta; OrisDent e OrisLab restano i nomi che studi e laboratori riconoscono.</p>
      </div>
      <div className="dx-demo dx-demo--notte" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <Logo versione="negativo-colori" altezza={52} />
        <span style={{ color: 'var(--ol-on-dark-muted)', fontSize: 'var(--ol-fs-small)' }}>Marca madre · dal 1995 · gruppo Henry Schein One</span>
      </div>
      <div className="dx-griglia dx-griglia--2">
        {architettura.famiglie.map(f => (
          <div className="ol-scheda" key={f.nome}>
            <div><span className="ol-etichetta">{f.per}</span><h3 style={{ fontSize: 40 }}>{f.nome}</h3></div>
            <div>{f.varianti.map(v => chip(v))}</div>
          </div>
        ))}
      </div>
      <h2>Servizi aggiuntivi</h2>
      <p>Solo lettering, organizzati per funzione e associati alle varianti compatibili.</p>
      <div>{architettura.servizi.map(s => chip(s))}</div>
      <div className="dx-note dx-note--derivato" style={{ marginTop: 24 }}>
        <p>Le firme di famiglia OrisDent e OrisLab, coordinate con OrisLine, sono da disegnare. Fino ad allora i nomi si scrivono in testo, in Prompt SemiBold.</p>
      </div>
    </section>
  );
}

export function Voce() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Partire da qui</span>
          <h1>Esperto, concreto, <em>vicino</em></h1>
          <p className="ol-lead">{messaggi.personalita}</p>
        </div>
        <h2>Promessa</h2>
        <p className="ol-lead" style={{ color: 'var(--ol-notte)' }}>{messaggi.promessa}</p>
        <div className="dx-griglia dx-griglia--3">
          {messaggi.pilastri.map((p, i) => (
            <div className={`ol-scheda${i === 2 ? ' ol-scheda--scura' : ''}`} key={p.n}>
              <span className="ol-scheda__n">{p.n} · {p.nome}</span>
              <div><h3>{p.titolo}</h3><p>{p.testo}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="dx-section">
        <h2>Cinque principi</h2>
        <div className="dx-scroll">
          <table className="dx-tabella">
            <thead><tr><th>Principio</th><th>Sì</th><th>No</th></tr></thead>
            <tbody>{messaggi.principi.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="dx-griglia dx-griglia--2">
          <div><h4>Parole da usare</h4>{messaggi.paroleSi.map(w => chip(w))}</div>
          <div><h4>Parole da evitare</h4>{messaggi.paroleNo.map(w => chip(w, true))}</div>
        </div>
      </section>
      <section className="dx-section">
        <h2>Inviti all'azione e forma</h2>
        <div className="dx-demo dx-row"><Pulsante>{messaggi.cta.primaria}</Pulsante><Pulsante tipo="secondario">{messaggi.cta.consulenziale}</Pulsante></div>
        <p>Una sola formula per la demo in tutto il sito (da decidere). «Tu» ovunque; forma impersonale su privacy, cookie e dati societari.</p>
        <p><strong>OrisDent Q</strong> e <strong>OrisDent Air</strong> per esteso alla prima citazione, poi Q e Air, con «installato» e «in cloud». Sempre «servizi aggiuntivi», mai add-on o moduli. L'AI non va nel titolo: si racconta il risultato.</p>
        <div className="dx-note"><p>Ogni numero deve avere una fonte interna. Le regole complete sui claim sono nel messaging framework (documento interno).</p></div>
      </section>
    </>
  );
}
