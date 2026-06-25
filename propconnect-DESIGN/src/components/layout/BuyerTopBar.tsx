import { useState } from 'react'
import { Bell } from 'lucide-react'
import { NotificationCenter, type NotifItem } from '../ui/NotificationCenter'

const BUYER_NOTIFS: NotifItem[] = [
  { id: '1', title: <>New match for <span className="font-medium">Lekki · 3-bed · ≤ ₦90M</span></>, time: '2h ago', unread: true },
  { id: '2', title: <>Viewing <span className="font-medium">confirmed</span> · Lekki 3-Bed · 24 Jun, 14:00</>, time: '5h ago', unread: true },
  { id: '3', title: <>Chinedu Eze replied in your thread</>, time: 'Yesterday' },
]

/** Buyer-facing top navigation shell. Presentational — links are wired in development. */
export function BuyerTopBar({ active = 'Search' }: { active?: string }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const items = ['Search', 'Shortlist', 'Messages', 'Viewings']
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <img src="/logo.png" alt="PropConnect Global" className="h-8 w-auto" />
          <nav className="hidden gap-5 text-[14px] text-muted-foreground md:flex">
            {items.map((i) => (
              <a key={i} className={'cursor-pointer ' + (i === active ? 'font-medium text-foreground' : 'hover:text-foreground')}>
                {i}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 text-[13px]">
          <span className="hidden text-muted-foreground sm:inline">Lagos, NG</span>
          <div className="relative">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative flex text-muted-foreground hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-destructive" />
            </button>
            {notifOpen && <NotificationCenter items={BUYER_NOTIFS} onClose={() => setNotifOpen(false)} />}
          </div>
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-muted to-secondary" />
        </div>
      </div>
    </header>
  )
}
