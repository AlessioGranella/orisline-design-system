/**
 * Specchio JS dei token di src/styles/colors_and_type.css.
 * Vanno tenuti allineati a mano. ◆ = file ufficiale del logo, ◈ = brand book v0.2.
 */

/** ◆ I tre colori del marchio + i neutri di supporto ◈. */
export const palette = {
  notte:   '#0C2340',
  blu:     '#307FE2',
  giallo:  '#F1BE48',
  bianco:  '#FFFFFF',
  nebbia:  '#F4F6F9',
  linea:   '#E3E8EF',
  ardesia: '#5B6878',
} as const;

export type NomeColore = keyof typeof palette;

/** ◆ Schede dei colori del marchio, con i valori del file ufficiale. */
export const schede: { nome: NomeColore; etichetta: string; quota: number; ruolo: string; rgb: [number, number, number]; cmyk: [number, number, number, number]; pantone: string }[] = [
  { nome: 'notte',  etichetta: 'Blu notte',    quota: 62, ruolo: 'Principale. Nome, testi, fondi del marchio.', rgb: [12, 35, 64], cmyk: [100, 66, 0, 76], pantone: '289 C' },
  { nome: 'blu',    etichetta: 'Blu OrisLine', quota: 28, ruolo: "Secondario. L'anello del simbolo, interfacce, link, inviti all'azione su fondi chiari.", rgb: [48, 127, 226], cmyk: [75, 45, 0, 0], pantone: '2727 C' },
  { nome: 'giallo', etichetta: 'Giallo',       quota: 10, ruolo: "Accento. La linea del simbolo, dettagli, inviti all'azione su fondi scuri.", rgb: [241, 190, 72], cmyk: [0, 21, 77, 0], pantone: '142 C' },
];

/** ◈ p.18 — scale di tonalità (OKLab). La base è 900 per il blu notte, 500 per gli altri. */
export const scale = {
  notte:  ['#F1F3F5', '#E4E7EB', '#C9CFD6', '#A4AEBA', '#7C8A9B', '#5B6B81', '#40526B', '#2A3E59', '#1B304C', '#0C2340'],
  blu:    ['#F1F6FE', '#E2EEFD', '#C2DAF9', '#9AC0F4', '#68A0EC', '#307FE2', '#286BBF', '#21589D', '#1A467D', '#143660'],
  giallo: ['#FEF9EF', '#FDF3DE', '#FAE7C1', '#F7D99B', '#F4CA71', '#F1BE48', '#D1A23A', '#AE842B', '#8C681C', '#6F4F0E'],
} as const;
export const gradini = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

/** Contrasti WCAG 2.1 misurati sulla palette. Testo corrente ≥ 4,5:1, titoli grandi ≥ 3:1. */
export const contrasti: { testo: NomeColore; fondo: NomeColore; rapporto: number }[] = [
  { testo: 'notte',   fondo: 'bianco', rapporto: 15.79 },
  { testo: 'bianco',  fondo: 'notte',  rapporto: 15.79 },
  { testo: 'notte',   fondo: 'nebbia', rapporto: 14.58 },
  { testo: 'giallo',  fondo: 'notte',  rapporto: 9.17 },
  { testo: 'notte',   fondo: 'giallo', rapporto: 9.17 },
  { testo: 'ardesia', fondo: 'bianco', rapporto: 5.68 },
  { testo: 'ardesia', fondo: 'nebbia', rapporto: 5.25 },
  { testo: 'blu',     fondo: 'bianco', rapporto: 3.99 },
  { testo: 'bianco',  fondo: 'blu',    rapporto: 3.99 },
  { testo: 'blu',     fondo: 'notte',  rapporto: 3.95 },
  { testo: 'giallo',  fondo: 'bianco', rapporto: 1.72 },
];

export const font = { famiglia: "'Prompt', 'Helvetica Neue', Arial, sans-serif" } as const;

/** ◆ Griglia del marchio: tutto in moduli m = 1/6 dell'altezza del simbolo. */
export const marchio = {
  modulo: 1 / 6,
  rispettoModuli: 1,
  distanzaSimboloLogotipoModuli: 2,
  logotipoSuSimbolo: 3.43,
  minimoStampaMm: 30,
  minimoSchermoPx: 120,
  simboloMinimoPx: 24,
} as const;

