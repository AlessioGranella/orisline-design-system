import { GrigliaImmagini } from '../Lightbox';
import { asset } from '../../asset';

const VOCI = [
  ['reception.webp', 'Reception: il logo a parete, a colori.'],
  ['biglietti.webp', 'Biglietti con plastificatura soft touch e marchio in vernice lucida.'],
  ['polo.webp', 'Polo blu notte: simbolo ricamato in negativo, anello bianco e linea gialla.'],
  ['stand-imm.webp', 'Stand in fiera.'],
  ['tablet.webp', 'Il marchio dentro OrisDent, ogni giorno in studio.'],
  ['laptop.webp', "La home page: fasce blu notte, inviti all'azione blu su chiaro e gialli su scuro."],
];

export function Applicazioni() {
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">Costruire</span>
        <h1>Il marchio <em>in uso</em></h1>
        <p className="ol-lead">Simulazioni fotografiche con il marchio vero applicato. Clic per ingrandire.</p>
      </div>
      <GrigliaImmagini foto voci={VOCI.map(([f, d]) => ({ src: asset(`brand/foto/${f}`), didascalia: d }))} />
      <p className="ol-small" style={{ marginTop: 16 }}>Immagini generate con l'AI per la presentazione del marchio: non sono fotografie di luoghi reali OrisLine.</p>
    </section>
  );
}
