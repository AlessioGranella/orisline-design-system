import { useT } from '../lingua';

type Livello = { id: 'titolo' | 'sotto' | 'testo' | 'etichetta' | 'pulsante' | 'dato'; nome: [string, string]; misura: [string, string]; stile: React.CSSProperties; testo: [string, string] };

const LIVELLI: Livello[] = [
  { id: 'titolo', nome: ['Titolo · SemiBold', 'Heading · SemiBold'], misura: ['64/68 · −3%', '64/68 · −3%'], stile: { fontSize: 'var(--ol-fs-h1)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1.06 }, testo: ['Tu ti prendi cura dei pazienti.', 'You take care of your patients.'] },
  { id: 'sotto', nome: ['Sottotitolo · SemiBold', 'Subheading · SemiBold'], misura: ['32/40 · −1,5%', '32/40 · −1.5%'], stile: { fontSize: 'var(--ol-fs-h2)', fontWeight: 600, letterSpacing: '-.015em' }, testo: ['OrisDent si prende cura dello studio.', 'OrisDent takes care of the practice.'] },
  { id: 'testo', nome: ['Testo · Light', 'Body · Light'], misura: ['18–20 / 1,6', '18–20 / 1.6'], stile: { fontSize: 'var(--ol-fs-body)', fontWeight: 300, color: 'var(--ol-fg-muted)' }, testo: ['Agenda, cartella clinica, preventivi, fatture e adempimenti in un unico flusso, con i numeri dello studio sempre sotto controllo.', "Schedule, clinical records, estimates, invoices and compliance in one single flow, with the practice's numbers always under control."] },
  { id: 'etichetta', nome: ['Etichetta · Medium', 'Label · Medium'], misura: ['14 · maiuscolo +12%', '14 · uppercase +12%'], stile: {}, testo: ['Per lo studio dentistico', 'For the dental practice'] },
  { id: 'pulsante', nome: ['Pulsante · Medium', 'Button · Medium'], misura: ['17', '17'], stile: { fontSize: '1.0625rem', fontWeight: 500 }, testo: ['Prenota una demo', 'Book a demo'] },
  { id: 'dato', nome: ['Dato · SemiBold', 'Figure · SemiBold'], misura: ['72 · segno colorato', '72 · coloured sign'], stile: { fontSize: 'var(--ol-fs-dato)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1 }, testo: ['7.000', '7,000'] },
];

export function Tipografia() {
  const t = useT();
  const i = t(0, 1);
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Fondamenta', 'Foundations')}</span>
          <h1>Prompt</h1>
          <p className="ol-lead">{t(
            'Le lettere tonde riprendono il cerchio del simbolo: accogliente senza perdere autorevolezza. Gratuito (Google Fonts, licenza OFL), si usa ovunque.',
            'Its round letters echo the circle of the symbol: welcoming without losing authority. Free (Google Fonts, OFL licence), usable everywhere.')}</p>
        </div>
        <div className="dx-demo" style={{ display: 'flex', gap: 48, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 180, lineHeight: .9, fontWeight: 600, letterSpacing: '-.04em' }}>Aa</span>
          <span style={{ fontSize: 180, lineHeight: .9, fontWeight: 300, letterSpacing: '-.04em', color: 'var(--ol-blu)' }}>Aa</span>
          <p style={{ fontSize: 22, lineHeight: 1.4, color: 'var(--ol-fg)', margin: 0 }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 · € % &amp; @ ( ) ?</p>
        </div>
        <table className="dx-tabella">
          <thead><tr><th>{t('Peso', 'Weight')}</th><th>{t('Uso', 'Use')}</th></tr></thead>
          <tbody>
            <tr><td><span style={{ fontWeight: 600 }}>SemiBold 600</span></td><td>{t('Titoli, «Oris», dati', 'Headings, “Oris”, figures')}</td></tr>
            <tr><td><span style={{ fontWeight: 500 }}>Medium 500</span></td><td>{t('Etichette, pulsanti, voci di menu', 'Labels, buttons, menu items')}</td></tr>
            <tr><td><span style={{ fontWeight: 400 }}>Regular 400</span></td><td>{t('Elenchi, interfaccia', 'Lists, interface')}</td></tr>
            <tr><td><span style={{ fontWeight: 300 }}>Light 300</span></td><td>{t('Testi, sottotitoli, «Line»', 'Body text, subtitles, “Line”')}</td></tr>
          </tbody>
        </table>
      </section>
      <section className="dx-section">
        <h2>{t('Gerarchie ◈', 'Hierarchy ◈')}</h2>
        {LIVELLI.map(l => (
          <div className="dx-campione" key={l.id}>
            <small>{l.nome[i]}<br />{l.misura[i]}</small>
            {l.id === 'etichetta' ? <span className="ol-etichetta" style={{ margin: 0 }}>{l.testo[i]}</span>
              : l.id === 'dato' ? <span style={l.stile}>{l.testo[i]}<span style={{ color: 'var(--ol-blu)' }}>+</span></span>
              : <span style={l.stile}>{l.testo[i]}</span>}
          </div>
        ))}
        <p className="ol-small" style={{ marginTop: 16 }}>{t(
          'Nei titoli la parola chiave può andare in Blu OrisLine (giallo su fondo scuro), mai più di una per titolo.',
          'In headings the keyword can be set in OrisLine Blue (yellow on dark backgrounds), never more than one per heading.')}</p>
      </section>
    </>
  );
}
