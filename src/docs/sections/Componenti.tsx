import { Pulsante, Fascia, Etichetta, Scheda, Dato, ElencoLinea, Notifica } from '../../components/Base';
import { Logo, Icona } from '../../components/Logo';
import { Codice } from '../Codice';
import { useT } from '../lingua';

const FONDI_EN = { bianco: 'white', nebbia: 'mist', notte: 'night blue', blu: 'OrisLine Blue' } as const;

export function Componenti() {
  const t = useT();
  const demo = t('Prenota una demo', 'Book a demo');
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Costruire', 'Build')}</span>
          <h1>{t('Componenti', 'Components')}</h1>
          {t(
            <p className="ol-lead">React in <code>src/components/</code>, stili in <code>src/styles/components.css</code> (prefisso <code>ol-</code>). Solo token semantici.</p>,
            <p className="ol-lead">React in <code>src/components/</code>, styles in <code>src/styles/components.css</code> (<code>ol-</code> prefix). Semantic tokens only. Component and prop names are in Italian.</p>)}
        </div>

        <h2>{t('Pulsante', 'Button')}{t(null, <> <code style={{ fontSize: '.5em' }}>{'<Pulsante>'}</code></>)}</h2>
        <p>{t('Il colore lo decide il fondo: Blu OrisLine su chiaro, giallo su scuro. ◈', 'The background sets the colour: OrisLine Blue on light, yellow on dark. ◈')}</p>
        <div className="dx-demo dx-row"><Pulsante>{demo}</Pulsante><Pulsante tipo="secondario">{t('Scopri OrisDent', 'Discover OrisDent')}</Pulsante></div>
        <div className="dx-demo dx-demo--notte dx-row"><Pulsante fondo="scuro">{demo}</Pulsante><Pulsante fondo="scuro" tipo="secondario">{t('Scopri OrisLab', 'Discover OrisLab')}</Pulsante></div>
        <Codice>{t(`<Pulsante>Prenota una demo</Pulsante>
<Pulsante ⟦fondo="scuro"⟧>Prenota una demo</Pulsante>
<Pulsante ⟦tipo="secondario"⟧>Scopri OrisDent</Pulsante>`, `<Pulsante>Book a demo</Pulsante>
<Pulsante ⟦fondo="scuro"⟧>Book a demo</Pulsante>      // fondo = background: "chiaro" (light) | "scuro" (dark)
<Pulsante ⟦tipo="secondario"⟧>Discover OrisDent</Pulsante>  // tipo = "primario" | "secondario"`)}</Codice>

        <h2>{t('Logo e icona', 'Logo and icon')}</h2>
        <div className="dx-demo dx-row" style={{ gap: 40 }}><Logo altezza={44} /><Logo forma="verticale" altezza={56} /><Logo forma="simbolo" altezza={44} /><Icona lato={72} /></div>
        <Codice>{t(`<Logo ⟦forma="orizzontale"⟧ ⟦versione="colori"⟧ altezza={44} />
<Logo forma="verticale" versione="negativo-colori" altezza={56} />
<Icona fondo="notte" lato={72} />`, `<Logo ⟦forma="orizzontale"⟧ ⟦versione="colori"⟧ altezza={44} />   // forma = shape, altezza = symbol height
<Logo forma="verticale" versione="negativo-colori" altezza={56} />
<Icona fondo="notte" lato={72} />   // lato = side in px`)}</Codice>

        <h2>{t('Fascia', 'Band')}{t(null, <> <code style={{ fontSize: '.5em' }}>{'<Fascia>'}</code></>)}</h2>
        <p>{t('Sezione a tutta larghezza con il contenitore condiviso da 1440 px. Quattro fondi, tutti pieni.', 'Full-width section with the shared 1440 px container. Four backgrounds, all flat.')}</p>
        {(['bianco', 'nebbia', 'notte', 'blu'] as const).map(f => (
          <div className="dx-fascia-demo" key={f}>
            <Fascia fondo={f}>
              <Etichetta>{t(`Fondo ${f}`, `${FONDI_EN[f]} background`)}</Etichetta>
              {t(<h2>OrisDent si prende cura <em>dello studio</em></h2>, <h2>OrisDent takes care <em>of the practice</em></h2>)}
              <p>{t('Agenda, cartella clinica, preventivi e fatture in un unico flusso.', 'Schedule, clinical records, estimates and invoices in one single flow.')}</p>
              <Pulsante fondo={f === 'notte' || f === 'blu' ? 'scuro' : 'chiaro'}>{demo}</Pulsante>
            </Fascia>
          </div>
        ))}
        <p className="ol-small">{t(
          'Su Blu OrisLine il pulsante giallo regge bene; la parola chiave diventa bianca Light.',
          'On OrisLine Blue the yellow button works well; the keyword turns white Light.')}</p>

        <h2>{t('Scheda', 'Card')}{t(null, <> <code style={{ fontSize: '.5em' }}>{'<Scheda>'}</code></>)}</h2>
        <div className="dx-griglia">
          <Scheda numero="01" titolo={t('Semplicità', 'Simplicity')} testo={t('Il lavoro dello studio diventa un flusso unico e chiaro.', "The practice's work becomes one clear, single flow.")} />
          <Scheda numero="02" titolo={t('Competenza', 'Expertise')} testo={t("Odontoiatria e specializzazione da trent'anni.", 'Dentistry and specialisation for thirty years.')} />
          <Scheda numero="06" titolo={t('Liberare il professionista', 'Freeing the professional')} testo={t('Il tempo torna al paziente.', 'Time goes back to the patient.')} scura />
        </div>

        <h2>{t('Dato, elenco, notifica', 'Figure, list, notification')}</h2>
        <div className="dx-demo dx-row" style={{ gap: 56, alignItems: 'center' }}>
          <Dato valore={t('7.000', '7,000')} segno="+" didascalia={t('studi in Italia', 'practices in Italy')} />
          <ElencoLinea voci={t(['Agenda e richiami', 'Fatture e SdI'], ['Schedule and recalls', 'Invoices and e-invoicing'])} />
          <Notifica titolo={t('Preventivo accettato', 'Estimate accepted')} testo="Sara Melis · € 2.400" />
        </div>
        <div className="dx-fascia-demo"><Fascia fondo="notte"><Dato valore="1995" didascalia={t('al fianco degli studi dentistici', 'alongside dental practices')} /></Fascia></div>
      </section>
    </>
  );
}
