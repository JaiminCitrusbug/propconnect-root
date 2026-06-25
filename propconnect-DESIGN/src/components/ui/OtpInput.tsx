import { cn } from '../../lib/cn'

/** Presentational 6-cell OTP display. States via `invalid`; `value` fills cells left-to-right. */
export function OtpInput({
  value = '',
  length = 6,
  invalid = false,
}: {
  value?: string
  length?: number
  invalid?: boolean
}) {
  const chars = value.split('')
  return (
    <div className="flex gap-2">
      {Array.from({ length }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'flex h-12 w-11 items-center justify-center rounded-md border text-[18px] font-semibold tabular-nums',
            invalid ? 'border-destructive text-destructive' : chars[i] ? 'border-primary text-foreground' : 'border-input text-muted-foreground',
          )}
        >
          {chars[i] ?? ''}
        </div>
      ))}
    </div>
  )
}
