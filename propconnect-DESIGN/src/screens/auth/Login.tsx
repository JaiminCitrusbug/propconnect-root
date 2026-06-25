import { useState } from 'react'
import { Lock } from 'lucide-react'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Banner } from '../../components/ui/Banner'
import { Modal } from '../../components/ui/Modal'

type LoginState = 'default' | 'invalid' | 'suspended'

/** US-1-3 Login & Password Recovery. Presentational (forgot-password is local UI state only). */
export default function Login({ state = 'default' }: { state?: LoginState }) {
  const [forgot, setForgot] = useState(false)
  const invalid = state === 'invalid'
  const suspended = state === 'suspended'

  return (
    <AuthLayout max="lg" title="Log in" subtitle="Welcome back. Access your role-specific dashboard.">
      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="p-5">
          {invalid && (
            <Banner tone="danger" className="mb-3">
              Incorrect email/phone or password. We don't reveal which field is wrong.
            </Banner>
          )}
          {suspended && (
            <Banner tone="danger" className="mb-3">
              This account has been suspended. Please contact support.
            </Banner>
          )}
          <div className="space-y-3">
            <Input label="Email or phone" defaultValue="adaeze.okonkwo@gmail.com" />
            <Input label="Password" type="password" defaultValue="passw0rd!" />
          </div>
          <Button className="mt-4 w-full">Log in</Button>
          <p className="mt-3 text-[13px]">
            <a className="cursor-pointer font-medium text-primary" onClick={() => setForgot(true)}>
              Forgot password?
            </a>
          </p>
        </Card>

        <Card className="bg-muted/40 p-5">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="text-[14px] font-semibold">Your account is protected</h3>
          <ul className="mt-2 space-y-1.5 text-[13px] text-muted-foreground">
            <li>Errors never reveal which field was wrong.</li>
            <li>Suspended accounts can't sign in.</li>
            <li>Only transact via PropConnect — contact details stay masked until you're verified.</li>
          </ul>
        </Card>
      </div>

      <Modal open={forgot} title="Reset password" onClose={() => setForgot(false)}>
        <Input
          label="Registered email or phone"
          placeholder="you@example.com or +234…"
          hint="For security we don't reveal whether a contact exists. If it matches an account, a reset link is sent."
        />
        <Button className="mt-4 w-full" onClick={() => setForgot(false)}>Send reset link</Button>
      </Modal>
    </AuthLayout>
  )
}
