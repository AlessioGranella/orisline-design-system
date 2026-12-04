import { useEffect, useState } from 'react';
import { Logo } from '../components/Logo';
import { Inizio } from './sections/Inizio';
import { Voce, Architettura } from './sections/Voce';
import { Marchio, Costruzione, Versioni } from './sections/Marchio';
import { IconaFavicon } from './sections/IconaFavicon';
import { Colore } from './sections/Colore';
import { Tipografia } from './sections/Tipografia';
import { Elementi } from './sections/Elementi';
import { Immagini } from './sections/Immagini';
import { Componenti } from './sections/Componenti';
import { Applicazioni } from './sections/Applicazioni';
import { Download } from './sections/Download';

const NAV = [
  { gruppo: 'Partire da qui', voci: [
      { id: 'inizio', label: 'Chi è OrisLine', el: <Inizio /> },
      { id: 'architettura', label: 'Architettura di marca', el: <Architettura /> },
      { id: 'voce', label: 'Voce e messaggi', el: <Voce /> },
  ]},
  { gruppo: 'Marchio', voci: [
      { id: 'marchio', label: 'Simbolo e logotipo', el: <Marchio /> },
      { id: 'costruzione', label: 'Costruzione e rispetto', el: <Costruzione /> },
      { id: 'versioni', label: 'Versioni e fondi', el: <Versioni /> },
      { id: 'icona', label: 'Logo icona e favicon', el: <IconaFavicon /> },
  ]},
  { gruppo: 'Fondamenta', voci: [
      { id: 'colore', label: 'Colore', el: <Colore /> },
      { id: 'tipografia', label: 'Tipografia', el: <Tipografia /> },
      { id: 'elementi', label: 'Elementi grafici', el: <Elementi /> },
      { id: 'immagini', label: 'Fotografia, icone e illustrazione', el: <Immagini /> },
  ]},
  { gruppo: 'Costruire', voci: [
      { id: 'componenti', label: 'Componenti', el: <Componenti /> },
      { id: 'applicazioni', label: 'Applicazioni', el: <Applicazioni /> },
      { id: 'download', label: 'Download', el: <Download /> },
  ]},
];

const VOCI = NAV.flatMap(g => g.voci);
const daHash = () => {
  const id = window.location.hash.replace('#', '');
  return VOCI.some(v => v.id === id) ? id : 'inizio';
};

export function App() {
  const [attiva, setAttiva] = useState(daHash);

  // La sezione vive nell'hash: ogni pagina è linkabile e «indietro» funziona.
  useEffect(() => {
    const onHash = () => { setAttiva(daHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const corrente = VOCI.find(v => v.id === attiva)!;
  return (
    <div className="dx">
      <nav className="dx-nav">
        <div className="dx-nav__brand">
          <Logo versione="negativo-colori" altezza={36} />
          <small>Design System</small>
        </div>
        {NAV.map(g => (
          <div className="dx-nav__group" key={g.gruppo}>
            <h5>{g.gruppo}</h5>
            {g.voci.map(v => (
              <a key={v.id} href={`#${v.id}`} className="dx-nav__link" aria-current={attiva === v.id}>{v.label}</a>
            ))}
          </div>
        ))}
        <p className="dx-nav__nota">
          Alessio Granella · dicembre 2026<br />◆ file ufficiale del logo · ◈ brand book v0.3 · il resto è derivato
        </p>
      </nav>
      <main className="dx-main">{corrente.el}</main>
    </div>
  );
}
