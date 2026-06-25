import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Tone = 'primary' | 'success' | 'warning' | 'destructive'

const fills: Record<Tone, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
}

/** Thin progress/meter bar (KYC score, listing quality, trust). Presentational. */
export function ProgressBar({
  value,
  tone = 'primary',
  label,
  showValue = false,
}: {
  value: number
  tone?: Tone
  label?: ReactNode
  showValue?: boolean
}) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div>
      {(label || showValue) && (
        <div className="mb-1 flex items-center justify-between text-[12px] text-muted-foreground">
          <span>{label}</span>
          {showValue && <span className="font-medium text-foreground">{pct}%</span>}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn('h-full rounded-full', fills[tone])} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
