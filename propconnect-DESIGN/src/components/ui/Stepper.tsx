import { Check } from 'lucide-react'
import { cn } from '../../lib/cn'

/** Horizontal step indicator. `current` is the active step index (0-based). Presentational. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        return (
          <div
            key={step}
            className={cn(
              'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[12.5px]',
              active ? 'border-primary bg-primary/5 font-medium text-primary' : done ? 'border-border bg-muted text-foreground' : 'border-border text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'flex h-5 w-5 items-center justify-center rounded-full text-[11px]',
                active ? 'bg-primary text-primary-foreground' : done ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground ring-1 ring-border',
              )}
            >
              {done ? <Check className="h-3 w-3" /> : i + 1}
            </span>
            {step}
          </div>
        )
      })}
    </div>
  )
}
