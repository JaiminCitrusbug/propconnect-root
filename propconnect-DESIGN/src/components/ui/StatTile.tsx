import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Compact stat / fact tile (value + label, optional icon). Reused on dashboards. */
export function StatTile({
  icon,
  value,
  label,
  className,
}: {
  icon?: ReactNode
  value: ReactNode
  label: string
  className?: string
}) {
  return (
    <div className={cn('rounded-md bg-muted p-3 text-center', className)}>
      {icon && <div className="mb-0.5 flex justify-center text-muted-foreground">{icon}</div>}
      <div className="text-[18px] font-bold">{value}</div>
      <div className="text-[12px] text-muted-foreground">{label}</div>
    </div>
  )
}
