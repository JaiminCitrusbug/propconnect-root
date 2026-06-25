import { useState, type ReactNode } from 'react'
import { Bell } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Badge, type BadgeVariant } from '../ui/Badge'
import { NotificationCenter, type NotifItem } from '../ui/NotificationCenter'

export interface NavItem {
  key: string
  label: string
}

const DASH_NOTIFS: NotifItem[] = [
  { id: '1', title: <>KYC outcome: <span className="font-medium">Action needed</span> — re-upload proof of address</>, time: '1h ago', unread: true },
  { id: '2', title: <>New lead on <span className="font-medium">Lekki 3-Bed</span> · Buyer #4821</>, time: '3h ago', unread: true },
  { id: '3', title: <>Listing "Yaba 2-Bed" is stale — renew to keep it visible</>, time: 'Yesterday' },
]

/** Persona dashboard shell (Seller / Agent / Agency): topbar + labeled left sidebar. Presentational. */
export function DashboardLayout({
  persona,
  nav,
  active,
  user,
  title,
  subtitle,
  actions,
  banner,
  children,
}: {
  persona: string
  nav: NavItem[]
  active: string
  user: { name: string; role?: string; badge?: { label: string; variant?: BadgeVariant } }
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
  banner?: ReactNode
  children: ReactNode
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background px-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="PropConnect Global" className="h-8 w-auto" />
          <span className="hidden text-[13px] text-muted-foreground sm:inline">{persona}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative text-muted-foreground hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-destructive" />
            </button>
            {notifOpen && <NotificationCenter items={DASH_NOTIFS} onClose={() => setNotifOpen(false)} />}
          </div>
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-muted to-secondary" />
          <div className="hidden leading-tight sm:block">
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-medium">{user.name}</span>
              {user.badge && <Badge variant={user.badge.variant ?? 'neutral'}>{user.badge.label}</Badge>}
            </div>
            {user.role && <div className="text-[11px] text-muted-foreground">{user.role}</div>}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1600px]">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto border-r border-border bg-background p-3 lg:block">
          <nav className="flex flex-col gap-0.5">
            {nav.map((item) => (
              <button
                key={item.key}
                className={cn(
                  'rounded-md px-3 py-2 text-left text-[13.5px]',
                  item.key === active ? 'bg-primary/10 font-medium text-primary' : 'text-foreground hover:bg-muted',
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 p-6">
          {banner}
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[20px] font-bold">{title}</h1>
              {subtitle && <p className="mt-0.5 text-[13px] text-muted-foreground">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}
