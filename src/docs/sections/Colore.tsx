import { palette, schede, contrasti, scale, gradini, type NomeColore } from '../../tokens';
import { ruoliEN } from '../en';
import { Codice } from '../Codice';
import { useCopia } from '../Copiabile';
import { useLingua, useT, numero } from '../lingua';

const SEMANTICI: [string, string, string][] = [
  ['--ol-bg / -soft / -tint', 'Fondi chiari: bianco, grigio chiaro, blu 50.', 'Light backgrounds: white, light grey, blue 50.'],
  ['--ol-bg-dark / -brand', 'Fasce piene: blu notte, Blu OrisLine. Il testo sopra è bianco.', 'Flat bands: night blue, OrisLine Blue. Text on top is white.'],
  ['--ol-fg', 'Titoli e testo forte: blu notte.', 'Headings and strong text: night blue.'],
  ['--ol-fg-muted', 'Testo corrente lungo e didascalie: ardesia (5,7:1 sul bianco).', 'Long body text and captions: slate (5.7:1 on white).'],
  ['--ol-fg-accent', 'Parole chiave nei titoli, link, etichette: Blu OrisLine. Mai per paragrafi.', 'Keywords in headings, links, labels: OrisLine Blue. Never for paragraphs.'],
  ['--ol-cta / -cta-dark', 'Pulsanti: Blu OrisLine su chiaro, giallo su scuro.', 'Buttons: OrisLine Blue on light, yellow on dark.'],
  ['--ol-on-dark / -muted / -accent', "Testo su fondo scuro: bianco, grigio azzurro, giallo per l'accento.", 'Text on dark backgrounds: white, blue-grey, yellow for the accent.'],
];
const NOMI = { notte: ['Blu notte', 'Night blue'], blu: ['Blu OrisLine', 'OrisLine Blue'], giallo: ['Giallo', 'Yellow'] } as const;
const NEUTRI = { bianco: ['Bianco', 'White'], nebbia: ['Nebbia', 'Mist'], linea: ['Linea', 'Line'], ardesia: ['Ardesia', 'Slate'] } as const;
const BASE = { notte: 900, blu: 500, giallo: 500 } as const;
const chiaro = (h: string) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };

