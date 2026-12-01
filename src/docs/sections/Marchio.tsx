import type { ReactNode } from 'react';
import { Logo } from '../../components/Logo';
import { TRACCIATI, GEOMETRIA } from '../../marchio';
import { palette, versioni, marchio } from '../../tokens';
import { asset } from '../../asset';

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
  return (
    <svg viewBox={`${-M - 30} ${-M - 70} ${LW + 2 * M + 260} ${SW + 2 * M + 140}`} role="img" aria-label="Costruzione del logo orizzontale">
      <Griglia x0={-M} y0={-M} w={LW + 2 * M} h={SW + 2 * M} righe={[-M, ...SEI, SW + M]} colonne={[-M, 0, SW, SW + M, X0, LW, LW + M]} />
      <rect x={SW} y={-M} width={X0 - SW} height={SW + 2 * M} fill={BLU} fillOpacity={.1} />
      <g fill="none" stroke={BLU} strokeWidth={1.3}><circle cx={C} cy={C} r={C} /><line x1={C - 170} y1={C + 170} x2={C + 170} y2={C - 170} /></g>
      {sym()}{word()}
      <Mod x={-M} y={0} /><Mod x={SW} y={-M} /><Mod x={SW + M} y={-M} />
      <T x={(SW + X0) / 2} y={-M - 22} a="middle">2 m</T>
      <T x={C} y={SW + M + 44} a="middle">x = 6 m</T>
      <T x={(X0 + LW) / 2} y={SW + M + 44} a="middle">logotipo · 3,43 x</T>
      <T x={C - 200} y={C + 190} a="end" w={300}>45°</T>
      {([[50.76, 'maiuscole'], [107.04, 'altezza x'], [230.41, 'linea di base']] as const).map(([y, s]) => (
        <g key={s}><line x1={X0} x2={LW + M + 20} y1={y} y2={y} stroke={NAVY} strokeOpacity={.35} /><T x={LW + M + 34} y={y + 8} w={300}>{s}</T></g>
      ))}
    </svg>
  );
}

export function CostruzioneVerticale() {
  const VW = LW - X0, WT = SW + 2 * M, VH = WT + (WY1 - WY0), sx = (VW - SW) / 2, wy = WT - WY0;
  return (
    <svg viewBox={`${-M - 30} ${-M - 80} ${VW + 2 * M + 230} ${VH + 2 * M + 170}`} role="img" aria-label="Costruzione del logo verticale">
      <Griglia x0={-M} y0={-M} w={VW + 2 * M} h={VH + 2 * M}
        righe={[-M, ...SEI, SW + M, WT, wy + 50.76, wy + 107.04, wy + 230.41, VH, VH + M]} colonne={[-M, 0, sx, VW / 2, sx + SW, VW, VW + M]} />
      <rect x={-M} y={SW} width={VW + 2 * M} height={2 * M} fill={BLU} fillOpacity={.1} />
      <line x1={VW / 2} x2={VW / 2} y1={-M - 30} y2={VH + M + 30} stroke={BLU} strokeWidth={2} />
      <g transform={`translate(${sx},0)`}>{sym()}</g>
      <g transform={`translate(${-X0},${wy})`}>{word()}</g>
      <Mod x={-M} y={0} /><Mod x={sx} y={-M} /><Mod x={VW} y={VH} />
      <T x={VW + M + 24} y={SW / 2 + 8}>x = 6 m</T>
      <T x={VW + M + 24} y={SW + M - 4}>2 m</T>
      <T x={VW + M + 24} y={wy + 50.76 + 14} w={300}>maiuscole</T>
      <T x={VW + M + 24} y={wy + 230.41 + 8} w={300}>linea di base</T>
      <T x={VW / 2} y={-M - 44} a="middle">asse</T>
      <T x={VW / 2} y={VH + M + 58} a="middle">logotipo · 3,43 x</T>
    </svg>
  );
}

export function Marchio() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Marchio</span>
          <h1>Simbolo <em>+ logotipo</em></h1>
          <p className="ol-lead">
            Lo specchietto odontoiatrico, la «O» di Oris e la linea in un solo segno. Accanto, il nome: «Oris» pieno,
            «Line» leggero.
          </p>
        </div>
        <div className="dx-demo dx-demo--centro"><Logo altezza={120} /></div>
        <div className="dx-griglia dx-griglia--3">
          <div className="ol-scheda"><div><span className="ol-etichetta">Specchietto</span><p>Lo strumento con cui inizia ogni visita: il richiamo diretto al settore.</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">Lettera «O»</span><p>La O di Oris. L'apertura in alto è spazio liberato per il professionista.</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">Linea</span><p>La «Line» del nome: direzione, focus sul cliente, semplificazione.</p></div></div>
        </div>
        <div className="dx-note">
          <p>
            Il logotipo è <strong>disegnato</strong>: non si riscrive con il font Prompt. In codice si usa il componente
            <code> &lt;Logo /&gt;</code>, che disegna i tracciati ufficiali; fuori dal codice, i file in Download.
          </p>
        </div>
      </section>
    </>
  );
}

