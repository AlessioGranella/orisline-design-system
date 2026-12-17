# Istruzioni per Claude Code — OrisLine Design System

Design system di **OrisLine** (gestionali per studi dentistici, dal 1995). Cliente personale di Alessio Granella
(Visual & Brand). Manuale: `../DESIGN.md`. ◆ = file ufficiale del logo (`01_Orisline/LOGO/`), ◈ = brand book v0.3
(`../Brandbook/`). Il resto è derivato.

## Fonte di verità
- Token: `src/styles/colors_and_type.css` (prefisso `--ol-*`). Specchio in `src/tokens.ts`: allinearli a mano.
- Marchio: `src/marchio.ts` (tracciati, generato da `scripts/marchio.py`). Geometria = file ufficiale.
- Componenti: `src/styles/components.css` (prefisso `ol-`) + `src/components/`.
- Asset: `public/brand/` (loghi copiati da `../Logo OrisLine/`, favicon e foto da `../Brandbook/`, fotografia/illustrazione/icone del cap. 08).
  Gli zip li genera `scripts/pacchetti.sh` (pre dev/build): non vanno in repo.

## Regole non negoziabili
1. Tre colori del marchio: blu notte #0C2340, Blu OrisLine #307FE2, giallo #F1BE48 (+ neutri). Proporzione 62/28/10.
2. **Niente sfumature. Niente simbolo in filigrana.** Pulito e minimale (richiesta esplicita di Alessio).
3. Pulsanti: blu su fondo chiaro, giallo su fondo scuro.
4. Blu OrisLine su bianco = 3,99:1: mai per paragrafi. Giallo mai per testo su chiaro.
5. Solo **Prompt**. Il logotipo non si riscrive col font: `<Logo />` o file ufficiali.
6. Griglia marchio: modulo m = 1/6 simbolo; distanza simbolo–nome 2 m; rispetto 1 m. Vale anche per il verticale.
7. Solo token semantici nei componenti, mai esadecimali in chiaro.

## Gotcha
- Se cambiano colori o loghi: aggiornare insieme `colors_and_type.css`, `tokens.ts`, `../DESIGN.md`,
  `../Brandbook/scripts/build.py` (rigenera brand book e kit loghi) e ricopiare i loghi in `public/brand/loghi/`.
- **Testo su fasce piene**: regola esplicita `.ol-fascia--notte p {…}`, la regola globale su `p` vince sull'ereditarietà.
- **Path degli asset** sempre via `asset()` in `src/asset.ts`.
- **Due lingue (IT/EN)** nella pagina docs: switch nella barra laterale, `?lang=en` nell'URL. Ogni testo si scrive
  come `t('italiano', 'english')` (`useT()` in `src/docs/lingua.tsx`); i dati italiani di `tokens.ts` hanno lo specchio
  inglese in `src/docs/en.ts`, da aggiornare insieme. Componenti, prop e token restano in italiano.
- Le foto in `public/brand/foto/` sono mockup AI della presentazione, non foto reali OrisLine.
