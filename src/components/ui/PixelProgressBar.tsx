import clsx from 'clsx'

interface PixelProgressBarProps {
  value: number
  max: number
  label?: string
  className?: string
}

/** Barra segmentada (um bloco por questão), estilo barra de energia de jogo. */
export function PixelProgressBar({ value, max, label, className }: PixelProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-label={label}
      className={clsx('flex gap-1 border-4 border-night-600 bg-night-950 p-1', className)}
    >
      {Array.from({ length: max }, (_, i) => (
        <div
          key={i}
          className={clsx(
            'h-4 flex-1 transition-all duration-300 sm:h-5',
            i < value ? 'bg-neon-green shadow-neon-green' : 'bg-night-800',
          )}
        />
      ))}
    </div>
  )
}
