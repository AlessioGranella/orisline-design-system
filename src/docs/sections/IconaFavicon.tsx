import { Icona } from '../../components/Logo';
import { asset } from '../../asset';

export function IconaFavicon() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Marchio</span>
          <h1>Il simbolo dentro un <em>quadrato morbido</em></h1>
          <p className="ol-lead">Per app, profili social e scorciatoie. Lato 512 px, angoli al 22,5% del lato, simbolo al 60%, centrato.</p>
        </div>
        <div className="dx-griglia">
          {(['notte', 'blu', 'bianco'] as const).map(f => (
            <div className="dx-tessera" key={f}>
              <div className="dx-tessera__fondo" style={{ background: 'var(--ol-nebbia)' }}><Icona fondo={f} lato={128} /></div>
              <div className="dx-tessera__meta">
                <span>{f === 'notte' ? 'Principale · blu notte' : f === 'blu' ? 'Blu OrisLine' : 'Bianco'}</span>
                <span><a href={asset(`brand/loghi/OrisLine_icona_${f === 'notte' ? 'blu-notte' : f}.svg`)} download>SVG</a> · <a href={asset(`brand/loghi/OrisLine_icona_${f === 'notte' ? 'blu-notte' : f}.png`)} download>PNG</a></span>
              </div>
            </div>
          ))}
        </div>
        <p className="ol-small">Nei profili rotondi il quadrato viene ritagliato dal cerchio: il simbolo resta intero perché occupa il 60% del lato.</p>
      </section>

      <section className="dx-section">
        <h2>Favicon</h2>
        <p><code>favicon.svg</code> si adatta da solo: anello blu sulle schede chiare, bianco su quelle scure. Per i sistemi che non leggono l'SVG ci sono <code>favicon.ico</code> (16, 32, 48 px) e le PNG.</p>
        <div className="dx-demo dx-row" style={{ alignItems: 'flex-end', gap: 32 }}>
          {[['icon-16.png', 16, '16'], ['icon-32.png', 32, '32'], ['icon-48.png', 48, '48'], ['apple-touch-icon.png', 90, '180 · Apple'], ['icon-192.png', 120, '192 · Android']].map(([f, w, l]) => (
            <div key={f as string} style={{ textAlign: 'center' }}><img src={asset(`brand/favicon/${f}`)} width={w as number} alt="" /><p className="ol-small" style={{ margin: '6px 0 0' }}>{l}</p></div>
          ))}
        </div>
        <pre className="dx-code">{`<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`}</pre>
      </section>
    </>
  );
}
