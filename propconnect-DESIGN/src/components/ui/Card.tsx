import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Presentational surface card on the brand canvas. */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn('rounded-lg border border-border bg-card', className)}>{children}</section>
  )
}
