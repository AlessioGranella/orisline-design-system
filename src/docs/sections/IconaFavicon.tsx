import { Icona } from '../../components/Logo';
import { asset } from '../../asset';
import { useT } from '../lingua';

export function IconaFavicon() {
  const t = useT();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Marchio', 'Logo')}</span>
          {t(<h1>Il simbolo dentro un <em>quadrato morbido</em></h1>, <h1>The symbol inside a <em>soft square</em></h1>)}
          <p className="ol-lead">{t(
            'Per app, profili social e scorciatoie. Lato 512 px, angoli al 22,5% del lato, simbolo al 60%, centrato.',
            'For apps, social profiles and shortcuts. 512 px side, corners at 22.5% of the side, symbol at 60%, centred.')}</p>
        </div>
        <div className="dx-griglia">
          {(['notte', 'blu', 'bianco'] as const).map(f => (
            <div className="dx-tessera" key={f}>
              <div className="dx-tessera__fondo" style={{ background: 'var(--ol-nebbia)' }}><Icona fondo={f} lato={128} /></div>
              <div className="dx-tessera__meta">
                <span>{f === 'notte' ? t('Principale · blu notte', 'Primary · night blue') : f === 'blu' ? t('Blu OrisLine', 'OrisLine Blue') : t('Bianco', 'White')}</span>
                <span><a href={asset(`brand/loghi/OrisLine_icona_${f === 'notte' ? 'blu-notte' : f}.svg`)} download>SVG</a> · <a href={asset(`brand/loghi/OrisLine_icona_${f === 'notte' ? 'blu-notte' : f}.png`)} download>PNG</a></span>
              </div>
            </div>
          ))}
        </div>
        <p className="ol-small">{t(
          'Nei profili rotondi il quadrato viene ritagliato dal cerchio: il simbolo resta intero perché occupa il 60% del lato.',
          'In round profile pictures the square is cropped to a circle: the symbol stays whole because it takes up 60% of the side.')}</p>
      </section>

      <section className="dx-section">
        <h2>Favicon</h2>
        {t(
          <p><code>favicon.svg</code> si adatta da solo: anello blu sulle schede chiare, bianco su quelle scure. Per i sistemi che non leggono l'SVG ci sono <code>favicon.ico</code> (16, 32, 48 px) e le PNG.</p>,
          <p><code>favicon.svg</code> adapts on its own: blue ring on light tabs, white on dark ones. For systems that can't read SVG there are <code>favicon.ico</code> (16, 32, 48 px) and the PNGs.</p>)}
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
