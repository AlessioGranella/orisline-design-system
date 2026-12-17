import { useEffect, useState, type JSX } from 'react';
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
import { LinguaProvider, linguaIniziale, salvaLingua, type Lingua } from './lingua';

const NAV: { gruppo: [string, string]; voci: { id: string; label: [string, string]; el: JSX.Element }[] }[] = [
  { gruppo: ['Partire da qui', 'Start here'], voci: [
      { id: 'inizio', label: ['Chi è OrisLine', 'Who OrisLine is'], el: <Inizio /> },
      { id: 'architettura', label: ['Architettura di marca', 'Brand architecture'], el: <Architettura /> },
      { id: 'voce', label: ['Voce e messaggi', 'Voice and messaging'], el: <Voce /> },
  ]},
  { gruppo: ['Marchio', 'Logo'], voci: [
      { id: 'marchio', label: ['Simbolo e logotipo', 'Symbol and wordmark'], el: <Marchio /> },
      { id: 'costruzione', label: ['Costruzione e rispetto', 'Construction and clear space'], el: <Costruzione /> },
      { id: 'versioni', label: ['Versioni e fondi', 'Versions and backgrounds'], el: <Versioni /> },
      { id: 'icona', label: ['Logo icona e favicon', 'App icon and favicon'], el: <IconaFavicon /> },
  ]},
  { gruppo: ['Fondamenta', 'Foundations'], voci: [
      { id: 'colore', label: ['Colore', 'Colour'], el: <Colore /> },
      { id: 'tipografia', label: ['Tipografia', 'Typography'], el: <Tipografia /> },
      { id: 'elementi', label: ['Elementi grafici', 'Graphic elements'], el: <Elementi /> },
      { id: 'immagini', label: ['Fotografia, icone e illustrazione', 'Photography, icons and illustration'], el: <Immagini /> },
  ]},
  { gruppo: ['Costruire', 'Build'], voci: [
      { id: 'componenti', label: ['Componenti', 'Components'], el: <Componenti /> },
      { id: 'applicazioni', label: ['Applicazioni', 'Applications'], el: <Applicazioni /> },
      { id: 'download', label: ['Download', 'Downloads'], el: <Download /> },
  ]},
];

const VOCI = NAV.flatMap(g => g.voci);
const daHash = () => {
  const id = window.location.hash.replace('#', '');
  return VOCI.some(v => v.id === id) ? id : 'inizio';
};

export function App() {
  const [attiva, setAttiva] = useState(daHash);
  const [lingua, setLingua] = useState<Lingua>(linguaIniziale);
  const i = lingua === 'en' ? 1 : 0;
  useEffect(() => { salvaLingua(lingua); }, [lingua]);

  // La sezione vive nell'hash: ogni pagina è linkabile e «indietro» funziona.
  useEffect(() => {
    const onHash = () => { setAttiva(daHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const corrente = VOCI.find(v => v.id === attiva)!;
  return (
    <LinguaProvider value={lingua}>
    <div className="dx">
      <nav className="dx-nav">
        <div className="dx-nav__brand">
          <Logo versione="negativo-colori" altezza={36} />
          <small>Design System</small>
          <div className="dx-lingua" role="group" aria-label={i ? 'Language' : 'Lingua'}>
            {(['it', 'en'] as const).map(l => (
              <button type="button" key={l} aria-pressed={lingua === l} lang={l} onClick={() => setLingua(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
        {NAV.map(g => (
          <div className="dx-nav__group" key={g.gruppo[0]}>
            <h5>{g.gruppo[i]}</h5>
            {g.voci.map(v => (
              <a key={v.id} href={`#${v.id}`} className="dx-nav__link" aria-current={attiva === v.id}>{v.label[i]}</a>
            ))}
          </div>
        ))}
        <p className="dx-nav__nota">
          {i ? <>Alessio Granella · December 2026<br />◆ official logo file · ◈ brand book v0.3 · everything else is derived</>
             : <>Alessio Granella · dicembre 2026<br />◆ file ufficiale del logo · ◈ brand book v0.3 · il resto è derivato</>}
        </p>
      </nav>
      <main className="dx-main" key={lingua}>{corrente.el}</main>
    </div>
    </LinguaProvider>
  );
}
