import { describe, expect, it } from 'vitest'
import { ACCIDENTAL_CHORDS, NATURAL_MAJOR_CHORDS, makeChord } from './chords'
import { PHASES, QUIZ_RULES } from './phases'
import { generateQuiz, summarize, type QuizAnswer } from './quiz'

/** RNG determinístico (mulberry32) para testes reprodutíveis. */
function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('chords', () => {
  it('nomeia acordes em português', () => {
    expect(makeChord('C').name).toBe('Dó maior')
    expect(makeChord('A', '', 'minor')).toMatchObject({ symbol: 'Am', name: 'Lá menor' })
    expect(makeChord('F', '#', 'minor')).toMatchObject({
      symbol: 'F#m',
      name: 'Fá sustenido menor',
    })
    expect(makeChord('B', 'b').name).toBe('Si bemol maior')
  })

  it('tem 7 maiores naturais e 20 com acidentes', () => {
    expect(NATURAL_MAJOR_CHORDS.map((c) => c.symbol)).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B'])
    expect(ACCIDENTAL_CHORDS).toHaveLength(20)
  })
})

describe('generateQuiz', () => {
  for (const phase of PHASES) {
    it(`gera uma rodada válida para a fase "${phase.id}"`, () => {
      for (let seed = 1; seed <= 50; seed++) {
        const quiz = generateQuiz({ pool: phase.chords, rng: seeded(seed) })
        expect(quiz).toHaveLength(QUIZ_RULES.questionsPerRound)
        quiz.forEach((q, i) => {
          expect(q.options).toHaveLength(QUIZ_RULES.optionsPerQuestion)
          expect(new Set(q.options.map((o) => o.id)).size).toBe(q.options.length)
          expect(q.options.some((o) => o.id === q.answer.id)).toBe(true)
          if (i > 0) expect(q.answer.id).not.toBe(quiz[i - 1]?.answer.id)
        })
      }
    })
  }

  it('usa o distractorPool quando o pool é pequeno', () => {
    const quiz = generateQuiz({
      pool: NATURAL_MAJOR_CHORDS.slice(0, 2),
      distractorPool: NATURAL_MAJOR_CHORDS,
      rng: seeded(7),
    })
    expect(quiz.every((q) => q.options.length === 4)).toBe(true)
  })

  it('recusa quando não há alternativas suficientes', () => {
    expect(() => generateQuiz({ pool: NATURAL_MAJOR_CHORDS.slice(0, 3) })).toThrow()
  })
})

describe('summarize', () => {
  const answer = (correct: boolean): QuizAnswer => {
    const c = makeChord('C')
    return { question: { answer: c, options: [c] }, chosen: c, correct }
  }

  it('passa com 6 acertos de 8', () => {
    const s = summarize([...Array(6).fill(answer(true)), ...Array(2).fill(answer(false))])
    expect(s).toMatchObject({ total: 8, correct: 6, wrong: 2, passed: true })
  })

  it('reprova com 3 erros', () => {
    const s = summarize([...Array(5).fill(answer(true)), ...Array(3).fill(answer(false))])
    expect(s.passed).toBe(false)
    expect(s.mistakes).toHaveLength(3)
  })
})
