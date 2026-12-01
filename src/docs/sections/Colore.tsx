import { palette, schede, contrasti, scale, gradini } from '../../tokens';
import { Codice } from '../Codice';
import { useCopia } from '../Copiabile';

const SEMANTICI: [string, string][] = [
  ['--ol-bg / -soft / -tint', 'Fondi chiari: bianco, grigio chiaro, blu 50.'],
  ['--ol-bg-dark / -brand', 'Fasce piene: blu notte, Blu OrisLine. Il testo sopra è bianco.'],
  ['--ol-fg', 'Titoli e testo forte: blu notte.'],
  ['--ol-fg-muted', 'Testo corrente lungo e didascalie: ardesia (5,7:1 sul bianco).'],
  ['--ol-fg-accent', 'Parole chiave nei titoli, link, etichette: Blu OrisLine. Mai per paragrafi.'],
  ['--ol-cta / -cta-dark', "Pulsanti: Blu OrisLine su chiaro, giallo su scuro."],
  ['--ol-on-dark / -muted / -accent', 'Testo su fondo scuro: bianco, grigio azzurro, giallo per l\'accento.'],
];
const NOMI = { notte: 'Blu notte', blu: 'Blu OrisLine', giallo: 'Giallo' } as const;
const BASE = { notte: 900, blu: 500, giallo: 500 } as const;
const chiaro = (h: string) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };

export function Colore() {
  const [copiato, copia] = useCopia();
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Fondamenta · ◆ valori del file ufficiale</span>
          <h1>Tre colori, <em>ruoli chiari</em></h1>
          <p className="ol-lead">Il blu notte guida, il Blu OrisLine accompagna, il giallo accende. Sempre in tinta piena: niente sfumature.</p>
        </div>
        <p className="dx-suggerimento">Clic su un colore o su un valore per copiarlo.</p>
        <div className="dx-griglia">
          {schede.map(s => {
            const hex = palette[s.nome], rgb = `rgb(${s.rgb.join(', ')})`, cmyk = s.cmyk.join(' · ');
            return (
              <div className="dx-swatch" key={s.nome}>
                <button type="button" className="dx-swatch__chip" aria-label={`Copia ${hex}`} style={{ background: hex }} onClick={() => copia(hex)} />
                <div className="dx-swatch__meta">
                  <strong>{s.etichetta} · {s.quota}%</strong>
                  <dl>
                    <dt>HEX</dt><dd><button type="button" onClick={() => copia(hex)}>{hex}</button></dd>
                    <dt>RGB</dt><dd><button type="button" onClick={() => copia(rgb)}>{s.rgb.join(' · ')}</button></dd>
                    <dt>CMYK</dt><dd><button type="button" onClick={() => copia(cmyk)}>{cmyk}</button></dd>
                    <dt>Pantone</dt><dd>{s.pantone}</dd>
                    <dt>Token</dt><dd>--ol-{s.nome}</dd>
                  </dl>
                  <p>{s.ruolo}</p>
                </div>
                {(copiato === hex || copiato === rgb || copiato === cmyk) && <span className="dx-copiato">copiato</span>}
              </div>
            );
          })}
        </div>
        <div className="dx-griglia">
          {(['bianco', 'nebbia', 'linea', 'ardesia'] as const).map(n => (
            <div className="dx-swatch" key={n}>
              <button type="button" className="dx-swatch__chip" style={{ background: palette[n], height: 64, borderBottom: '1px solid var(--ol-border)' }} onClick={() => copia(palette[n])} aria-label={`Copia ${palette[n]}`} />
              <div className="dx-swatch__meta"><strong style={{ fontSize: 'var(--ol-fs-body)' }}>{n[0].toUpperCase() + n.slice(1)}</strong><dl><dt>HEX</dt><dd>{palette[n]}</dd><dt>Token</dt><dd>--ol-{n}</dd></dl></div>
              {copiato === palette[n] && <span className="dx-copiato">copiato</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="dx-section">
        <h2>Proporzioni ◈</h2>
        <div style={{ display: 'flex', height: 72, borderRadius: 20, overflow: 'hidden', marginBottom: 12 }}>
          {schede.map(s => <div key={s.nome} style={{ flex: s.quota, background: palette[s.nome], color: s.nome === 'giallo' ? palette.notte : '#fff', padding: '0 18px', display: 'flex', alignItems: 'center', fontWeight: 600 }}>{s.quota}%</div>)}
        </div>
        <p>Le proporzioni riguardano i colori del marchio; il bianco e il grigio chiaro sono lo spazio in cui respirano. Il giallo segna la linea del simbolo, un dato, un invito all'azione: mai grandi superfici.</p>
      </section>

      <section className="dx-section">
        <h2>Scale di tonalità ◈</h2>
        <p>Per interfacce, grafici e stati. Nel marchio solo le basi (riquadrate).</p>
        {(Object.keys(scale) as (keyof typeof scale)[]).map(k => (
          <div className="dx-scala" key={k}>
            <b>{NOMI[k]}</b>
            {scale[k].map((h, i) => (
              <button type="button" key={h} className={gradini[i] === BASE[k] ? 'base' : ''} onClick={() => copia(h)}
                      style={{ background: h, color: chiaro(h) ? palette.notte : '#fff' }} title={`--ol-${k}-${gradini[i]}`}>
                <span>{copiato === h ? 'copiato' : gradini[i]}</span><span>{h}</span>
              </button>
            ))}
          </div>
        ))}
      </section>

      <section className="dx-section">
        <h2>Contrasto</h2>
        <p>Testo corrente almeno 4,5:1; titoli e testo grande (da 24 px, o 19 px SemiBold) almeno 3:1. <strong>Il Blu OrisLine regge titoli, link e pulsanti, non i paragrafi.</strong></p>
        <div className="dx-scroll">
          <table className="dx-tabella">
            <thead><tr><th>Esempio</th><th>Testo su fondo</th><th>Rapporto</th><th>Uso</th></tr></thead>
            <tbody>
              {contrasti.map(c => (
                <tr key={c.testo + c.fondo}>
                  <td><span style={{ background: palette[c.fondo], color: palette[c.testo], padding: '4px 12px', borderRadius: 8, border: '1px solid var(--ol-border)', fontWeight: 600 }}>OrisLine</span></td>
                  <td>{c.testo} su {c.fondo}</td>
                  <td>{c.rapporto.toLocaleString('it-IT')}:1</td>
                  <td>{c.rapporto >= 4.5 ? 'Ogni testo' : c.rapporto >= 3 ? 'Titoli, pulsanti, testo grande' : 'Mai per testo'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dx-section">
        <h2>Token semantici</h2>
        <table className="dx-tabella">
          <thead><tr><th style={{ width: '38%' }}>Token</th><th>A cosa serve</th></tr></thead>
          <tbody>{SEMANTICI.map(([t, d]) => <tr key={t}><td><code>{t}</code></td><td>{d}</td></tr>)}</tbody>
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
