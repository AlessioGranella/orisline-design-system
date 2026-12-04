import { ICONE, ACCENTO_ICONA, icona, type NomeIcona } from '../icone';
import { palette } from '../tokens';

/**
 * Icona a tratto OrisLine.
 * - `fondo="scuro"`: tratto bianco, accento giallo.
 * - `accento={false}`: dentro le interfacce del software; il tratto prende il colore del testo (currentColor).
 */
export function IconaTratto({ nome, lato = 24, fondo = 'chiaro', accento = true, titolo }:
  { nome: NomeIcona; lato?: number; fondo?: 'chiaro' | 'scuro'; accento?: boolean; titolo?: string }) {
  const tratto = !accento ? 'currentColor' : fondo === 'scuro' ? palette.bianco : palette.notte;
  return (
    <svg width={lato} height={lato} viewBox={icona.viewBox} fill="none" strokeLinecap="round" strokeLinejoin="round"
      style={{ overflow: 'visible', display: 'block' }} role={titolo ? 'img' : undefined} aria-label={titolo} aria-hidden={titolo ? undefined : true}>
      {ICONE[nome].map(d => <path key={d} d={d} stroke={tratto} strokeWidth={icona.tratto} />)}
      {accento && <path d={ACCENTO_ICONA} stroke={palette.giallo} strokeWidth={icona.accento} />}
    </svg>
  );
}
