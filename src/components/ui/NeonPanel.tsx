import clsx from 'clsx'
import type { HTMLAttributes } from 'react'

export function NeonPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        'pixel-frame border-4 border-night-600 bg-night-800/80 p-5 backdrop-blur-sm sm:p-8',
        className,
      )}
      {...props}
    />
  )
}