export function Colore() {
  const [copiato, copia] = useCopia();
  const t = useT();
  const lingua = useLingua();
  const i = t(0, 1);
  const nomeColore = (n: NomeColore) => (n in NEUTRI ? NEUTRI[n as keyof typeof NEUTRI][i] : NOMI[n as keyof typeof NOMI][i]).toLowerCase();
  const copiatoTxt = t('copiato', 'copied');
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Fondamenta · ◆ valori del file ufficiale', 'Foundations · ◆ values from the official file')}</span>
          {t(<h1>Tre colori, <em>ruoli chiari</em></h1>, <h1>Three colours, <em>clear roles</em></h1>)}
          <p className="ol-lead">{t(
            'Il blu notte guida, il Blu OrisLine accompagna, il giallo accende. Sempre in tinta piena: niente sfumature.',
            'Night blue leads, OrisLine Blue supports, yellow sparks. Always flat colour: no gradients.')}</p>
        </div>
        <p className="dx-suggerimento">{t('Clic su un colore o su un valore per copiarlo.', 'Click a colour or a value to copy it.')}</p>
        <div className="dx-griglia">
          {schede.map(s => {
            const hex = palette[s.nome], rgb = `rgb(${s.rgb.join(', ')})`, cmyk = s.cmyk.join(' · ');
            return (
              <div className="dx-swatch" key={s.nome}>
                <button type="button" className="dx-swatch__chip" aria-label={`${t('Copia', 'Copy')} ${hex}`} style={{ background: hex }} onClick={() => copia(hex)} />
                <div className="dx-swatch__meta">
                  <strong>{t(s.etichetta, ruoliEN[s.nome].etichetta)} · {s.quota}%</strong>
                  <dl>
                    <dt>HEX</dt><dd><button type="button" onClick={() => copia(hex)}>{hex}</button></dd>
                    <dt>RGB</dt><dd><button type="button" onClick={() => copia(rgb)}>{s.rgb.join(' · ')}</button></dd>
                    <dt>CMYK</dt><dd><button type="button" onClick={() => copia(cmyk)}>{cmyk}</button></dd>
                    <dt>Pantone</dt><dd>{s.pantone}</dd>
                    <dt>Token</dt><dd>--ol-{s.nome}</dd>
                  </dl>
                  <p>{t(s.ruolo, ruoliEN[s.nome].ruolo)}</p>
                </div>
                {(copiato === hex || copiato === rgb || copiato === cmyk) && <span className="dx-copiato">{copiatoTxt}</span>}
              </div>
            );
          })}
        </div>
        <div className="dx-griglia">
          {(['bianco', 'nebbia', 'linea', 'ardesia'] as const).map(n => (
            <div className="dx-swatch" key={n}>
              <button type="button" className="dx-swatch__chip" style={{ background: palette[n], height: 64, borderBottom: '1px solid var(--ol-border)' }} onClick={() => copia(palette[n])} aria-label={`${t('Copia', 'Copy')} ${palette[n]}`} />
              <div className="dx-swatch__meta"><strong style={{ fontSize: 'var(--ol-fs-body)' }}>{NEUTRI[n][i]}</strong><dl><dt>HEX</dt><dd>{palette[n]}</dd><dt>Token</dt><dd>--ol-{n}</dd></dl></div>
              {copiato === palette[n] && <span className="dx-copiato">{copiatoTxt}</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="dx-section">
        <h2>{t('Proporzioni ◈', 'Proportions ◈')}</h2>
        <div style={{ display: 'flex', height: 72, borderRadius: 20, overflow: 'hidden', marginBottom: 12 }}>
          {schede.map(s => <div key={s.nome} style={{ flex: s.quota, background: palette[s.nome], color: s.nome === 'giallo' ? palette.notte : '#fff', padding: '0 18px', display: 'flex', alignItems: 'center', fontWeight: 600 }}>{s.quota}%</div>)}
        </div>
        <p>{t(
          "Le proporzioni riguardano i colori del marchio; il bianco e il grigio chiaro sono lo spazio in cui respirano. Il giallo segna la linea del simbolo, un dato, un invito all'azione: mai grandi superfici.",
          'The proportions apply to the brand colours; white and light grey are the space they breathe in. Yellow marks the line of the symbol, a figure, a call to action: never large areas.')}</p>
      </section>

      <section className="dx-section">
        <h2>{t('Scale di tonalità ◈', 'Tint scales ◈')}</h2>
        <p>{t('Per interfacce, grafici e stati. Nel marchio solo le basi (riquadrate).', 'For interfaces, charts and states. In the logo only the base colours (outlined).')}</p>
        {(Object.keys(scale) as (keyof typeof scale)[]).map(k => (
          <div className="dx-scala" key={k}>
            <b>{NOMI[k][i]}</b>
            {scale[k].map((h, j) => (
              <button type="button" key={h} className={gradini[j] === BASE[k] ? 'base' : ''} onClick={() => copia(h)}
                      style={{ background: h, color: chiaro(h) ? palette.notte : '#fff' }} title={`--ol-${k}-${gradini[j]}`}>
                <span>{copiato === h ? copiatoTxt : gradini[j]}</span><span>{h}</span>
              </button>
            ))}
          </div>
        ))}
      </section>

      <section className="dx-section">
        <h2>{t('Contrasto', 'Contrast')}</h2>
        {t(
          <p>Testo corrente almeno 4,5:1; titoli e testo grande (da 24 px, o 19 px SemiBold) almeno 3:1. <strong>Il Blu OrisLine regge titoli, link e pulsanti, non i paragrafi.</strong></p>,
          <p>Body text at least 4.5:1; headings and large text (from 24 px, or 19 px SemiBold) at least 3:1. <strong>OrisLine Blue works for headings, links and buttons, not for paragraphs.</strong></p>)}
        <div className="dx-scroll">
          <table className="dx-tabella">
            <thead><tr><th>{t('Esempio', 'Sample')}</th><th>{t('Testo su fondo', 'Text on background')}</th><th>{t('Rapporto', 'Ratio')}</th><th>{t('Uso', 'Use')}</th></tr></thead>
            <tbody>
              {contrasti.map(c => (
                <tr key={c.testo + c.fondo}>
                  <td><span style={{ background: palette[c.fondo], color: palette[c.testo], padding: '4px 12px', borderRadius: 8, border: '1px solid var(--ol-border)', fontWeight: 600 }}>OrisLine</span></td>
                  <td>{t(`${c.testo} su ${c.fondo}`, `${nomeColore(c.testo)} on ${nomeColore(c.fondo)}`)}</td>
                  <td>{numero(c.rapporto, lingua)}:1</td>
                  <td>{c.rapporto >= 4.5 ? t('Ogni testo', 'Any text') : c.rapporto >= 3 ? t('Titoli, pulsanti, testo grande', 'Headings, buttons, large text') : t('Mai per testo', 'Never for text')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dx-section">
        <h2>{t('Token semantici', 'Semantic tokens')}</h2>
        <table className="dx-tabella">
          <thead><tr><th style={{ width: '38%' }}>Token</th><th>{t('A cosa serve', 'What it is for')}</th></tr></thead>
          <tbody>{SEMANTICI.map(([tk, it, en]) => <tr key={tk}><td><code>{tk}</code></td><td>{t(it, en)}</td></tr>)}</tbody>
        </table>
        <Codice>{`.scheda-modulo {
  background: ⟦var(--ol-bg-soft)⟧;
  color: ⟦var(--ol-fg)⟧;
  border-radius: ⟦var(--ol-radius-lg)⟧;
}`}</Codice>
      </section>
    </>
  );
}
