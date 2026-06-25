import type { ReactNode } from 'react'

/** Label/value row with a leading icon. Reused in trust panels, KYC/profile cards. */
export function TrustRow({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="flex items-center gap-2 text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd>{value}</dd>
    </div>
  )
}
