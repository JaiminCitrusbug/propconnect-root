import type { ReactNode, SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  hint?: ReactNode
}

/** Labelled native select, styled to the system. Presentational. */
export function Select({ label, hint, className, children, ...props }: Props) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-[13px] font-medium text-secondary-foreground">{label}</span>}
      <div className="relative">
        <select
          className={cn(
            'w-full appearance-none rounded-md border border-input bg-background px-3 py-2 pr-9 text-[14px] text-foreground',
            'focus:outline-none focus:ring-2 focus:ring-primary',
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>
      {hint && <span className="mt-1 block text-[12px] text-muted-foreground">{hint}</span>}
    </label>
  )
}
