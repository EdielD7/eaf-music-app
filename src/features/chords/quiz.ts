import type { Chord } from './chords'
import { QUIZ_RULES } from './phases'

/** Gerador de números aleatórios em [0, 1). Injetável para testes. */
export type Rng = () => number

export interface QuizQuestion {
  answer: Chord
  /** Alternativas embaralhadas; sempre incluem a resposta correta. */
  options: Chord[]
}

export interface QuizAnswer {
  question: QuizQuestion
  chosen: Chord
  correct: boolean
}

export interface QuizSummary {
  total: number
  correct: number
  wrong: number
  passed: boolean
  mistakes: QuizAnswer[]
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j] as T, arr[i] as T]
  }
  return arr
}

interface GenerateOptions {
  /** Acordes que podem ser perguntados. */
  pool: readonly Chord[]
  /** Acordes extras usados só como alternativas erradas (ex.: de fases anteriores). */
  distractorPool?: readonly Chord[]
  questions?: number
  optionsPerQuestion?: number
  rng?: Rng
}

/**
 * Gera uma rodada de perguntas "Que acorde é esse?".
 * - Distribui as respostas de forma equilibrada pelo pool (evita repetir demais).
 * - Nunca repete o mesmo acorde em duas perguntas seguidas.
 */
export function generateQuiz({
  pool,
  distractorPool = [],
  questions = QUIZ_RULES.questionsPerRound,
  optionsPerQuestion = QUIZ_RULES.optionsPerQuestion,
  rng = Math.random,
}: GenerateOptions): QuizQuestion[] {
  if (pool.length === 0) throw new Error('O pool de acordes está vazio')

  const allOptions = uniqueById([...pool, ...distractorPool])
  if (allOptions.length < optionsPerQuestion) {
    throw new Error(`São necessários ao menos ${optionsPerQuestion} acordes diferentes`)
  }

  const answers: Chord[] = []
  let bag: Chord[] = []
  while (answers.length < questions) {
    if (bag.length === 0) bag = shuffle(pool, rng)
    const prev = answers[answers.length - 1]
    let idx = bag.findIndex((c) => c.id !== prev?.id)
    if (idx === -1) idx = 0 // pool de 1 acorde: repetição inevitável
    answers.push(bag.splice(idx, 1)[0] as Chord)
  }

  return answers.map((answer) => {
    const distractors = shuffle(
      allOptions.filter((c) => c.id !== answer.id),
      rng,
    ).slice(0, optionsPerQuestion - 1)
    return { answer, options: shuffle([answer, ...distractors], rng) }
  })
}

export function summarize(
  answers: readonly QuizAnswer[],
  minCorrectToPass: number = QUIZ_RULES.minCorrectToPass,
): QuizSummary {
  const correct = answers.filter((a) => a.correct).length
  return {
    total: answers.length,
    correct,
    wrong: answers.length - correct,
    passed: correct >= minCorrectToPass,
    mistakes: answers.filter((a) => !a.correct),
  }
}

function uniqueById(chords: readonly Chord[]): Chord[] {
  return [...new Map(chords.map((c) => [c.id, c])).values()]
}
