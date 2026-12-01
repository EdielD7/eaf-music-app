/**
 * Modelo de dados dos acordes.
 *
 * Na cifra, cada nota é representada por uma letra (C = Dó, D = Ré, ...).
 * O "símbolo" é o que o aluno lê na cifra; o "nome" é como se fala.
 */

export const NATURAL_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
export type NaturalNote = (typeof NATURAL_NOTES)[number]

export type Accidental = '' | '#' | 'b'

/** Qualidade do acorde. Novas qualidades (7, 9, sus, add...) entram aqui nos próximos capítulos. */
export type ChordQuality = 'major' | 'minor'

export interface Chord {
  /** Identificador estável, igual ao símbolo (ex.: "C#m"). */
  id: string
  /** Como aparece na cifra (ex.: "C#m"). */
  symbol: string
  /** Nome falado em português (ex.: "Dó sustenido menor"). */
  name: string
  root: NaturalNote
  accidental: Accidental
  quality: ChordQuality
}

export const NOTE_NAMES_PT: Record<NaturalNote, string> = {
  C: 'Dó',
  D: 'Ré',
  E: 'Mi',
  F: 'Fá',
  G: 'Sol',
  A: 'Lá',
  B: 'Si',
}

const ACCIDENTAL_NAMES_PT: Record<Accidental, string> = {
  '': '',
  '#': ' sustenido',
  b: ' bemol',
}

const QUALITY_SUFFIX: Record<ChordQuality, string> = { major: '', minor: 'm' }
const QUALITY_NAMES_PT: Record<ChordQuality, string> = { major: 'maior', minor: 'menor' }

export function makeChord(
  root: NaturalNote,
  accidental: Accidental = '',
  quality: ChordQuality = 'major',
): Chord {
  const symbol = `${root}${accidental}${QUALITY_SUFFIX[quality]}`
  return {
    id: symbol,
    symbol,
    name: `${NOTE_NAMES_PT[root]}${ACCIDENTAL_NAMES_PT[accidental]} ${QUALITY_NAMES_PT[quality]}`,
    root,
    accidental,
    quality,
  }
}

/** Fase 1 — os 7 acordes maiores naturais. */
export const NATURAL_MAJOR_CHORDS: Chord[] = NATURAL_NOTES.map((n) => makeChord(n))

/** Fase 2 — os 7 acordes menores naturais. */
export const NATURAL_MINOR_CHORDS: Chord[] = NATURAL_NOTES.map((n) => makeChord(n, '', 'minor'))

/**
 * Fase 3 — sustenidos e bemóis (as 5 teclas pretas, com seus dois nomes),
 * em versões maior e menor.
 */
const BLACK_KEYS: Array<[NaturalNote, Accidental]> = [
  ['C', '#'],
  ['D', 'b'],
  ['D', '#'],
  ['E', 'b'],
  ['F', '#'],
  ['G', 'b'],
  ['G', '#'],
  ['A', 'b'],
  ['A', '#'],
  ['B', 'b'],
]

export const ACCIDENTAL_CHORDS: Chord[] = BLACK_KEYS.flatMap(([root, acc]) => [
  makeChord(root, acc, 'major'),
  makeChord(root, acc, 'minor'),
])