export function Costruzione() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Marchio · ◆ griglia del file ufficiale</span>
          <h1>Tutto si misura <em>in moduli</em></h1>
          <p className="ol-lead">Il modulo <strong>m</strong> è un sesto dell'altezza del simbolo. Simbolo e logotipo distano 2 m; intorno al logo resta libero 1 m.</p>
        </div>
        <h2>Orizzontale</h2>
        <div className="dx-costruzione"><CostruzioneOrizzontale /></div>
        <h2>Verticale</h2>
        <div className="dx-griglia dx-griglia--2" style={{ alignItems: 'center' }}>
          <div className="dx-costruzione" style={{ marginBottom: 0 }}><CostruzioneVerticale /></div>
          <table className="dx-tabella">
            <tbody>
              <tr><td>Simbolo</td><td><strong>x = 6 m</strong></td></tr>
              <tr><td>Distanza simbolo–logotipo</td><td><strong>2 m</strong></td></tr>
              <tr><td>Larghezza logotipo</td><td><strong>3,43 x</strong></td></tr>
              <tr><td>Allineamento</td><td><strong>asse centrale</strong></td></tr>
              <tr><td>Ingombro</td><td><strong>20,6 × 12 m</strong></td></tr>
              <tr><td>Area di rispetto</td><td><strong>1 m</strong></td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="dx-section">
        <h2>Dimensioni minime</h2>
        <div className="dx-demo dx-row" style={{ alignItems: 'flex-end', gap: 48 }}>
          <div><Logo altezza={marchio.minimoSchermoPx * GEOMETRIA.simbolo / GEOMETRIA.larghezza} /><p className="ol-small" style={{ marginTop: 8 }}>Logo · {marchio.minimoStampaMm} mm · {marchio.minimoSchermoPx} px</p></div>
          <div><Logo forma="simbolo" altezza={marchio.simboloMinimoPx} /><p className="ol-small" style={{ marginTop: 8 }}>Simbolo · 6 mm · {marchio.simboloMinimoPx} px</p></div>
        </div>
        <p className="ol-small">Minimi derivati (◈), da confermare con le prove di stampa.</p>
      </section>
    </>
  );
}

const FONDO: Record<string, string> = { chiaro: '#FFFFFF', scuro: NAVY };
export function Versioni() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Marchio</span>
          <h1>Sei versioni, <em>sempre in tinta piena</em></h1>
          <p className="ol-lead">La versione a colori è la principale. Le altre servono quando fondo o tecnica di stampa non la permettono.</p>
        </div>
        {(['orizzontale', 'verticale', 'simbolo'] as const).map(forma => (
          <div key={forma}>
            <h2>{forma === 'simbolo' ? 'Solo simbolo' : `Logo ${forma}`}</h2>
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
                      <span>{v.nome}</span>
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
        <h2>Quale versione, su quale fondo</h2>
        <table className="dx-tabella">
          <thead><tr><th>Fondo</th><th>Versione</th></tr></thead>
          <tbody>
            <tr><td>Bianco, grigio chiaro</td><td>A colori</td></tr>
            <tr><td>Blu notte</td><td>Negativo a colori (o negativo)</td></tr>
            <tr><td>Blu OrisLine</td><td>Negativo: l'anello blu sparirebbe</td></tr>
            <tr><td>Giallo</td><td>Monocromo blu notte</td></tr>
            <tr><td>Fotografia</td><td>Monocromo bianco, su una zona calma dell'immagine</td></tr>
          </tbody>
        </table>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>Sì</h4><ul><li>File ufficiali, proporzioni intatte.</li><li>Area di rispetto di 1 m.</li><li>Fondi pieni e calmi.</li></ul></div>
          <div className="dx-dont"><h4>No</h4><ul>
            <li>Deformare, ruotare, ricolorare.</li><li>Ombre, contorni, sfumature, effetti.</li>
            <li>Cambiare la distanza tra simbolo e nome.</li><li>Riscrivere «OrisLine» con un altro carattere.</li>
            <li>La versione a colori su Blu OrisLine.</li><li>Il simbolo come filigrana di fondo.</li>
          </ul></div>
        </div>
      </section>
    </>
  );
}
