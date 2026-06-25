import { Briefcase, Home, Search } from 'lucide-react'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { RoleCard } from '../../components/ui/RoleCard'
import { Card } from '../../components/ui/Card'

/** US-1-2 Role Selection After OTP Verification. Presentational only. */
export default function RoleSelection() {
  return (
    <AuthLayout
      max="lg"
      title="Choose your role"
      subtitle={
        <>
          Buyers get immediate access. Sellers and Agents start KYC and stay{' '}
          <span className="font-medium text-foreground">Pending Verification</span> until an admin approves.
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <RoleCard
          icon={<Search className="h-5 w-5" />}
          title="Buyer"
          chip={{ label: 'Instant access', variant: 'success' }}
          blurb="Browse and contact sellers. No KYC required — auto-approved on verification."
          cta="Continue as Buyer"
          selected
        />
        <RoleCard
          icon={<Home className="h-5 w-5" />}
          title="Seller"
          chip={{ label: 'KYC required', variant: 'neutral' }}
          blurb="List property you own. Requires region KYC and admin approval before listing."
          cta="Continue as Seller"
        />
        <RoleCard
          icon={<Briefcase className="h-5 w-5" />}
          title="Agent"
          chip={{ label: 'KYC required', variant: 'neutral' }}
          blurb="List professionally. Requires professional KYC (licence, BVN) and admin approval."
          cta="Continue as Agent"
          footnote="Can later add a Seller role with a separate KYC profile and badge."
        />
      </div>

      <Card className="mt-4 flex flex-wrap items-center justify-between gap-2 p-4">
        <div className="text-[13px]">
          <span className="font-medium text-foreground">Registering a firm?</span>{' '}
          <span className="text-muted-foreground">
            Agency Owners complete a corporate KYC (CAC, Director ID, TIN) to unlock sub-agent management and
            consolidated billing.
          </span>
        </div>
        <a className="cursor-pointer whitespace-nowrap text-[13px] font-medium text-primary">Agency Owner KYC →</a>
      </Card>

      <p className="mt-3 text-center text-[12px] text-muted-foreground">
        Whether a role can change after selection is confirmed at build.
      </p>
    </AuthLayout>
  )
}
