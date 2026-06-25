import { useState, type ReactNode } from 'react'
import {
  Bell, ChevronDown, FileCog, LayoutDashboard, Search, Settings, Share2,
  ShieldAlert, ShieldCheck, SlidersHorizontal, Users, BadgeCheck,
} from 'lucide-react'
import { cn } from '../../lib/cn'
import { Badge } from '../ui/Badge'
import { NotificationCenter, type NotifItem } from '../ui/NotificationCenter'

const ADMIN_NOTIFS: NotifItem[] = [
  { id: '1', title: <>3 KYC submissions awaiting review (oldest: Adaeze Okonkwo)</>, time: '12m ago', unread: true },
  { id: '2', title: <>Listing <span className="font-medium">Ikoyi Duplex</span> flagged — duplicate match</>, time: '40m ago', unread: true },
  { id: '3', title: <>Gaming cluster <span className="font-medium">#G-117</span> detected by the fraud graph</>, time: '2h ago' },
]

const NAV = [
  { key: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { key: 'users', icon: Users, label: 'User management' },
  { key: 'kyc', icon: BadgeCheck, label: 'KYC review' },
  { key: 'moderation', icon: ShieldAlert, label: 'Listing moderation' },
  { key: 'templates', icon: FileCog, label: 'KYC templates' },
  { key: 'trust', icon: ShieldCheck, label: 'Trust Score DNA' },
  { key: 'graph', icon: Share2, label: 'Fraud graph' },
  { key: 'ranking', icon: SlidersHorizontal, label: 'Ranking weights' },
  { key: 'notifications', icon: Bell, label: 'Notifications' },
]

/** Admin console shell: left icon rail + top bar + page header. Presentational. */
export function AdminLayout({
  active = 'dashboard',
  title,
  subtitle,
  actions,
  children,
}: {
  active?: string
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="flex">
        {/* icon rail — scrolls if it ever exceeds the viewport; Settings pinned to bottom */}
        <aside className="sticky top-0 flex h-screen w-16 flex-col items-center overflow-y-auto border-r border-border bg-background py-3">
          <img src="/logo.png" alt="PropConnect" className="mb-4 h-8 w-8 shrink-0 object-contain" />
          <nav className="flex flex-col items-center gap-1">
            {NAV.map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                title={label}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-md',
                  active === key ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </nav>
          <button title="Settings" className="mt-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Settings className="h-5 w-5" />
          </button>
        </aside>

        {/* main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background px-5">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search users, listings, references…"
                className="w-full rounded-md border border-input bg-background py-2 pl-9 pr-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative text-muted-foreground hover:text-foreground"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-destructive" />
                </button>
                {notifOpen && <NotificationCenter items={ADMIN_NOTIFS} onClose={() => setNotifOpen(false)} />}
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-muted to-secondary" />
                <div className="hidden leading-tight md:block">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-medium">Folake Adeyemi</span>
                    <Badge variant="neutral">Super-Admin</Badge>
                  </div>
                  <div className="text-[11px] text-muted-foreground">folake.adeyemi@propconnect.ng</div>
                </div>
                <ChevronDown className="hidden h-4 w-4 text-muted-foreground md:block" />
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-screen-2xl flex-1 px-6 py-6">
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
    </div>
  )
}
