import { createContext, useContext } from 'react';

/**
 * Lingua della documentazione (IT / EN).
 *
 * Vale solo per le pagine docs: i componenti e i token del pacchetto restano in italiano.
 * La lingua vive nel parametro `?lang=en` dell'URL (il link in inglese si può mandare)
 * e, in mancanza, nell'ultima scelta salvata nel browser.
 */
export type Lingua = 'it' | 'en';

const Ctx = createContext<Lingua>('it');
export const LinguaProvider = Ctx.Provider;

export const useLingua = () => useContext(Ctx);

/** `t(italiano, inglese)`: restituisce il valore della lingua attiva (stringhe, JSX, dati). */
export function useT() {
  const l = useLingua();
  return <X,>(it: X, en: X): X => (l === 'en' ? en : it);
}

const CHIAVE = 'ol-ds-lingua';

export function linguaIniziale(): Lingua {
  const p = new URLSearchParams(window.location.search).get('lang');
  if (p === 'en' || p === 'it') return p;
  try { return localStorage.getItem(CHIAVE) === 'en' ? 'en' : 'it'; } catch { return 'it'; }
}

export function salvaLingua(l: Lingua) {
  try { localStorage.setItem(CHIAVE, l); } catch { /* navigazione privata */ }
  const url = new URL(window.location.href);
  if (l === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  window.history.replaceState(null, '', url);
  document.documentElement.lang = l;
}

/** Numero con la virgola o il punto decimale secondo la lingua. */
export const numero = (n: number, l: Lingua) => n.toLocaleString(l === 'en' ? 'en-US' : 'it-IT');
