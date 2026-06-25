import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export interface NotifItem {
  id: string
  icon?: ReactNode
  title: ReactNode
  time: string
  unread?: boolean
}

/** Dropdown notification panel (US-18-1). Absolutely positioned under a bell; controlled by the shell.
 *  A transparent backdrop captures outside-clicks to close. */
export function NotificationCenter({ items, onClose }: { items: NotifItem[]; onClose?: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-40" aria-hidden="true" onClick={onClose} />
      <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-lg border border-border bg-popover shadow-lg">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <span className="text-[13px] font-semibold">Notifications</span>
          <button onClick={onClose} aria-label="Close" className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {items.map((n) => (
            <div key={n.id} className="flex gap-2 border-b border-border px-4 py-2.5 last:border-0 hover:bg-muted/50">
              <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 items-center">
                {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </span>
              <div className="min-w-0">
                <div className="text-[13px] leading-snug">{n.title}</div>
                <div className="mt-0.5 text-[11.5px] text-muted-foreground">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border px-4 py-2 text-center">
          <button className="text-[12.5px] font-medium text-primary">Mark all as read</button>
        </div>
      </div>
    </>
  )
}
