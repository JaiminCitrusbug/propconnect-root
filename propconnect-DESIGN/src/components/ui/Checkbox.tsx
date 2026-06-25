import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode
}

/** Checkbox or radio (pass type="radio") with an inline label. Presentational. */
export function Checkbox({ label, className, type = 'checkbox', ...props }: Props) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[13.5px]">
      <input
        type={type}
        className={cn('h-4 w-4 accent-primary', type === 'radio' ? 'rounded-full' : 'rounded', className)}
        {...props}
      />
      <span>{label}</span>
    </label>
  )
}
