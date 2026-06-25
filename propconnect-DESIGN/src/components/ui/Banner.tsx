import type { ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { cn } from '../../lib/cn'

export type BannerTone = 'info' | 'muted' | 'success' | 'warning' | 'danger'

const tones: Record<BannerTone, string> = {
  info: 'border-primary/30 bg-primary/5 text-foreground',
  muted: 'border-border bg-muted text-foreground',
  success: 'border-success/30 bg-success-bg text-foreground',
  warning: 'border-warning/30 bg-warning-bg text-foreground',
  danger: 'border-destructive/30 bg-destructive/5 text-destructive',
}

/** Inline status/notice banner. Defaults to an alert icon; pass `icon` to override. */
export function Banner({
  tone = 'muted',
  icon,
  children,
  className,
}: {
  tone?: BannerTone
  icon?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex items-start gap-2 rounded-lg border px-4 py-3 text-[13px]', tones[tone], className)}>
      <span className="mt-0.5 shrink-0">{icon ?? <AlertTriangle className="h-4 w-4" />}</span>
      <p>{children}</p>
    </div>
  )
}
