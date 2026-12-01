import { Pulsante, Fascia, Etichetta, Scheda, Dato, ElencoLinea, Notifica } from '../../components/Base';
import { Logo, Icona } from '../../components/Logo';
import { Codice } from '../Codice';

export function Componenti() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Costruire</span>
          <h1>Componenti</h1>
          <p className="ol-lead">React in <code>src/components/</code>, stili in <code>src/styles/components.css</code> (prefisso <code>ol-</code>). Solo token semantici.</p>
        </div>

        <h2>Pulsante</h2>
        <p>Il colore lo decide il fondo: Blu OrisLine su chiaro, giallo su scuro. ◈</p>
        <div className="dx-demo dx-row"><Pulsante>Prenota una demo</Pulsante><Pulsante tipo="secondario">Scopri OrisDent</Pulsante></div>
        <div className="dx-demo dx-demo--notte dx-row"><Pulsante fondo="scuro">Prenota una demo</Pulsante><Pulsante fondo="scuro" tipo="secondario">Scopri OrisLab</Pulsante></div>
        <Codice>{`<Pulsante>Prenota una demo</Pulsante>
<Pulsante ⟦fondo="scuro"⟧>Prenota una demo</Pulsante>
<Pulsante ⟦tipo="secondario"⟧>Scopri OrisDent</Pulsante>`}</Codice>

        <h2>Logo e icona</h2>
        <div className="dx-demo dx-row" style={{ gap: 40 }}><Logo altezza={44} /><Logo forma="verticale" altezza={56} /><Logo forma="simbolo" altezza={44} /><Icona lato={72} /></div>
        <Codice>{`<Logo ⟦forma="orizzontale"⟧ ⟦versione="colori"⟧ altezza={44} />
<Logo forma="verticale" versione="negativo-colori" altezza={56} />
<Icona fondo="notte" lato={72} />`}</Codice>

        <h2>Fascia</h2>
        <p>Sezione a tutta larghezza con il contenitore condiviso da 1440 px. Quattro fondi, tutti pieni.</p>
        {(['bianco', 'nebbia', 'notte', 'blu'] as const).map(f => (
          <div className="dx-fascia-demo" key={f}>
            <Fascia fondo={f}>
              <Etichetta>Fondo {f}</Etichetta>
              <h2>OrisDent si prende cura <em>dello studio</em></h2>
              <p>Agenda, cartella clinica, preventivi e fatture in un unico flusso.</p>
              <Pulsante fondo={f === 'notte' || f === 'blu' ? 'scuro' : 'chiaro'}>Prenota una demo</Pulsante>
            </Fascia>
          </div>
        ))}
        <p className="ol-small">Su Blu OrisLine il pulsante giallo regge bene; la parola chiave diventa bianca Light.</p>

        <h2>Scheda</h2>
        <div className="dx-griglia"><Scheda numero="01" titolo="Semplicità" testo="Il lavoro dello studio diventa un flusso unico e chiaro." /><Scheda numero="02" titolo="Competenza" testo="Odontoiatria e specializzazione da trent'anni." /><Scheda numero="06" titolo="Liberare il professionista" testo="Il tempo torna al paziente." scura /></div>

        <h2>Dato, elenco, notifica</h2>
        <div className="dx-demo dx-row" style={{ gap: 56, alignItems: 'center' }}>
          <Dato valore="7.000" segno="+" didascalia="studi in Italia" />
          <ElencoLinea voci={['Agenda e richiami', 'Fatture e SdI']} />
          <Notifica titolo="Preventivo accettato" testo="Sara Melis · € 2.400" />
        </div>
        <div className="dx-fascia-demo"><Fascia fondo="notte"><Dato valore="1995" didascalia="al fianco degli studi dentistici" /></Fascia></div>
      </section>
    </>
  );
}
