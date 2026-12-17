import { GrigliaImmagini } from '../Lightbox';
import { asset } from '../../asset';
import { useCopia } from '../Copiabile';
import { ICONE, type NomeIcona } from '../../icone';
import { IconaTratto } from '../../components/Iconografia';
import { useT } from '../lingua';

const FOTO: [string, string, string][] = [
  ['odontoiatra-al-computer-OrisLine', 'Al computer con OrisDent: lo schermo mostra il software vero.', 'At the computer with OrisDent: the screen shows the real software.'],
  ['ritratto-odontoiatra', 'Ritratto: sguardo in camera, sfondo dello studio sfocato.', 'Portrait: looking into the camera, the practice blurred behind.'],
  ['colloquio-col-paziente', 'Colloquio alla pari, alla stessa altezza del paziente.', 'A conversation as equals, at eye level with the patient.'],
  ['trattamento-con-assistente', 'Il lavoro di squadra alla poltrona.', 'Teamwork at the chair.'],
  ['spiegazione-radiografia', 'Spiegare la diagnosi a padre e figlio.', 'Explaining the diagnosis to a father and son.'],
  ['accoglienza-paziente', 'Accoglienza di un paziente anziano.', 'Welcoming an older patient.'],
];

const REGOLE: [string, string, string, string][] = [
  ['Persone diverse', 'Età, origini, genere, corporature e disabilità diverse. Professionisti e pazienti, in studi e laboratori italiani.',
   'Diverse people', 'Different ages, backgrounds, genders, body types and disabilities. Professionals and patients, in Italian practices and labs.'],
  ['Luce naturale, colore bilanciato', 'Bianchi neutri, legno chiaro e beige; nessuna dominante calda, saturazione contenuta.',
   'Natural light, balanced colour', 'Neutral whites, light wood and beige; no warm colour cast, restrained saturation.'],
  ['Inquadratura aperta', "Camera in disparte, nell'angolo della stanza. Niente porte, stipiti o mensole in primo piano ai lati.",
   'Open framing', 'Camera set back, in the corner of the room. No doors, door frames or shelves in the foreground at the sides.'],
  ['Il software vero', 'Sugli schermi va la schermata reale di OrisDent, montata in prospettiva. Mai interfacce inventate.',
   'The real software', 'Screens show the real OrisDent interface, placed in perspective. Never made-up interfaces.'],
  ['Momenti, non pose', 'Relazione col paziente e lavoro di squadra. Niente sorrisi da catalogo.',
   'Moments, not poses', 'The relationship with the patient and teamwork. No stock-photo smiles.'],
];

const ILLUSTRAZIONE: [string, string, string, string][] = [
  ['Tratto', '1,5 px blu notte, estremi arrotondati', 'Stroke', '1.5 px night blue, round caps'],
  ['Fondi', 'bianco', 'Backgrounds', 'white'],
  ['Campiture', 'piatte: Blu OrisLine e blu 100', 'Fills', 'flat: OrisLine Blue and blue 100'],
  ['Ombre e sfumature', 'mai', 'Shadows and gradients', 'never'],
  ['Dove', 'stati vuoti, onboarding, pagine di aiuto, funzioni non ancora fotografabili. La scelta principale restano foto e schermate reali.',
   'Where', 'empty states, onboarding, help pages, features that cannot be photographed yet. Real photos and screens remain the first choice.'],
];

