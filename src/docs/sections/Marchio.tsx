import type { ReactNode } from 'react';
import { Logo } from '../../components/Logo';
import { TRACCIATI, GEOMETRIA } from '../../marchio';
import { palette, versioni, marchio } from '../../tokens';
import { asset } from '../../asset';
import { useT } from '../lingua';
import { versioniEN } from '../en';

const { notte: NAVY, blu: BLU, giallo: G } = palette;
const { simbolo: SW, larghezza: LW, inizioLogotipo: X0, logotipoAlto: WY0, logotipoBasso: WY1 } = GEOMETRIA;
const M = SW / 6, C = SW / 2;
const sym = () => <><path d={TRACCIATI.anello} fill={BLU} /><path d={TRACCIATI.linea} fill={G} /></>;
const word = () => TRACCIATI.logotipo.map((d, i) => <path key={i} d={d} fill={NAVY} />);
const T = (p: { x: number; y: number; children: ReactNode; a?: 'start' | 'middle' | 'end'; w?: number }) =>
  <text x={p.x} y={p.y} textAnchor={p.a ?? 'start'} fontFamily="Prompt" fontSize={22} fontWeight={p.w ?? 500} fill={NAVY}>{p.children}</text>;
const Mod = ({ x, y }: { x: number; y: number }) =>
  <g transform={`translate(${x},${y})`}><rect width={M} height={M} fill={BLU} fillOpacity={.16} /><text x={M / 2} y={M / 2 + 8} textAnchor="middle" fontFamily="Prompt" fontSize={22} fontWeight={500} fill={BLU}>m</text></g>;
function Griglia({ x0, y0, w, h, righe, colonne }: { x0: number; y0: number; w: number; h: number; righe: number[]; colonne: number[] }) {
  return (
    <g fill="none" stroke={BLU} strokeWidth={1.3} strokeDasharray="5 6">
      {righe.map(y => <line key={'r' + y} x1={x0} x2={x0 + w} y1={y} y2={y} />)}
      {colonne.map(x => <line key={'c' + x} x1={x} x2={x} y1={y0} y2={y0 + h} />)}
    </g>
  );
}
const SEI = [0, 1, 2, 3, 4, 5, 6].map(k => k * M);

export function CostruzioneOrizzontale() {
  const t = useT();
  return (
    <svg viewBox={`${-M - 30} ${-M - 70} ${LW + 2 * M + 260} ${SW + 2 * M + 140}`} role="img" aria-label={t('Costruzione del logo orizzontale', 'Horizontal logo construction')}>
      <Griglia x0={-M} y0={-M} w={LW + 2 * M} h={SW + 2 * M} righe={[-M, ...SEI, SW + M]} colonne={[-M, 0, SW, SW + M, X0, LW, LW + M]} />
      <rect x={SW} y={-M} width={X0 - SW} height={SW + 2 * M} fill={BLU} fillOpacity={.1} />
      <g fill="none" stroke={BLU} strokeWidth={1.3}><circle cx={C} cy={C} r={C} /><line x1={C - 170} y1={C + 170} x2={C + 170} y2={C - 170} /></g>
      {sym()}{word()}
      <Mod x={-M} y={0} /><Mod x={SW} y={-M} /><Mod x={SW + M} y={-M} />
      <T x={(SW + X0) / 2} y={-M - 22} a="middle">2 m</T>
      <T x={C} y={SW + M + 44} a="middle">x = 6 m</T>
      <T x={(X0 + LW) / 2} y={SW + M + 44} a="middle">{t('logotipo · 3,43 x', 'wordmark · 3.43 x')}</T>
      <T x={C - 200} y={C + 190} a="end" w={300}>45°</T>
      {([[50.76, t('maiuscole', 'cap height')], [107.04, t('altezza x', 'x-height')], [230.41, t('linea di base', 'baseline')]] as const).map(([y, s]) => (
        <g key={s}><line x1={X0} x2={LW + M + 20} y1={y} y2={y} stroke={NAVY} strokeOpacity={.35} /><T x={LW + M + 34} y={y + 8} w={300}>{s}</T></g>
      ))}
    </svg>
  );
}

