import { identita } from '../../tokens';

export function Inizio() {
  return (
    <>
      <section className="dx-section">
        <div className="dx-h">
          <span className="ol-etichetta">Partire da qui</span>
          <h1>Liberare il professionista, perché possa dedicarsi <em>alla cura dei pazienti</em></h1>
          <p className="ol-lead">
            Dal 1995 OrisLine sviluppa gestionali per studi dentistici e laboratori odontotecnici: <strong>OrisDent</strong> e
            <strong> OrisLab</strong>. Oltre 7.000 studi in Italia lavorano con OrisLine, parte del gruppo Henry Schein One.
          </p>
        </div>
        <div className="dx-note">
          <p>
            Questo design system traduce in codice il marchio approvato e il <strong>brand book v0.2</strong>
            (<code>01. Brand/Brandbook/</code>). I valori ◆ vengono dal file ufficiale del logo e non si toccano; ◈ dal
            brand book; il resto è derivato e va confermato con l'uso.
          </p>
        </div>
      </section>

      <section className="dx-section">
        <h2>Sei parole da cui nasce il simbolo</h2>
        <div className="dx-valori">{identita.attributi.map(a => <div key={a}>{a}</div>)}</div>
        <div className="dx-griglia dx-griglia--3">
          <div className="ol-scheda" style={{ background: 'var(--ol-blu-50)' }}><div><span className="ol-etichetta">Preservare</span><p>{identita.preservare}</p></div></div>
          <div className="ol-scheda" style={{ background: 'var(--ol-giallo-50)' }}><div><span className="ol-etichetta">Cambiare</span><p>{identita.cambiare}</p></div></div>
          <div className="ol-scheda"><div><span className="ol-etichetta">Evitare</span><p>{identita.evitare}</p></div></div>
        </div>
      </section>

      <section className="dx-section">
        <h2>Tre regole prima di tutto</h2>
        <div className="dx-do-dont">
          <div className="dx-do"><h4>Sempre</h4><ul>
            <li>Tinte piene: blu notte, Blu OrisLine, giallo, bianco.</li>
            <li>Molto bianco intorno alle cose. Pulito e minimale.</li>
            <li>Il logo dai file ufficiali o dal componente <code>&lt;Logo /&gt;</code>.</li>
          </ul></div>
          <div className="dx-dont"><h4>Mai</h4><ul>
            <li>Sfumature, ombre decorative, effetti.</li>
            <li>Il simbolo ingrandito come filigrana o texture di fondo.</li>
            <li>Il giallo come fondo di grandi superfici o per testi lunghi.</li>
          </ul></div>
        </div>
      </section>
    </>
  );
}
