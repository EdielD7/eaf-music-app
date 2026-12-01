import { ACCIDENTAL_CHORDS, NATURAL_MAJOR_CHORDS, NATURAL_MINOR_CHORDS, type Chord } from './chords'

/** Regras do quiz, iguais para todas as fases. */
export const QUIZ_RULES = {
  questionsPerRound: 8,
  optionsPerQuestion: 4,
  /** Acertos mínimos para passar de fase (errar 3 ou mais = tentar novamente). */
  minCorrectToPass: 6,
} as const

export interface Phase {
  id: string
  order: number
  title: string
  subtitle: string
  /** Acordes que serão perguntados nesta fase. */
  chords: Chord[]
}

export const PHASES: Phase[] = [
  {
    id: 'maiores-naturais',
    order: 1,
    title: 'Acordes Maiores',
    subtitle: 'O que é um acorde + os 7 acordes maiores naturais',
    chords: NATURAL_MAJOR_CHORDS,
  },
  {
    id: 'menores-naturais',
    order: 2,
    title: 'Acordes Menores',
    subtitle: 'O "m" minúsculo que muda tudo',
    chords: NATURAL_MINOR_CHORDS,
  },
  {
    id: 'sustenidos-bemois',
    order: 3,
    title: 'Sustenidos e Bemóis',
    subtitle: 'Os sinais # e b nas teclas pretas',
    chords: ACCIDENTAL_CHORDS,
  },
]

/** Próximas fases anunciadas no quadro "Em breve". */
export const UPCOMING_TOPICS = ['Sétimas', 'Nonas', 'Sus', 'Add', 'Inversões'] as const

export function getPhase(id: string): Phase | undefined {
  return PHASES.find((p) => p.id === id)
}

export function getNextPhase(id: string): Phase | undefined {
  const current = getPhase(id)
  return current ? PHASES.find((p) => p.order === current.order + 1) : undefined
}
