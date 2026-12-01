import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { PHASES, getNextPhase } from '@/features/chords/phases'

interface PhaseResult {
  bestScore: number
  attempts: number
  completed: boolean
}

interface ProgressState {
  /** Fases liberadas para jogar (a primeira sempre está liberada). */
  unlocked: string[]
  results: Record<string, PhaseResult>
  recordAttempt: (phaseId: string, score: number, passed: boolean) => void
  reset: () => void
}

const initial = () => ({ unlocked: [PHASES[0]!.id], results: {} })

/** Progresso do jogador, salvo no navegador (localStorage). */
export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...initial(),
      recordAttempt: (phaseId, score, passed) =>
        set((s) => {
          const prev = s.results[phaseId]
          const next = getNextPhase(phaseId)
          return {
            results: {
              ...s.results,
              [phaseId]: {
                bestScore: Math.max(prev?.bestScore ?? 0, score),
                attempts: (prev?.attempts ?? 0) + 1,
                completed: (prev?.completed ?? false) || passed,
              },
            },
            unlocked:
              passed && next && !s.unlocked.includes(next.id)
                ? [...s.unlocked, next.id]
                : s.unlocked,
          }
        }),
      reset: () => set(initial()),
    }),
    {
      name: 'leitura-de-cifras:progress',
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
