import type { ReactNode } from 'react';

/**
 * Pulsante. ◈ Su fondo chiaro è Blu OrisLine, su fondo scuro è giallo:
 * `fondo` dice dove sta, il colore lo decide il componente.
 */
export function Pulsante({ children, fondo = 'chiaro', tipo = 'primario', freccia = true, href }:
  { children: ReactNode; fondo?: 'chiaro' | 'scuro'; tipo?: 'primario' | 'secondario'; freccia?: boolean; href?: string }) {
  const cls = `ol-btn ol-btn--${tipo}${fondo === 'scuro' ? ' ol-btn--su-scuro' : ''}`;
  const dentro = <>{children}{freccia && tipo === 'primario' && <i aria-hidden>↗</i>}</>;
  return href ? <a className={cls} href={href}>{dentro}</a> : <button type="button" className={cls}>{dentro}</button>;
}

export type FondoFascia = 'bianco' | 'nebbia' | 'notte' | 'blu';
/** Fascia a tutta larghezza con contenitore allineato. Solo tinte piene. */
export function Fascia({ fondo = 'bianco', children }: { fondo?: FondoFascia; children: ReactNode }) {
  return <section className={`ol-fascia ol-fascia--${fondo}`}><div className="ol-fascia__inner">{children}</div></section>;
}

/** Etichetta con la linea gialla a 45°. */
export function Etichetta({ children }: { children: ReactNode }) {
  return <span className="ol-etichetta">{children}</span>;
}

/** Titolo con parola chiave in Blu OrisLine (giallo su fondo scuro). */
export function Titolo({ prima, chiave, livello = 2 }: { prima: string; chiave?: string; livello?: 1 | 2 }) {
  const T = livello === 1 ? 'h1' : 'h2';
  return <T className="ol-titolo">{prima}{chiave && <> <em>{chiave}</em></>}</T>;
}

/** Scheda: angoli 28 px, fondo pieno, nessuna ombra. */
export function Scheda({ titolo, testo, numero, scura = false }: { titolo: string; testo?: string; numero?: string; scura?: boolean }) {
  return (
    <div className={`ol-scheda${scura ? ' ol-scheda--scura' : ''}`}>
      {numero && <span className="ol-scheda__n">{numero}</span>}
      <div><h3>{titolo}</h3>{testo && <p>{testo}</p>}</div>
    </div>
  );
}

/** Dato: SemiBold grande, il segno in giallo. ◈ p.23 */
export function Dato({ valore, segno, didascalia }: { valore: string; segno?: string; didascalia?: string }) {
  return (
    <div className="ol-dato">
      <span className="ol-dato__valore">{valore}{segno && <span className="ol-dato__segno">{segno}</span>}</span>
      {didascalia && <span className="ol-dato__didascalia">{didascalia}</span>}
    </div>
  );
}

/** Elenco con la linea gialla al posto del punto. ◈ p.24 */
export function ElencoLinea({ voci }: { voci: string[] }) {
  return <ul className="ol-elenco">{voci.map(v => <li key={v}>{v}</li>)}</ul>;
}

/** Notifica d'interfaccia (unico elemento con ombra). */
export function Notifica({ titolo, testo, stato = 'successo' }: { titolo: string; testo?: string; stato?: 'successo' | 'info' }) {
  return (
    <div className={`ol-notifica ol-notifica--${stato}`}>
      <span className="ol-notifica__ic" aria-hidden>{stato === 'successo' ? '✓' : 'i'}</span>
      <div><b>{titolo}</b>{testo && <small>{testo}</small>}</div>
    </div>
  );
}
