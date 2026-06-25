import { cn } from '../../lib/cn'

export interface TabItem {
  key: string
  label: string
}

/** Underline tabs. Presentational — caller controls `active`. */
export function Tabs({
  tabs,
  active,
  onSelect,
}: {
  tabs: TabItem[]
  active: string
  onSelect?: (key: string) => void
}) {
  return (
    <div className="flex gap-5 border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onSelect?.(tab.key)}
          className={cn(
            '-mb-px border-b-2 px-0.5 pb-2.5 text-[14px]',
            tab.key === active ? 'border-primary font-medium text-primary' : 'border-transparent text-muted-foreground hover:text-foreground',
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
