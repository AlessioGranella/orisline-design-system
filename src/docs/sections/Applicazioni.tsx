import { GrigliaImmagini } from '../Lightbox';
import { asset } from '../../asset';
import { useT } from '../lingua';

const VOCI: [string, string, string][] = [
  ['reception.webp', 'Reception: il logo a parete, a colori.', 'Reception: the full-colour logo on the wall.'],
  ['biglietti.webp', 'Biglietti con plastificatura soft touch e marchio in vernice lucida.', 'Business cards with soft-touch lamination and the logo in gloss varnish.'],
  ['polo.webp', 'Polo blu notte: simbolo ricamato in negativo, anello bianco e linea gialla.', 'Night blue polo shirt: reversed embroidered symbol, white ring and yellow line.'],
  ['stand-imm.webp', 'Stand in fiera.', 'Trade fair stand.'],
  ['tablet.webp', 'Il marchio dentro OrisDent, ogni giorno in studio.', 'The logo inside OrisDent, every day in the practice.'],
  ['laptop.webp', "La home page: fasce blu notte, inviti all'azione blu su chiaro e gialli su scuro.", 'The home page: night blue bands, blue calls to action on light and yellow on dark.'],
];

export function Applicazioni() {
  const t = useT();
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">{t('Costruire', 'Build')}</span>
        {t(<h1>Il marchio <em>in uso</em></h1>, <h1>The logo <em>in use</em></h1>)}
        <p className="ol-lead">{t('Simulazioni fotografiche con il marchio vero applicato. Clic per ingrandire.', 'Photo mockups with the real logo applied. Click to enlarge.')}</p>
      </div>
      <GrigliaImmagini foto voci={VOCI.map(([f, it, en]) => ({ src: asset(`brand/foto/${f}`), didascalia: t(it, en) }))} />
      <p className="ol-small" style={{ marginTop: 16 }}>{t(
        "Immagini generate con l'AI per la presentazione del marchio: non sono fotografie di luoghi reali OrisLine.",
        'AI-generated images made for the logo presentation: they are not photographs of real OrisLine locations.')}</p>
    </section>
  );
}
