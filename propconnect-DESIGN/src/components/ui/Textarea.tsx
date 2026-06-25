import type { ReactNode, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: ReactNode
  error?: string
}

/** Labelled textarea. States: default · focus · error. Presentational. */
export function Textarea({ label, hint, error, className, rows = 3, ...props }: Props) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-[13px] font-medium text-secondary-foreground">{label}</span>}
      <textarea
        rows={rows}
        className={cn(
          'w-full rounded-md border bg-background px-3 py-2 text-[14px] text-foreground placeholder:text-muted-foreground',
          'focus:outline-none focus:ring-2 focus:ring-primary',
          error ? 'border-destructive' : 'border-input',
          className,
        )}
        {...props}
      />
      {error ? (
        <span className="mt-1 block text-[12px] text-destructive">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-[12px] text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  )
}
