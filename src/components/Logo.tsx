import { TRACCIATI, GEOMETRIA } from '../marchio';
import { palette } from '../tokens';
import type { Versione } from '../tokens';

const { notte, blu, giallo, bianco } = palette;
/** [anello, linea, nome] per ogni versione. ◆ */
const COLORI: Record<Versione, [string, string, string]> = {
  'colori':          [blu, giallo, notte],
  'negativo-colori': [blu, giallo, bianco],
  'negativo':        [bianco, giallo, bianco],
  'blu-notte':       [notte, notte, notte],
  'nero':            ['#000000', '#000000', '#000000'],
  'bianco':          [bianco, bianco, bianco],
};

const { simbolo: SW, larghezza: LW, inizioLogotipo: X0, logotipoAlto: WY0, logotipoBasso: WY1 } = GEOMETRIA;
const M = SW / 6;
const simbolo = (r: string, p: string) => (<><path d={TRACCIATI.anello} fill={r} /><path d={TRACCIATI.linea} fill={p} /></>);
const nome = (c: string) => TRACCIATI.logotipo.map((d, i) => <path key={i} d={d} fill={c} />);

type Forma = 'orizzontale' | 'verticale' | 'simbolo';

/**
 * Il marchio OrisLine, disegnato dai tracciati ufficiali.
 * `altezza` = altezza del simbolo in px. Si usa sempre intero: mai ricomporlo con il font.
 */
export function Logo({ forma = 'orizzontale', versione = 'colori', altezza = 48, titolo = 'OrisLine' }:
  { forma?: Forma; versione?: Versione; altezza?: number; titolo?: string }) {
  const [r, p, w] = COLORI[versione];
  if (forma === 'simbolo') {
    return <svg role="img" aria-label={titolo} viewBox={`0 0 ${SW} ${SW}`} height={altezza} width={altezza}>{simbolo(r, p)}</svg>;
  }
  if (forma === 'verticale') {
    const VW = LW - X0, VH = SW + 2 * M + (WY1 - WY0), k = altezza / SW;
    return (
      <svg role="img" aria-label={titolo} viewBox={`0 0 ${VW} ${VH}`} width={VW * k} height={VH * k}>
        <g transform={`translate(${(VW - SW) / 2},0)`}>{simbolo(r, p)}</g>
        <g transform={`translate(${-X0},${SW + 2 * M - WY0})`}>{nome(w)}</g>
      </svg>
    );
  }
  return (
    <svg role="img" aria-label={titolo} viewBox={`0 0 ${LW} ${SW}`} height={altezza} width={(LW / SW) * altezza}>
      {simbolo(r, p)}{nome(w)}
    </svg>
  );
}

/** ◈ Logo icona: simbolo al 60% del lato, angoli al 22,5%. */
export function Icona({ fondo = 'notte', lato = 96 }: { fondo?: 'notte' | 'blu' | 'bianco'; lato?: number }) {
  const [bg, r, p] = fondo === 'notte' ? [notte, bianco, giallo] : fondo === 'blu' ? [blu, bianco, giallo] : [bianco, blu, giallo];
  const s = (512 * 0.6) / SW, o = (512 - SW * s) / 2;
  return (
    <svg role="img" aria-label="OrisLine" viewBox="0 0 512 512" width={lato} height={lato}>
      <rect width="512" height="512" rx="115.2" fill={bg} />
      <g transform={`translate(${o},${o}) scale(${s})`}>{simbolo(r, p)}</g>
    </svg>
  );
}
