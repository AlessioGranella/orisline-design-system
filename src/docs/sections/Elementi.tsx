import { Logo } from '../../components/Logo';
import { ElencoLinea, Pulsante, Notifica } from '../../components/Base';
import { useT } from '../lingua';

export function Elementi() {
  const t = useT();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Fondamenta', 'Foundations')}</span>
          {t(<h1>Pochi elementi, <em>usati con misura</em></h1>, <h1>Few elements, <em>used with restraint</em></h1>)}
          <p className="ol-lead">{t(
            'Tinte piene, molto spazio bianco, angoli morbidi. Il resto lo fanno le persone e il prodotto.',
            'Flat colours, plenty of white space, soft corners. People and the product do the rest.')}</p>
        </div>
        <div className="dx-griglia dx-griglia--2">
          <div>
            <div className="dx-demo dx-demo--notte" style={{ minHeight: 260, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <span style={{ color: '#fff', fontSize: 32, fontWeight: 600, lineHeight: 1.1, maxWidth: 260 }}>{t('Il tempo torna al paziente.', 'Time goes back to the patient.')}</span>
              <Logo forma="simbolo" versione="negativo" altezza={52} />
            </div>
            <h3>{t('Il simbolo come firma', 'The symbol as a signature')}</h3>
            <p>{t('Piccolo, in un angolo, a chiudere una composizione. Mai ingrandito come texture o filigrana.', 'Small, in a corner, closing a composition. Never enlarged as a texture or watermark.')}</p>
          </div>
          <div>
            <div className="dx-demo dx-demo--nebbia" style={{ minHeight: 260, display: 'grid', alignContent: 'center' }}>
              <ElencoLinea voci={t(
                ['Agenda e richiami automatici', 'Cartella clinica e consensi', 'Fatture, SdI e Sistema TS'],
                ['Schedule and automatic recalls', 'Clinical records and consents', 'Invoices and tax reporting'])} />
            </div>
            <h3>{t('La linea gialla', 'The yellow line')}</h3>
            <p>{t('La pillola a 45° del simbolo segna elenchi, etichette e punti chiave.', "The symbol's 45° pill marks lists, labels and key points.")}</p>
          </div>
          <div>
            <div className="dx-demo dx-demo--nebbia" style={{ minHeight: 260, display: 'grid', justifyItems: 'center', alignContent: 'center', gap: 18 }}>
              <Pulsante>{t('Prenota una demo', 'Book a demo')}</Pulsante>
              <Notifica titolo={t('Preventivo accettato', 'Estimate accepted')} testo="Sara Melis · € 2.400" />
            </div>
            <h3>{t('Forme morbide', 'Soft shapes')}</h3>
            <p>{t('Schede con angoli da 20–28 px, pulsanti a pillola: come il cerchio del simbolo.', 'Cards with 20–28 px corners, pill-shaped buttons: like the circle of the symbol.')}</p>
          </div>
        </div>
      </section>
      <section className="dx-section">
        <div className="dx-do-dont">
          <div className="dx-do"><h4>{t('Sì', 'Do')}</h4>{t(
            <ul><li>Fondi pieni e calmi.</li><li>Una sola parola chiave colorata per titolo.</li><li>Fotografie di persone reali e schermate vere del software.</li></ul>,
            <ul><li>Flat, calm backgrounds.</li><li>Only one coloured keyword per headline.</li><li>Photos of real people and real software screens.</li></ul>)}</div>
          <div className="dx-dont"><h4>{t('No', "Don't")}</h4>{t(
            <ul><li>Sfumature, anche leggere.</li><li>Il simbolo in grande come filigrana.</li><li>Illustrazioni generiche, icone 3D, stile hi-tech freddo.</li></ul>,
            <ul><li>Gradients, even subtle ones.</li><li>The symbol enlarged as a watermark.</li><li>Generic illustrations, 3D icons, a cold hi-tech style.</li></ul>)}</div>
        </div>
      </section>
    </>
  );
}