/** ◈ Versioni del logo, nell'ordine in cui si preferiscono. */
export const versioni = [
  { id: 'colori',          nome: 'A colori',            fondo: 'chiaro', nota: 'Versione principale.' },
  { id: 'negativo-colori', nome: 'Negativo a colori',   fondo: 'scuro',  nota: 'Blu notte e fondi scuri: anello blu, linea gialla, nome bianco.' },
  { id: 'negativo',        nome: 'Negativo',            fondo: 'scuro',  nota: 'Anello e nome bianchi, linea gialla. Su Blu OrisLine e su fondi dove il blu non si legge.' },
  { id: 'blu-notte',       nome: 'Monocromo blu notte', fondo: 'chiaro', nota: 'Una sola tinta: timbri, giallo come fondo.' },
  { id: 'nero',            nome: 'Monocromo nero',      fondo: 'chiaro', nota: 'Stampa in bianco e nero, fax, documenti fiscali.' },
  { id: 'bianco',          nome: 'Monocromo bianco',    fondo: 'scuro',  nota: 'Foto, incisioni, ricami a un colore.' },
] as const;
export type Versione = typeof versioni[number]['id'];

/** ◈ p.3–5 — chi è OrisLine (dalla survey). */
export const identita = {
  scopo: 'Liberare il professionista, perché possa dedicarsi alla cura dei pazienti.',
  attributi: ['Semplicità', 'Competenza', 'Innovazione', 'Affidabilità', 'Supporto al cliente', 'Liberare il professionista'],
  preservare: "Il nome e la sua riconoscibilità, la memoria storica, il giallo come colore d'accento.",
  cambiare: 'Un aspetto più moderno; da «gestionale» a partner; persone vere al posto delle illustrazioni.',
  evitare: 'Uno stile hi-tech freddo, troppa complessità, la pretesa di accontentare tutti.',
} as const;

/** Messaging framework v1 (00. Materiali/OrisLine_ Messaging framework .pdf). Documento interno: punti [DA VALIDARE]. */
export const messaggi = {
  promessa: 'Il gestionale che fa funzionare lo studio, così tu puoi dedicarti ai pazienti e alla crescita.',
  pilastri: [
    { n: '01', nome: 'Controllo', titolo: 'Sai come va lo studio e dove intervenire', testo: 'Produzione, incassi, preventivi accettati, compensi: decidi con i numeri, non a sensazione.' },
    { n: '02', nome: 'Un unico flusso', titolo: 'Dal primo contatto al laboratorio', testo: 'Agenda, cartella, fatture, adempimenti e laboratorio nello stesso processo, senza passaggi persi.' },
    { n: '03', nome: 'Senza rischi', titolo: 'Cambiare con un partner solido e vicino', testo: 'Migrazione pianificata insieme, team formato, persone in Italia dal 1995.' },
  ],
  personalita: "Esperto, concreto, vicino. Parliamo come un collega che conosce lo studio dall'interno, non come un'azienda di software.",
  principi: [
    ['Concreto', '«Promemoria via WhatsApp il giorno prima della visita.»', '«Comunicazione smart e innovativa con i pazienti.»'],
    ['Dalla parte dello studio', 'Partire dalla giornata reale: telefonate, 730, poltrone, collaboratori.', 'Partire dalle funzioni o dai nomi dei moduli.'],
    ['Onesto', 'Dire su quale variante e in quale piano è disponibile una funzione.', 'Promettere «tutto», «sempre», «in un clic».'],
    ['Rassicurante senza enfasi', '«Pianifichiamo insieme il passaggio.»', '«Migrazione senza alcun rischio garantita al 100%.»'],
    ['Semplice', 'Frasi brevi, parole dei clienti: fattura, invio spese 730, richiami, prime visite.', 'Gergo tecnico: IaaS, SQL, client-server, workflow.'],
  ] as [string, string, string][],
  paroleSi: ['studio', 'team', 'poltrona', 'pazienti', 'controllo', 'numeri dello studio', 'passaggio', 'accompagnare', 'in regola', 'integrato', 'guidato'],
  paroleNo: ['semplifica', 'ottimizza', 'potenzia', 'smart', 'in pochi clic', 'rivoluzionario', 'innovativo', 'all-in-one', 'tutto ciò che serve', 'AI come titolo'],
  cta: { primaria: 'Prenota una demo', consulenziale: 'Parliamo del tuo studio' },
} as const;

/** Brand architecture: modello a sub-brand (proposta). */
export const architettura = {
  famiglie: [
    { nome: 'OrisDent', per: 'Per lo studio dentistico', varianti: ['Q · installato', 'Air · in cloud'] },
    { nome: 'OrisLab', per: 'Per il laboratorio odontotecnico', varianti: ['Q · installato', 'Air · in cloud'] },
  ],
  servizi: ['OrisPaperLess', 'Online Booking', 'OrisCommunication', 'dentIA', 'MyEduco', 'OrisCeph Q', 'My.Doc', 'MyLab', 'OrisSafe'],
} as const;
