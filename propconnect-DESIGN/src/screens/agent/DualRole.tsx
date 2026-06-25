// US-3-4 Add a Seller role — dual role: Agent + Seller with separate badges.
// Presentational only — props in, markup out. No business logic.
import { Check, UserPlus } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agentNav } from '../../lib/personaNav'

const USER = {
  name: 'Tunde Bakare',
  role: 'Agent',
  badge: { label: 'Verified', variant: 'success' as BadgeVariant },
}

const bullets = [
  <>
    Creates a separate <span className="font-medium">kyc_seller</span> profile.
  </>,
  'Routes you through the full Seller KYC flow (a fresh approval is required).',
  'Each role keeps an independent badge — listings show the badge for the role they are registered under.',
]

export default function DualRole() {
  return (
    <DashboardLayout
      persona="Agent"
      nav={agentNav}
      active="dualrole"
      user={USER}
      title="Add a Seller role"
      subtitle="List personally-owned property alongside your agent work — no second account."
    >
      <Card className="p-5">
        <p className="text-[14px] text-secondary-foreground">
          You are an approved Agent. Adding a Seller role lets you list personally-owned property
          without creating a new account.
        </p>
        <ul className="mt-4 space-y-2.5 text-[13.5px]">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <Button variant="primary" className="mt-5">
          <UserPlus className="h-4 w-4" />
          Add Seller role &amp; start Seller KYC
        </Button>
      </Card>

      <Card className="mt-4 p-5">
        <h2 className="mb-2 text-[14px] font-semibold">Badges by role</h2>
        <p className="mb-3 text-[12.5px] text-muted-foreground">
          Your two roles never share a badge. Each listing displays the badge for the role it was
          registered under.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Agent listings</span>
            <Badge variant="gold">Agent · Gold</Badge>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Seller listings</span>
            <Badge variant="standard">Seller · Standard</Badge>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  )
}
