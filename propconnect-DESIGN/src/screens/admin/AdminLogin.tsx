import { ShieldCheck } from 'lucide-react'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Banner } from '../../components/ui/Banner'

type AdminLoginState = 'default' | 'denied'

/** US-13-1 Admin Login & mandatory 2FA (separate portal). Presentational only. */
export default function AdminLogin({ state = 'default' }: { state?: AdminLoginState }) {
  const denied = state === 'denied'
  return (
    <AuthLayout
      max="sm"
      title="Admin portal"
      subtitle="Restricted access. Two-factor authentication is mandatory and every action is audit-logged."
    >
      <Card className="p-5">
        {denied && (
          <Banner tone="danger" className="mb-3">
            Access denied — 2FA is required for all admin logins.
          </Banner>
        )}
        <div className="space-y-3">
          <Input label="Email" defaultValue="folake.adeyemi@propconnect.ng" />
          <Input label="Password" type="password" defaultValue="passw0rd!" />
          <Input label="2FA code" inputMode="numeric" placeholder="6-digit authenticator code" />
        </div>
        <Button className="mt-4 w-full">Sign in</Button>
      </Card>

      <div className="mt-3 flex items-start gap-2 px-1 text-[12px] text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        Admin and Super-Admin have distinct permissions — Super-Admin-only tools (hard delete, minor edits)
        are hidden from Admins.
      </div>
    </AuthLayout>
  )
}
