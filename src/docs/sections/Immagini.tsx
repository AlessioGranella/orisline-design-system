import { GrigliaImmagini } from '../Lightbox';
import { asset } from '../../asset';
import { useCopia } from '../Copiabile';
import { ICONE, type NomeIcona } from '../../icone';
import { IconaTratto } from '../../components/Iconografia';

const FOTO = [
  ['odontoiatra-al-computer-OrisLine', 'Al computer con OrisDent: lo schermo mostra il software vero.'],
  ['ritratto-odontoiatra', 'Ritratto: sguardo in camera, sfondo dello studio sfocato.'],
  ['colloquio-col-paziente', 'Colloquio alla pari, alla stessa altezza del paziente.'],
  ['trattamento-con-assistente', 'Il lavoro di squadra alla poltrona.'],
  ['spiegazione-radiografia', 'Spiegare la diagnosi a padre e figlio.'],
  ['accoglienza-paziente', 'Accoglienza di un paziente anziano.'],
];

const REGOLE: [string, string][] = [
  ['Persone diverse', 'Età, origini, genere, corporature e disabilità diverse. Professionisti e pazienti, in studi e laboratori italiani.'],
  ['Luce naturale, colore bilanciato', 'Bianchi neutri, legno chiaro e beige; nessuna dominante calda, saturazione contenuta.'],
  ['Inquadratura aperta', "Camera in disparte, nell'angolo della stanza. Niente porte, stipiti o mensole in primo piano ai lati."],
  ['Il software vero', 'Sugli schermi va la schermata reale di OrisDent, montata in prospettiva. Mai interfacce inventate.'],
  ['Momenti, non pose', 'Relazione col paziente e lavoro di squadra. Niente sorrisi da catalogo.'],
];

export function Immagini() {
  const [copiato, copia] = useCopia();
  const nomi = Object.keys(ICONE) as NomeIcona[];
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Fondamenta</span>
          <h1>Persone vere, <em>nel loro studio</em></h1>
          <p className="ol-lead">Lo stile fotografico: persone reali e diverse, luce naturale, il software vero sugli schermi. Clic per ingrandire.</p>
        </div>
        <GrigliaImmagini foto voci={FOTO.map(([f, d]) => ({ src: asset(`brand/fotografia/${f}.webp`), didascalia: d }))} />
        <p className="ol-small" style={{ marginTop: 16 }}>Immagini di riferimento generate con l'AI: indicano lo stile, non sono fotografie di studi reali.</p>
        <table className="dx-tabella" style={{ marginTop: 32 }}>
          <tbody>{REGOLE.map(([a, b]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td></tr>)}</tbody>
        </table>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>Sì</h4><ul><li>Studi e laboratori luminosi, ordinati, italiani.</li><li>Schermate vere di OrisDent e OrisLab.</li><li>Un cast che somiglia ai pazienti di oggi.</li></ul></div>
          <div className="dx-dont"><h4>No</h4><ul><li>Stile hi-tech freddo, illustrazioni flat generiche.</li><li>Dominanti arancioni, panorami, quadri.</li><li>Interfacce inventate sugli schermi.</li></ul></div>
        </div>
      </section>

      <section className="dx-section">
        <div className="dx-h">
          <h2>Icone a tratto, <em>con la linea gialla</em></h2>
          <p>Le stesse icone del sito. Griglia 24, tratto 1,5 blu notte (bianco su fondi scuri), in alto a destra la linea gialla a 45° del simbolo. Clic per copiare l'SVG.</p>
        </div>
        <div className="dx-icone">
          {nomi.map(n => (
            <button type="button" key={n} className="dx-icona" onClick={() => fetch(asset(`brand/icone/${n}.svg`)).then(r => r.text()).then(copia)}>
              <IconaTratto nome={n} lato={32} />
              <span>{copiato && copiato.includes(ICONE[n][0]) ? 'copiata' : n}</span>
            </button>
          ))}
        </div>
        <div className="dx-griglia dx-griglia--2">
          <div className="dx-demo" style={{ minHeight: 150, gap: 28, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {[48, 32, 24, 20].map(l => <IconaTratto key={l} nome="agenda" lato={l} />)}
          </div>
          <div className="dx-demo dx-demo--notte" style={{ minHeight: 150, gap: 28, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {[48, 32, 24, 20].map(l => <IconaTratto key={l} nome="agenda" lato={l} fondo="scuro" />)}
          </div>
        </div>
        <p className="ol-small">Dentro le interfacce del software: <code>{'<IconaTratto nome="agenda" accento={false} />'}</code>, tratto in <code>currentColor</code>, senza accento. Sul sito le icone entrano disegnandosi (<code>pathLength=1</code> + <code>stroke-dashoffset</code>). Tutte le icone in <a href={asset('brand/zip/orisline-icone.zip')} download>ZIP</a>.</p>
      </section>

      <section className="dx-section">
        <div className="dx-h">
          <h2>Il disegno <em>al tratto</em></h2>
          <p>Esempio dalla prima bozza della home del sito. Finestre del software semplificate e piccoli oggetti del mondo dentale disegnati con lo stesso tratto delle icone, accanto a una foto vera.</p>
        </div>
        <figure className="dx-demo" style={{ margin: 0, padding: 24, maxWidth: 820 }}>
          <img src={asset('brand/illustrazione/composizione-v1.webp')} alt="Composizione illustrata: agenda, ricerca, denti e specchietto al tratto accanto a una foto vera." style={{ width: '100%', display: 'block' }} />
        </figure>
        <table className="dx-tabella" style={{ marginTop: 32 }}>
          <tbody>
            <tr><td><strong>Tratto</strong></td><td>1,5 px blu notte, estremi arrotondati</td></tr>
            <tr><td><strong>Fondi</strong></td><td>bianco</td></tr>
            <tr><td><strong>Campiture</strong></td><td>piatte: Blu OrisLine e blu 100</td></tr>
            <tr><td><strong>Ombre e sfumature</strong></td><td>mai</td></tr>
            <tr><td><strong>Dove</strong></td><td>stati vuoti, onboarding, pagine di aiuto, funzioni non ancora fotografabili. La scelta principale restano foto e schermate reali.</td></tr>
          </tbody>
        </table>
      </section>
    </>
  );
}
