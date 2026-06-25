import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'
import { Badge, type BadgeVariant } from './Badge'

/** Selectable role option card. Presentational. */
export function RoleCard({
  icon,
  title,
  blurb,
  cta,
  selected = false,
  footnote,
  chip,
}: {
  icon: ReactNode
  title: string
  blurb: string
  cta: string
  selected?: boolean
  footnote?: string
  chip?: { label: string; variant?: BadgeVariant }
}) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-lg border bg-card p-5',
        selected ? 'border-primary ring-1 ring-primary' : 'border-border',
      )}
    >
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        {chip && <Badge variant={chip.variant ?? 'neutral'}>{chip.label}</Badge>}
      </div>
      <p className="mt-1 flex-1 text-[13px] text-muted-foreground">{blurb}</p>
      <Button variant={selected ? 'primary' : 'outline'} className="mt-3 w-full">
        {cta}
      </Button>
      {footnote && <p className="mt-2 text-[11.5px] text-muted-foreground">{footnote}</p>}
    </div>
  )
}
