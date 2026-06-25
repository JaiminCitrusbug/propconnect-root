import { ShieldCheck } from 'lucide-react'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

type RegisterState = 'default' | 'duplicate'

/** US-1-1 Unified Registration & OTP Verification. Presentational only. */
export default function Register({ state = 'default' }: { state?: RegisterState }) {
  const duplicate = state === 'duplicate'
  return (
    <AuthLayout
      max="lg"
      title="Create your account"
      subtitle="Verify once, then choose how you'll use PropConnect."
    >
      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="p-5">
          <div className="space-y-3">
            <Input label="Full name" defaultValue="Adaeze Okonkwo" />
            <Input
              label="Email or phone"
              defaultValue="adaeze.okonkwo@gmail.com"
              hint="Email and phone must be unique across all accounts."
              error={duplicate ? 'This contact is already registered.' : undefined}
            />
            <Input label="Password" type="password" defaultValue="passw0rd!" />
          </div>
          <Button className="mt-4 w-full">Submit &amp; send OTP</Button>
          <p className="mt-3 text-[13px] text-muted-foreground">
            Already have an account? <a className="cursor-pointer font-medium text-primary">Log in</a>
          </p>
        </Card>

        <Card className="bg-muted/40 p-5">
          <h3 className="mb-2 text-[14px] font-semibold">What happens next</h3>
          <ol className="space-y-2 text-[13px] text-secondary-foreground">
            <li><span className="font-medium text-primary">1.</span> We send a 6-digit OTP to your contact (valid 10 minutes).</li>
            <li><span className="font-medium text-primary">2.</span> Enter it to verify — then choose your role.</li>
            <li><span className="font-medium text-primary">3.</span> Resend is available after a 60-second cooldown.</li>
            <li><span className="font-medium text-primary">4.</span> 5 wrong attempts lock the account for 30 minutes.</li>
          </ol>
          <div className="mt-3 flex items-start gap-2 rounded-md bg-background p-2.5 text-[12px] text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            OTP delivery channel (email / SMS / both) is confirmed at build with the SMS gateway.
          </div>
        </Card>
      </div>
    </AuthLayout>
  )
}