export function CostruzioneVerticale() {
  const VW = LW - X0, WT = SW + 2 * M, VH = WT + (WY1 - WY0), sx = (VW - SW) / 2, wy = WT - WY0;
  const t = useT();
  return (
    <svg viewBox={`${-M - 30} ${-M - 80} ${VW + 2 * M + 230} ${VH + 2 * M + 170}`} role="img" aria-label={t('Costruzione del logo verticale', 'Vertical logo construction')}>
      <Griglia x0={-M} y0={-M} w={VW + 2 * M} h={VH + 2 * M}
        righe={[-M, ...SEI, SW + M, WT, wy + 50.76, wy + 107.04, wy + 230.41, VH, VH + M]} colonne={[-M, 0, sx, VW / 2, sx + SW, VW, VW + M]} />
      <rect x={-M} y={SW} width={VW + 2 * M} height={2 * M} fill={BLU} fillOpacity={.1} />
      <line x1={VW / 2} x2={VW / 2} y1={-M - 30} y2={VH + M + 30} stroke={BLU} strokeWidth={2} />
      <g transform={`translate(${sx},0)`}>{sym()}</g>
      <g transform={`translate(${-X0},${wy})`}>{word()}</g>
      <Mod x={-M} y={0} /><Mod x={sx} y={-M} /><Mod x={VW} y={VH} />
      <T x={VW + M + 24} y={SW / 2 + 8}>x = 6 m</T>
      <T x={VW + M + 24} y={SW + M - 4}>2 m</T>
      <T x={VW + M + 24} y={wy + 50.76 + 14} w={300}>{t('maiuscole', 'cap height')}</T>
      <T x={VW + M + 24} y={wy + 230.41 + 8} w={300}>{t('linea di base', 'baseline')}</T>
      <T x={VW / 2} y={-M - 44} a="middle">{t('asse', 'axis')}</T>
      <T x={VW / 2} y={VH + M + 58} a="middle">{t('logotipo · 3,43 x', 'wordmark · 3.43 x')}</T>
    </svg>
  );
}

export function Marchio() {
  const t = useT();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Marchio', 'Logo')}</span>
          {t(<h1>Simbolo <em>+ logotipo</em></h1>, <h1>Symbol <em>+ wordmark</em></h1>)}
          <p className="ol-lead">{t(
            'Lo specchietto odontoiatrico, la «O» di Oris e la linea in un solo segno. Accanto, il nome: «Oris» pieno, «Line» leggero.',
            'The dental mirror, the “O” of Oris and the line in a single mark. Next to it, the name: “Oris” bold, “Line” light.')}</p>
        </div>
        <div className="dx-demo dx-demo--centro"><Logo altezza={120} /></div>
        <div className="dx-griglia dx-griglia--3">
          <div className="ol-scheda"><div><span className="ol-etichetta">{t('Specchietto', 'Dental mirror')}</span><p>{t('Lo strumento con cui inizia ogni visita: il richiamo diretto al settore.', 'The instrument every check-up starts with: a direct reference to the field.')}</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">{t('Lettera «O»', 'Letter “O”')}</span><p>{t("La O di Oris. L'apertura in alto è spazio liberato per il professionista.", 'The O of Oris. The opening at the top is space freed up for the professional.')}</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">{t('Linea', 'Line')}</span><p>{t('La «Line» del nome: direzione, focus sul cliente, semplificazione.', 'The “Line” in the name: direction, customer focus, simplification.')}</p></div></div>
        </div>
        <div className="dx-note">
          {t(
            <p>
              Il logotipo è <strong>disegnato</strong>: non si riscrive con il font Prompt. In codice si usa il componente
              <code> &lt;Logo /&gt;</code>, che disegna i tracciati ufficiali; fuori dal codice, i file in Download.
            </p>,
            <p>
              The wordmark is <strong>custom drawn</strong>: never retype it in Prompt. In code use the
              <code> &lt;Logo /&gt;</code> component, which draws the official paths; outside code, use the files in Downloads.
            </p>)}
        </div>
      </section>
    </>
  );
}

