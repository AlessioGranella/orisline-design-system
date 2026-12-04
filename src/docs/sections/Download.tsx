import { asset } from '../../asset';

export function Download() {
  return (
    <section className="dx-section">
      <div className="dx-h">
        <span className="ol-etichetta">Costruire</span>
        <h1>Download</h1>
        <p className="ol-lead">I file pronti, per chi non lavora nel codice.</p>
      </div>
      <table className="dx-tabella">
        <thead><tr><th>Pacchetto</th><th>Contenuto</th><th /></tr></thead>
        <tbody>
          <tr><td><strong>Marchio completo</strong></td><td>Logo orizzontale, verticale, simbolo e icone: 6 versioni, SVG + PNG trasparente.</td>
            <td><a href={asset('brand/zip/orisline-marchio.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Favicon</strong></td><td>favicon.svg (chiaro/scuro), favicon.ico, PNG 16–512, apple-touch-icon.</td>
            <td><a href={asset('brand/zip/orisline-favicon.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Prompt</strong></td><td>Light, Regular, Medium, SemiBold. Licenza OFL.</td>
            <td><a href={asset('brand/zip/orisline-font.zip')} download>ZIP</a> · <a href={asset('brand/font/OFL-Prompt.txt')} download>licenza</a></td></tr>
          <tr><td><strong>Icone</strong></td><td>34 icone a tratto del sito, SVG (griglia 24, accento giallo).</td>
            <td><a href={asset('brand/zip/orisline-icone.zip')} download>ZIP</a></td></tr>
          <tr><td><strong>Brand book</strong></td><td>PDF 16:9, versione 0.3.</td><td><a href={asset('brand/OrisLine_Brandbook_v0.3.pdf')} download>PDF</a></td></tr>
        </tbody>
      </table>
      <p className="ol-small">
        Per la stampa professionale il riferimento resta il file Illustrator ufficiale in CMYK
        (<code>01_Orisline/LOGO/</code>). Le versioni PDF vettoriali per tipologia sono in <code>01. Brand/Logo OrisLine/</code>.
      </p>
    </section>
  );
}