export function Immagini() {
  const [copiato, copia] = useCopia();
  const t = useT();
  const nomi = Object.keys(ICONE) as NomeIcona[];
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Fondamenta', 'Foundations')}</span>
          {t(<h1>Persone vere, <em>nel loro studio</em></h1>, <h1>Real people, <em>in their practice</em></h1>)}
          <p className="ol-lead">{t(
            'Lo stile fotografico: persone reali e diverse, luce naturale, il software vero sugli schermi. Clic per ingrandire.',
            'The photographic style: real, diverse people, natural light, the real software on screen. Click to enlarge.')}</p>
        </div>
        <GrigliaImmagini foto voci={FOTO.map(([f, it, en]) => ({ src: asset(`brand/fotografia/${f}.webp`), didascalia: t(it, en) }))} />
        <p className="ol-small" style={{ marginTop: 16 }}>{t(
          "Immagini di riferimento generate con l'AI: indicano lo stile, non sono fotografie di studi reali.",
          'AI-generated reference images: they show the style, they are not photographs of real practices.')}</p>
        <table className="dx-tabella" style={{ marginTop: 32 }}>
          <tbody>{REGOLE.map(([a, b, ae, be]) => <tr key={a}><td><strong>{t(a, ae)}</strong></td><td>{t(b, be)}</td></tr>)}</tbody>
        </table>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>{t('Sì', 'Do')}</h4>{t(
            <ul><li>Studi e laboratori luminosi, ordinati, italiani.</li><li>Schermate vere di OrisDent e OrisLab.</li><li>Un cast che somiglia ai pazienti di oggi.</li></ul>,
            <ul><li>Bright, tidy, Italian practices and labs.</li><li>Real OrisDent and OrisLab screens.</li><li>A cast that looks like today's patients.</li></ul>)}</div>
          <div className="dx-dont"><h4>{t('No', "Don't")}</h4>{t(
            <ul><li>Stile hi-tech freddo, illustrazioni flat generiche.</li><li>Dominanti arancioni, panorami, quadri.</li><li>Interfacce inventate sugli schermi.</li></ul>,
            <ul><li>Cold hi-tech style, generic flat illustrations.</li><li>Orange colour casts, landscapes, paintings.</li><li>Made-up interfaces on screens.</li></ul>)}</div>
        </div>
      </section>

      <section className="dx-section">
        <div className="dx-h">
          {t(<h2>Icone a tratto, <em>con la linea gialla</em></h2>, <h2>Line icons, <em>with the yellow line</em></h2>)}
          <p>{t(
            "Le stesse icone del sito. Griglia 24, tratto 1,5 blu notte (bianco su fondi scuri), in alto a destra la linea gialla a 45° del simbolo. Clic per copiare l'SVG.",
            "The same icons as the website. 24 grid, 1.5 night blue stroke (white on dark backgrounds), with the symbol's yellow 45° line at the top right. Click to copy the SVG.")}</p>
        </div>
        <div className="dx-icone">
          {nomi.map(n => (
            <button type="button" key={n} className="dx-icona" onClick={() => fetch(asset(`brand/icone/${n}.svg`)).then(r => r.text()).then(copia)}>
              <IconaTratto nome={n} lato={32} />
              <span>{copiato && copiato.includes(ICONE[n][0]) ? t('copiata', 'copied') : n}</span>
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
        {t(
          <p className="ol-small">Dentro le interfacce del software: <code>{'<IconaTratto nome="agenda" accento={false} />'}</code>, tratto in <code>currentColor</code>, senza accento. Sul sito le icone entrano disegnandosi (<code>pathLength=1</code> + <code>stroke-dashoffset</code>). Tutte le icone in <a href={asset('brand/zip/orisline-icone.zip')} download>ZIP</a>.</p>,
          <p className="ol-small">Inside the software interface: <code>{'<IconaTratto nome="agenda" accento={false} />'}</code>, stroke in <code>currentColor</code>, no accent. On the website the icons draw themselves in (<code>pathLength=1</code> + <code>stroke-dashoffset</code>). Icon names are in Italian. All icons as a <a href={asset('brand/zip/orisline-icone.zip')} download>ZIP</a>.</p>)}
      </section>

      <section className="dx-section">
        <div className="dx-h">
          {t(<h2>Il disegno <em>al tratto</em></h2>, <h2>Line <em>drawing</em></h2>)}
          <p>{t(
            'Esempio dalla prima bozza della home del sito. Finestre del software semplificate e piccoli oggetti del mondo dentale disegnati con lo stesso tratto delle icone, accanto a una foto vera.',
            'An example from the first draft of the website home page. Simplified software windows and small objects from the dental world, drawn with the same stroke as the icons, next to a real photo.')}</p>
        </div>
        <figure className="dx-demo" style={{ margin: 0, padding: 24, maxWidth: 820 }}>
          <img src={asset('brand/illustrazione/composizione-v1.webp')} alt={t(
            'Composizione illustrata: agenda, ricerca, denti e specchietto al tratto accanto a una foto vera.',
            'Illustrated composition: schedule, search, teeth and dental mirror in line drawing next to a real photo.')} style={{ width: '100%', display: 'block' }} />
        </figure>
        <table className="dx-tabella" style={{ marginTop: 32 }}>
          <tbody>{ILLUSTRAZIONE.map(([a, b, ae, be]) => <tr key={a}><td><strong>{t(a, ae)}</strong></td><td>{t(b, be)}</td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}
