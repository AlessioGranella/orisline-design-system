import { Logo } from '../../components/Logo';
import { ElencoLinea, Pulsante, Notifica } from '../../components/Base';

export function Elementi() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Fondamenta</span>
          <h1>Pochi elementi, <em>usati con misura</em></h1>
          <p className="ol-lead">Tinte piene, molto spazio bianco, angoli morbidi. Il resto lo fanno le persone e il prodotto.</p>
        </div>
        <div className="dx-griglia dx-griglia--2">
          <div>
            <div className="dx-demo dx-demo--notte" style={{ minHeight: 260, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <span style={{ color: '#fff', fontSize: 32, fontWeight: 600, lineHeight: 1.1, maxWidth: 260 }}>Il tempo torna al paziente.</span>
              <Logo forma="simbolo" versione="negativo" altezza={52} />
            </div>
            <h3>Il simbolo come firma</h3>
            <p>Piccolo, in un angolo, a chiudere una composizione. Mai ingrandito come texture o filigrana.</p>
          </div>
          <div>
            <div className="dx-demo dx-demo--nebbia" style={{ minHeight: 260, display: 'grid', alignContent: 'center' }}>
              <ElencoLinea voci={['Agenda e richiami automatici', 'Cartella clinica e consensi', 'Fatture, SdI e Sistema TS']} />
            </div>
            <h3>La linea gialla</h3>
            <p>La pillola a 45° del simbolo segna elenchi, etichette e punti chiave.</p>
          </div>
          <div>
            <div className="dx-demo dx-demo--nebbia" style={{ minHeight: 260, display: 'grid', justifyItems: 'center', alignContent: 'center', gap: 18 }}>
              <Pulsante>Prenota una demo</Pulsante>
              <Notifica titolo="Preventivo accettato" testo="Sara Melis · € 2.400" />
            </div>
            <h3>Forme morbide</h3>
            <p>Schede con angoli da 20–28 px, pulsanti a pillola: come il cerchio del simbolo.</p>
          </div>
        </div>
      </section>
      <section className="dx-section">
        <div className="dx-do-dont">
          <div className="dx-do"><h4>Sì</h4><ul><li>Fondi pieni e calmi.</li><li>Una sola parola chiave colorata per titolo.</li><li>Fotografie di persone reali e schermate vere del software.</li></ul></div>
          <div className="dx-dont"><h4>No</h4><ul><li>Sfumature, anche leggere.</li><li>Il simbolo in grande come filigrana.</li><li>Illustrazioni generiche, icone 3D, stile hi-tech freddo.</li></ul></div>
        </div>
      </section>
    </>
  );
}
