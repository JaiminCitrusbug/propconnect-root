import type { ReactNode } from 'react'

/**
 * Auth shell. The brand logo is a deliberate CENTERED masthead (logo + title +
 * subtitle) — not a nav bar and not a stray top-left mark. Auth screens have no
 * navigation, and a centered brand crown matches their single-task, focused nature.
 */
export function AuthLayout({
  title,
  subtitle,
  children,
  max = 'md',
}: {
  title: string
  subtitle?: ReactNode
  children: ReactNode
  max?: 'sm' | 'md' | 'lg'
}) {
  const width = max === 'sm' ? 'max-w-md' : max === 'lg' ? 'max-w-4xl' : 'max-w-2xl'
  return (
    <div className="min-h-screen bg-muted/40">
      <div className={'mx-auto px-4 py-12 ' + width}>
        <header className="mb-8 flex flex-col items-center text-center">
          <img src="/logo.png" alt="PropConnect Global" className="mb-5 h-14 w-auto" />
          <h1 className="text-[22px] font-bold">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-xl text-[14px] text-muted-foreground">{subtitle}</p>}
        </header>
        {children}
      </div>
    </div>
  )
}
