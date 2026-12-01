import { motion } from 'motion/react'
import { NeonPanel } from '@/components/ui/NeonPanel'
import { PixelButton } from '@/components/ui/PixelButton'
import { PixelProgressBar } from '@/components/ui/PixelProgressBar'
import { PHASES } from '@/features/chords/phases'
import { useProgress } from '@/features/progress/progressStore'

/**
 * Tela inicial provisória: mostra a identidade visual e as fases planejadas.
 * O menu de jogo definitivo será construído no próximo capítulo.
 */
export function HomePage() {
  const unlocked = useProgress((s) => s.unlocked)

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-5"
      >
        <p className="text-glow-cyan font-pixel text-[10px] tracking-[0.3em] sm:text-xs">
          CURSO BÁSICO · TECLADO & VIOLÃO
        </p>
        <h1 className="text-glow-pink animate-flicker font-pixel text-3xl leading-tight sm:text-5xl">
          LEITURA
          <br />
          DE CIFRAS
        </h1>
      </motion.header>

      <NeonPanel className="w-full max-w-md space-y-4 text-left">
        <p className="text-glow-yellow font-pixel text-xs">SELECIONE A FASE</p>
        <ul className="space-y-3">
          {PHASES.map((phase) => {
            const isUnlocked = unlocked.includes(phase.id)
            return (
              <li
                key={phase.id}
                className={isUnlocked ? 'text-white' : 'text-white/35'}
                aria-disabled={!isUnlocked}
              >
                <span className="mr-3 font-pixel text-xs text-neon-cyan">
                  {isUnlocked ? '▶' : '🔒'} {phase.order}
                </span>
                <span className="text-2xl">{phase.title}</span>
                <p className="pl-10 text-lg text-white/60">{phase.subtitle}</p>
              </li>
            )
          })}
        </ul>
        <PixelProgressBar value={0} max={8} label="Exemplo da barra de acertos" />
      </NeonPanel>

      <PixelButton disabled>
        Press start <span className="animate-blink">_</span>
      </PixelButton>
      <p className="font-pixel text-[10px] text-white/40">EM CONSTRUÇÃO · CAPÍTULO 0</p>
    </div>
  )
}
