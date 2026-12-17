import { messaggi, architettura } from '../../tokens';
import { messaggiEN, architetturaEN } from '../en';
import { Logo } from '../../components/Logo';
import { Pulsante } from '../../components/Base';
import { useT } from '../lingua';

const chip = (t: string, no = false) => (
  <span key={t} style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 999, fontSize: 'var(--ol-fs-small)', margin: '0 8px 8px 0',
    background: no ? 'transparent' : 'var(--ol-nebbia)', border: no ? '1px solid var(--ol-border)' : 0, color: no ? 'var(--ol-ardesia)' : 'var(--ol-notte)',
    textDecoration: no ? 'line-through' : 'none', textDecorationColor: 'var(--ol-errore)' }}>{t}</span>
);

export function Architettura() {
  const t = useT();
  const famiglie = t<readonly { nome: string; per: string; varianti: readonly string[] }[]>(architettura.famiglie, architetturaEN.famiglie);
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">{t('Partire da qui · proposta', 'Start here · proposal')}</span>
        {t(<h1>Una marca madre, <em>due famiglie</em></h1>, <h1>One parent brand, <em>two families</em></h1>)}
        <p className="ol-lead">{t(
          "Modello a sub-brand: OrisLine firma l'offerta; OrisDent e OrisLab restano i nomi che studi e laboratori riconoscono.",
          'Sub-brand model: OrisLine endorses the offer; OrisDent and OrisLab remain the names that practices and labs recognise.')}</p>
      </div>
      <div className="dx-demo dx-demo--notte" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <Logo versione="negativo-colori" altezza={52} />
        <span style={{ color: 'var(--ol-on-dark-muted)', fontSize: 'var(--ol-fs-small)' }}>{t('Marca madre · dal 1995 · gruppo Henry Schein One', 'Parent brand · since 1995 · Henry Schein One group')}</span>
      </div>
      <div className="dx-griglia dx-griglia--2">
        {famiglie.map(f => (
          <div className="ol-scheda" key={f.nome}>
            <div><span className="ol-etichetta">{f.per}</span><h3 style={{ fontSize: 40 }}>{f.nome}</h3></div>
            <div>{f.varianti.map(v => chip(v))}</div>
          </div>
        ))}
      </div>
      <h2>{t('Servizi aggiuntivi', 'Add-on services')}</h2>
      <p>{t('Solo lettering, organizzati per funzione e associati alle varianti compatibili.', 'Lettering only, grouped by function and linked to the compatible versions.')}</p>
      <div>{architettura.servizi.map(s => chip(s))}</div>
      <div className="dx-note dx-note--derivato" style={{ marginTop: 24 }}>
        <p>{t(
          'Le firme di famiglia OrisDent e OrisLab, coordinate con OrisLine, sono da disegnare. Fino ad allora i nomi si scrivono in testo, in Prompt SemiBold.',
          'The OrisDent and OrisLab family signatures, coordinated with OrisLine, are still to be designed. Until then the names are set as text, in Prompt SemiBold.')}</p>
      </div>
    </section>
  );
}

export function Voce() {
  const t = useT();
  const m = t<typeof messaggiEN>(messaggi as unknown as typeof messaggiEN, messaggiEN);
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Partire da qui', 'Start here')}</span>
          {t(<h1>Esperto, concreto, <em>vicino</em></h1>, <h1>Expert, practical, <em>close</em></h1>)}
          <p className="ol-lead">{m.personalita}</p>
        </div>
        <h2>{t('Promessa', 'Promise')}</h2>
        <p className="ol-lead" style={{ color: 'var(--ol-notte)' }}>{m.promessa}</p>
        <div className="dx-griglia dx-griglia--3">
          {m.pilastri.map((p, i) => (
            <div className={`ol-scheda${i === 2 ? ' ol-scheda--scura' : ''}`} key={p.n}>
              <span className="ol-scheda__n">{p.n} · {p.nome}</span>
              <div><h3>{p.titolo}</h3><p>{p.testo}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="dx-section">
        <h2>{t('Cinque principi', 'Five principles')}</h2>
        <div className="dx-scroll">
          <table className="dx-tabella">
            <thead><tr><th>{t('Principio', 'Principle')}</th><th>{t('Sì', 'Do')}</th><th>{t('No', "Don't")}</th></tr></thead>
            <tbody>{m.principi.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="dx-griglia dx-griglia--2">
          <div><h4>{t('Parole da usare', 'Words to use')}</h4>{m.paroleSi.map(w => chip(w))}</div>
          <div><h4>{t('Parole da evitare', 'Words to avoid')}</h4>{m.paroleNo.map(w => chip(w, true))}</div>
        </div>
        {t(null, <p className="ol-small">The site copy is in Italian: these words are translated here for reference. The rules apply to the Italian originals.</p>)}
      </section>
      <section className="dx-section">
        <h2>{t("Inviti all'azione e forma", 'Calls to action and style')}</h2>
        <div className="dx-demo dx-row"><Pulsante>{m.cta.primaria}</Pulsante><Pulsante tipo="secondario">{m.cta.consulenziale}</Pulsante></div>
        {t(
          <>
            <p>Una sola formula per la demo in tutto il sito (da decidere). «Tu» ovunque; forma impersonale su privacy, cookie e dati societari.</p>
            <p><strong>OrisDent Q</strong> e <strong>OrisDent Air</strong> per esteso alla prima citazione, poi Q e Air, con «installato» e «in cloud». Sempre «servizi aggiuntivi», mai add-on o moduli. L'AI non va nel titolo: si racconta il risultato.</p>
          </>,
          <>
            <p>One single wording for the demo across the whole site (to be decided). Informal “you” (Italian «tu») everywhere; impersonal style for privacy, cookies and company details.</p>
            <p><strong>OrisDent Q</strong> and <strong>OrisDent Air</strong> written in full the first time, then Q and Air, with “on-premise” and “cloud”. Always “add-on services” (Italian «servizi aggiuntivi»), never “add-ons” or “modules”. AI never goes in the headline: tell the result instead.</p>
          </>)}
        <div className="dx-note"><p>{t(
          'Ogni numero deve avere una fonte interna. Le regole complete sui claim sono nel messaging framework (documento interno).',
          'Every number needs an internal source. The full rules on claims are in the messaging framework (internal document).')}</p></div>
      </section>
    </>
  );
}
