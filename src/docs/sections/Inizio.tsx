import { identita } from '../../tokens';
import { identitaEN } from '../en';
import { useT } from '../lingua';

export function Inizio() {
  const t = useT();
  const id = t<typeof identitaEN>(identita as unknown as typeof identitaEN, identitaEN);
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">{t('Partire da qui', 'Start here')}</span>
          {t(<h1>Liberare il professionista, perché possa dedicarsi <em>alla cura dei pazienti</em></h1>,
             <h1>Free professionals so they can focus on <em>caring for patients</em></h1>)}
          {t(
            <p className="ol-lead">
              Dal 1995 OrisLine sviluppa gestionali per studi dentistici e laboratori odontotecnici: <strong>OrisDent</strong> e
              <strong> OrisLab</strong>. Oltre 7.000 studi in Italia lavorano con OrisLine, parte del gruppo Henry Schein One.
            </p>,
            <p className="ol-lead">
              Since 1995 OrisLine has been developing management software for dental practices and dental labs: <strong>OrisDent</strong> and
              <strong> OrisLab</strong>. More than 7,000 practices in Italy work with OrisLine, part of the Henry Schein One group.
            </p>)}
        </div>
        <div className="dx-note">
          {t(
            <p>
              Questo design system traduce in codice il marchio approvato e il <strong>brand book v0.3</strong>{' '}
              (<code>01. Brand/Brandbook/</code>). I valori ◆ vengono dal file ufficiale del logo e non si toccano; ◈ dal
              brand book; il resto è derivato e va confermato con l'uso.
            </p>,
            <p>
              This design system turns the approved logo and the <strong>brand book v0.3</strong> into code
              (<code>01. Brand/Brandbook/</code>). Values marked ◆ come from the official logo file and must not be changed; ◈ from
              the brand book; everything else is derived and should be confirmed through use.
            </p>)}
        </div>
      </section>

      <section className="dx-section">
        <h2>{t('Sei parole da cui nasce il simbolo', 'Six words behind the symbol')}</h2>
        <div className="dx-valori">{id.attributi.map(a => <div key={a}>{a}</div>)}</div>
        <div className="dx-griglia dx-griglia--3">
          <div className="ol-scheda" style={{ background: 'var(--ol-blu-50)' }}><div><span className="ol-etichetta">{t('Preservare', 'Keep')}</span><p>{id.preservare}</p></div></div>
          <div className="ol-scheda" style={{ background: 'var(--ol-giallo-50)' }}><div><span className="ol-etichetta">{t('Cambiare', 'Change')}</span><p>{id.cambiare}</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">{t('Evitare', 'Avoid')}</span><p>{id.evitare}</p></div></div>
        </div>
      </section>

      <section className="dx-section">
        <h2>{t('Tre regole prima di tutto', 'Three rules above all')}</h2>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>{t('Sempre', 'Always')}</h4>{t(
            <ul>
              <li>Tinte piene: blu notte, Blu OrisLine, giallo, bianco.</li>
              <li>Molto bianco intorno alle cose. Pulito e minimale.</li>
              <li>Il logo dai file ufficiali o dal componente <code>&lt;Logo /&gt;</code>.</li>
            </ul>,
            <ul>
              <li>Flat colours: night blue, OrisLine Blue, yellow, white.</li>
              <li>Plenty of white space around things. Clean and minimal.</li>
              <li>The logo from the official files or the <code>&lt;Logo /&gt;</code> component.</li>
            </ul>)}
          </div>
          <div className="dx-dont"><h4>{t('Mai', 'Never')}</h4>{t(
            <ul>
              <li>Sfumature, ombre decorative, effetti.</li>
              <li>Il simbolo ingrandito come filigrana o texture di fondo.</li>
              <li>Il giallo come fondo di grandi superfici o per testi lunghi.</li>
            </ul>,
            <ul>
              <li>Gradients, decorative shadows, effects.</li>
              <li>The symbol enlarged as a watermark or background texture.</li>
              <li>Yellow as a background for large areas or for long text.</li>
            </ul>)}
          </div>
        </div>
      </section>
    </>
  );
}
