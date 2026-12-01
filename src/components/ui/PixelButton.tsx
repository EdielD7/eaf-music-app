import clsx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'

type Variant = 'pink' | 'cyan' | 'yellow'

const variants: Record<Variant, string> = {
  pink: 'border-neon-pink text-neon-pink hover:bg-neon-pink/15 hover:shadow-neon-pink',
  cyan: 'border-neon-cyan text-neon-cyan hover:bg-neon-cyan/15 hover:shadow-neon-cyan',
  yellow: 'border-neon-yellow text-neon-yellow hover:bg-neon-yellow/15',
}

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function PixelButton({ variant = 'pink', className, ...props }: PixelButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        'cursor-pointer border-4 bg-night-800/70 px-6 py-4 font-pixel text-xs leading-relaxed tracking-wider uppercase transition sm:text-sm',
        'active:translate-y-1 disabled:cursor-not-allowed disabled:opacity-40',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