export function Costruzione() {
  const t = useT();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Marchio · ◆ griglia del file ufficiale', 'Logo · ◆ grid from the official file')}</span>
          {t(<h1>Tutto si misura <em>in moduli</em></h1>, <h1>Everything is measured <em>in modules</em></h1>)}
          {t(<p className="ol-lead">Il modulo <strong>m</strong> è un sesto dell'altezza del simbolo. Simbolo e logotipo distano 2 m; intorno al logo resta libero 1 m.</p>,
             <p className="ol-lead">The module <strong>m</strong> is one sixth of the symbol's height. Symbol and wordmark are 2 m apart; 1 m of clear space is kept around the logo.</p>)}
        </div>
        <h2>{t('Orizzontale', 'Horizontal')}</h2>
        <div className="dx-costruzione"><CostruzioneOrizzontale /></div>
        <h2>{t('Verticale', 'Vertical')}</h2>
        <div className="dx-griglia dx-griglia--2" style={{ alignItems: 'center' }}>
          <div className="dx-costruzione" style={{ marginBottom: 0 }}><CostruzioneVerticale /></div>
          <table className="dx-tabella">
            <tbody>
              <tr><td>{t('Simbolo', 'Symbol')}</td><td><strong>x = 6 m</strong></td></tr>
              <tr><td>{t('Distanza simbolo–logotipo', 'Symbol–wordmark distance')}</td><td><strong>2 m</strong></td></tr>
              <tr><td>{t('Larghezza logotipo', 'Wordmark width')}</td><td><strong>{t('3,43 x', '3.43 x')}</strong></td></tr>
              <tr><td>{t('Allineamento', 'Alignment')}</td><td><strong>{t('asse centrale', 'centre axis')}</strong></td></tr>
              <tr><td>{t('Ingombro', 'Overall size')}</td><td><strong>{t('20,6 × 12 m', '20.6 × 12 m')}</strong></td></tr>
              <tr><td>{t('Area di rispetto', 'Clear space')}</td><td><strong>1 m</strong></td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="dx-section">
        <h2>{t('Dimensioni minime', 'Minimum sizes')}</h2>
        <div className="dx-demo dx-row" style={{ alignItems: 'flex-end', gap: 48 }}>
          <div><Logo altezza={marchio.minimoSchermoPx * GEOMETRIA.simbolo / GEOMETRIA.larghezza} /><p className="ol-small" style={{ marginTop: 8 }}>{t('Logo', 'Logo')} · {marchio.minimoStampaMm} mm · {marchio.minimoSchermoPx} px</p></div>
          <div><Logo forma="simbolo" altezza={marchio.simboloMinimoPx} /><p className="ol-small" style={{ marginTop: 8 }}>{t('Simbolo', 'Symbol')} · 6 mm · {marchio.simboloMinimoPx} px</p></div>
        </div>
        <p className="ol-small">{t('Minimi derivati (◈), da confermare con le prove di stampa.', 'Derived minimums (◈), to be confirmed with print tests.')}</p>
      </section>
    </>
  );
}

const FONDO: Record<string, string> = { chiaro: '#FFFFFF', scuro: NAVY };
export function Versioni() {
  const t = useT();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Marchio', 'Logo')}</span>
          {t(<h1>Sei versioni, <em>sempre in tinta piena</em></h1>, <h1>Six versions, <em>always in flat colour</em></h1>)}
          <p className="ol-lead">{t(
            'La versione a colori è la principale. Le altre servono quando fondo o tecnica di stampa non la permettono.',
            "The full-colour version is the primary one. The others are for when the background or printing method doesn't allow it.")}</p>
        </div>
        {(['orizzontale', 'verticale', 'simbolo'] as const).map(forma => (
          <div key={forma}>
            <h2>{forma === 'simbolo' ? t('Solo simbolo', 'Symbol only') : t(`Logo ${forma}`, forma === 'verticale' ? 'Vertical logo' : 'Horizontal logo')}</h2>
            <div className="dx-griglia">
              {versioni.map(v => {
                const file = forma === 'simbolo' ? `OrisLine_simbolo_${v.id}` : `OrisLine_logo_${forma}_${v.id}`;
                return (
                  <div className="dx-tessera" key={v.id}>
                    <div className={`dx-tessera__fondo${forma === 'verticale' ? ' dx-tessera__fondo--v' : forma === 'simbolo' ? ' dx-tessera__fondo--s' : ''}`}
                         style={{ background: v.id === 'bianco' ? '#3A4656' : FONDO[v.fondo] }}>
                      <Logo forma={forma} versione={v.id} altezza={forma === 'orizzontale' ? 44 : 80} />
                    </div>
                    <div className="dx-tessera__meta">
                      <span>{t<string>(v.nome, versioniEN[v.id])}</span>
                      <span><a href={asset(`brand/loghi/${file}.svg`)} download>SVG</a> · <a href={asset(`brand/loghi/${file}.png`)} download>PNG</a></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
      <section className="dx-section">
        <h2>{t('Quale versione, su quale fondo', 'Which version on which background')}</h2>
        <table className="dx-tabella">
          <thead><tr><th>{t('Fondo', 'Background')}</th><th>{t('Versione', 'Version')}</th></tr></thead>
          <tbody>
            <tr><td>{t('Bianco, grigio chiaro', 'White, light grey')}</td><td>{t('A colori', 'Full colour')}</td></tr>
            <tr><td>{t('Blu notte', 'Night blue')}</td><td>{t('Negativo a colori (o negativo)', 'Full colour reversed (or reversed)')}</td></tr>
            <tr><td>{t('Blu OrisLine', 'OrisLine Blue')}</td><td>{t("Negativo: l'anello blu sparirebbe", 'Reversed: the blue ring would disappear')}</td></tr>
            <tr><td>{t('Giallo', 'Yellow')}</td><td>{t('Monocromo blu notte', 'Night blue mono')}</td></tr>
            <tr><td>{t('Fotografia', 'Photography')}</td><td>{t("Monocromo bianco, su una zona calma dell'immagine", 'White mono, on a calm area of the image')}</td></tr>
          </tbody>
        </table>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>{t('Sì', 'Do')}</h4>{t(
            <ul><li>File ufficiali, proporzioni intatte.</li><li>Area di rispetto di 1 m.</li><li>Fondi pieni e calmi.</li></ul>,
            <ul><li>Official files, proportions intact.</li><li>1 m clear space.</li><li>Flat, calm backgrounds.</li></ul>)}</div>
          <div className="dx-dont"><h4>{t('No', "Don't")}</h4>{t(
            <ul>
              <li>Deformare, ruotare, ricolorare.</li><li>Ombre, contorni, sfumature, effetti.</li>
              <li>Cambiare la distanza tra simbolo e nome.</li><li>Riscrivere «OrisLine» con un altro carattere.</li>
              <li>La versione a colori su Blu OrisLine.</li><li>Il simbolo come filigrana di fondo.</li>
            </ul>,
            <ul>
              <li>Distort, rotate, recolour.</li><li>Shadows, outlines, gradients, effects.</li>
              <li>Change the distance between symbol and name.</li><li>Retype “OrisLine” in another typeface.</li>
              <li>The full-colour version on OrisLine Blue.</li><li>The symbol as a background watermark.</li>
            </ul>)}</div>
        </div>
      </section>
    </>
  );
}
