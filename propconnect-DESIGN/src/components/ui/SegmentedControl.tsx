import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface Segment {
  key: string
  label: string
  icon?: ReactNode
}

/** Pill segmented control (e.g. List / Grid / Map view toggle). Presentational. */
export function SegmentedControl({
  options,
  active,
  onSelect,
}: {
  options: Segment[]
  active: string
  onSelect?: (key: string) => void
}) {
  return (
    <div className="inline-flex rounded-md border border-border bg-muted/50 p-0.5">
      {options.map((opt) => (
        <button
          key={opt.key}
          onClick={() => onSelect?.(opt.key)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[13px]',
            opt.key === active ? 'bg-background font-medium text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  )
}
