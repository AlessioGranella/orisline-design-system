"""Rigenera src/marchio.ts dai tracciati del marchio approvato (proposta «specchietto», logotipo L1).
La geometria coincide con il file ufficiale 01_Orisline/LOGO/Orisline logo Logo.pdf (verificato il 01/12/2026).
Uso: python3 scripts/marchio.py   (dalla cartella design-system)"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = json.load(open(os.path.join(R, '..', 'Presentazione Proposte', 'assets', 'loghi', 'paths.json')))
T = {'anello': P['ring'], 'linea': P['pill'], 'logotipo': P['L1']}
src = open(os.path.join(R, 'src', 'marchio.ts')).read()
head, tail = src.split('export const TRACCIATI = ', 1)
tail = tail.split(' as const;', 1)[1]
open(os.path.join(R, 'src', 'marchio.ts'), 'w').write(head + 'export const TRACCIATI = ' + json.dumps(T, indent=1) + ' as const;' + tail)
print('marchio.ts aggiornato')
