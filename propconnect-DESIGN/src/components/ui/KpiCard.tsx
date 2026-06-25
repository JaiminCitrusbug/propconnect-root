import type { ReactNode } from 'react'
import { Card } from './Card'

/** Dashboard metric card: big value + label + optional sub + icon. Left-aligned (vs centered StatTile). */
export function KpiCard({
  label,
  value,
  sub,
  icon,
}: {
  label: string
  value: ReactNode
  sub?: ReactNode
  icon?: ReactNode
}) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="text-[12px] text-muted-foreground">{label}</div>
        {icon && <span className="text-muted-foreground">{icon}</span>}
      </div>
      <div className="mt-1 text-[22px] font-bold tracking-tight">{value}</div>
      {sub && <div className="mt-0.5 text-[12px] text-muted-foreground">{sub}</div>}
    </Card>
  )
}
