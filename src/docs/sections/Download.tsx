import { asset } from '../../asset';
import { useT } from '../lingua';

export function Download() {
  const t = useT();
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">{t('Costruire', 'Build')}</span>
        <h1>{t('Download', 'Downloads')}</h1>
        <p className="ol-lead">{t('I file pronti, per chi non lavora nel codice.', "Ready-made files, for anyone who doesn't work in code.")}</p>
      </div>
      <table className="dx-tabella">
        <thead><tr><th>{t('Pacchetto', 'Package')}</th><th>{t('Contenuto', 'Contents')}</th><th /></tr></thead>
        <tbody>
          <tr><td><strong>{t('Marchio completo', 'Full logo kit')}</strong></td><td>{t(
            'Logo orizzontale, verticale, simbolo e icone: 6 versioni, SVG + PNG trasparente.',
            'Horizontal and vertical logo, symbol and icons: 6 versions, SVG + transparent PNG.')}</td>
            <td><a href={asset('brand/zip/orisline-marchio.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Favicon</strong></td><td>{t(
            'favicon.svg (chiaro/scuro), favicon.ico, PNG 16–512, apple-touch-icon.',
            'favicon.svg (light/dark), favicon.ico, PNG 16–512, apple-touch-icon.')}</td>
            <td><a href={asset('brand/zip/orisline-favicon.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Prompt</strong></td><td>{t('Light, Regular, Medium, SemiBold. Licenza OFL.', 'Light, Regular, Medium, SemiBold. OFL licence.')}</td>
            <td><a href={asset('brand/zip/orisline-font.zip')} download>ZIP</a> · <a href={asset('brand/font/OFL-Prompt.txt')} download>{t('licenza', 'licence')}</a></td></tr>
          <tr><td><strong>{t('Icone', 'Icons')}</strong></td><td>{t(
            '34 icone a tratto del sito, SVG (griglia 24, accento giallo).',
            '34 line icons from the website, SVG (24 grid, yellow accent).')}</td>
            <td><a href={asset('brand/zip/orisline-icone.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Brand book</strong></td><td>{t('PDF 16:9, versione 0.3.', 'PDF 16:9, version 0.3 (in Italian).')}</td><td><a href={asset('brand/OrisLine_Brandbook_v0.3.pdf')} download>PDF</a></td></tr>
        </tbody>
      </table>
      {t(
        <p className="ol-small">
          Per la stampa professionale il riferimento resta il file Illustrator ufficiale in CMYK
          (<code>01_Orisline/LOGO/</code>). Le versioni PDF vettoriali per tipologia sono in <code>01. Brand/Logo OrisLine/</code>.
        </p>,
        <p className="ol-small">
          For professional printing, the official CMYK Illustrator file remains the reference
          (<code>01_Orisline/LOGO/</code>). Vector PDF versions by type are in <code>01. Brand/Logo OrisLine/</code>.
        </p>)}
    </section>
  );
}
