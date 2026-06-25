import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: ReactNode
  error?: string
}

/** Labelled text field. States: default · focus · error · disabled. Presentational. */
export function Input({ label, hint, error, className, ...props }: Props) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-[13px] font-medium text-secondary-foreground">{label}</span>
      )}
      <input
        className={cn(
          'w-full rounded-md border bg-background px-3 py-2 text-[14px] text-foreground placeholder:text-muted-foreground',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-destructive' : 'border-input',
          className,
        )}
        aria-invalid={error ? true : undefined}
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
