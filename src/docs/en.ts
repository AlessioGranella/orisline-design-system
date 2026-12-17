/**
 * Versione inglese dei testi che in src/tokens.ts sono in italiano.
 * Stessa forma degli originali: se cambia tokens.ts, va aggiornato anche qui.
 */
import type { identita, messaggi, architettura, versioni, schede } from '../tokens';

export const ruoliEN: Record<typeof schede[number]['nome'], { etichetta: string; ruolo: string }> = {
  notte:   { etichetta: 'Night blue',   ruolo: 'Primary. Name, text, brand backgrounds.' },
  blu:     { etichetta: 'OrisLine Blue', ruolo: 'Secondary. The ring of the symbol, interfaces, links, calls to action on light backgrounds.' },
  giallo:  { etichetta: 'Yellow',       ruolo: 'Accent. The line of the symbol, details, calls to action on dark backgrounds.' },
  bianco:  { etichetta: 'White',        ruolo: '' },
  nebbia:  { etichetta: 'Mist',         ruolo: '' },
  linea:   { etichetta: 'Line',         ruolo: '' },
  ardesia: { etichetta: 'Slate',        ruolo: '' },
};

export const versioniEN: Record<typeof versioni[number]['id'], string> = {
  'colori': 'Full colour',
  'negativo-colori': 'Full colour reversed',
  'negativo': 'Reversed',
  'blu-notte': 'Night blue mono',
  'nero': 'Black mono',
  'bianco': 'White mono',
};

export const identitaEN: { [K in keyof typeof identita]: typeof identita[K] extends readonly string[] ? string[] : string } = {
  scopo: 'Free professionals so they can focus on caring for patients.',
  attributi: ['Simplicity', 'Expertise', 'Innovation', 'Reliability', 'Customer support', 'Freeing the professional'],
  preservare: 'The name and its recognisability, the brand’s history, yellow as the accent colour.',
  cambiare: 'A more modern look; from “management software” to partner; real people instead of illustrations.',
  evitare: 'A cold hi-tech style, too much complexity, trying to please everyone.',
};

export const messaggiEN = {
  promessa: 'The management software that keeps the practice running, so you can focus on your patients and on growth.',
  pilastri: [
    { n: '01', nome: 'Control', titolo: 'Know how the practice is doing and where to act', testo: 'Production, collections, accepted estimates, fees: decide with numbers, not gut feeling.' },
    { n: '02', nome: 'One single flow', titolo: 'From first contact to the lab', testo: 'Schedule, records, invoices, compliance and lab in the same process, with nothing lost along the way.' },
    { n: '03', nome: 'No risk', titolo: 'Switch with a solid partner close at hand', testo: 'Migration planned together, a trained team, people in Italy since 1995.' },
  ],
  personalita: 'Expert, practical, close. We speak like a colleague who knows the practice from the inside, not like a software company.',
  principi: [
    ['Practical', '“WhatsApp reminder the day before the appointment.”', '“Smart, innovative communication with patients.”'],
    ['On the practice’s side', 'Start from the real working day: phone calls, tax filings, chairs, staff.', 'Start from features or module names.'],
    ['Honest', 'Say which version and which plan a feature is available in.', 'Promise “everything”, “always”, “in one click”.'],
    ['Reassuring without hype', '“We plan the switch together.”', '“100% guaranteed risk-free migration.”'],
    ['Simple', 'Short sentences, the customers’ own words: invoice, tax expense filing, recalls, first visits.', 'Technical jargon: IaaS, SQL, client-server, workflow.'],
  ] as [string, string, string][],
  paroleSi: ['practice', 'team', 'chair', 'patients', 'control', 'practice numbers', 'switch', 'support', 'compliant', 'integrated', 'guided'],
  paroleNo: ['simplifies', 'optimises', 'empowers', 'smart', 'in a few clicks', 'revolutionary', 'innovative', 'all-in-one', 'everything you need', 'AI as a headline'],
  cta: { primaria: 'Book a demo', consulenziale: 'Let’s talk about your practice' },
};

export const architetturaEN = {
  famiglie: [
    { nome: 'OrisDent', per: 'For the dental practice', varianti: ['Q · on-premise', 'Air · cloud'] },
    { nome: 'OrisLab', per: 'For the dental lab', varianti: ['Q · on-premise', 'Air · cloud'] },
  ],
  servizi: [] as string[], // i nomi dei servizi sono marchi: si usano quelli di tokens.ts
};

// Controllo di forma a tempo di compilazione: messaggiEN deve avere le chiavi di messaggi.
const _forma: Record<keyof typeof messaggi, unknown> = messaggiEN;
const _forma2: Record<keyof typeof architettura, unknown> = architetturaEN;
void _forma; void _forma2;
