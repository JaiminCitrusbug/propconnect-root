import { AuthLayout } from '../../components/layout/AuthLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Banner } from '../../components/ui/Banner'
import { OtpInput } from '../../components/ui/OtpInput'

type OtpState = 'default' | 'expired' | 'locked'

/** US-1-1 OTP entry · resend cooldown · expiry & lock states. Presentational only. */
export default function VerifyOtp({
  state = 'default',
  contact = 'adaeze.okonkwo@gmail.com',
}: {
  state?: OtpState
  contact?: string
}) {
  const expired = state === 'expired'
  const locked = state === 'locked'
  const code = state === 'default' ? '482913' : ''

  return (
    <AuthLayout
      max="sm"
      title="Verify your contact"
      subtitle={
        <>
          Enter the 6-digit code sent to <span className="font-medium text-foreground">{contact}</span>.
        </>
      }
    >
      <Card className="p-5">
        {/* red is reserved for the locked state; an expired code is a calmer warning */}
        <div className="flex justify-center">
          <OtpInput value={code} invalid={locked} />
        </div>

        {expired && <Banner tone="warning" className="mt-3">Your code expired — request a new one.</Banner>}
        {locked && <Banner tone="danger" className="mt-3">Too many attempts. Account locked for 30 minutes.</Banner>}

        <Button className="mt-4 w-full" disabled={locked}>Verify</Button>

        <div className="mt-3 flex items-center justify-between text-[13px]">
          <span className="text-muted-foreground">
            {locked ? (
              'Locked — try again later'
            ) : expired ? (
              'Code expired'
            ) : (
              <>Resend available in <span className="font-medium text-foreground">00:48</span></>
            )}
          </span>
          <a className={'font-medium ' + (locked ? 'pointer-events-none text-muted-foreground' : 'cursor-pointer text-primary')}>
            {expired ? 'Request new code' : 'Resend OTP'}
          </a>
        </div>
      </Card>
    </AuthLayout>
  )
}
