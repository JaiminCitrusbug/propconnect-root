import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant =
  | 'gold'
  | 'standard'
  | 'platinum'
  | 'success'
  | 'warning'
  | 'neutral'
  | 'danger'

const styles: Record<BadgeVariant, string> = {
  gold: 'bg-gold-bg text-gold ring-gold/30',
  standard: 'bg-coral-bg text-coral ring-coral/30',
  platinum: 'bg-platinum-bg text-platinum ring-platinum/30',
  success: 'bg-success-bg text-success ring-success/30',
  warning: 'bg-warning-bg text-warning ring-warning/30',
  neutral: 'bg-muted text-muted-foreground ring-border',
  danger: 'bg-destructive/10 text-destructive ring-destructive/30',
}

/** Presentational status/verification pill. Standard=coral, Gold=amber, Platinum=cool. */
export function Badge({
  variant = 'neutral',
  className,
  children,
}: {
  variant?: BadgeVariant
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset',
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
