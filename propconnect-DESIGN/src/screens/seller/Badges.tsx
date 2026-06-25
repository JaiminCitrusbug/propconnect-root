// US-2-5 — Verification badge display & tier criteria / upgrade path. Presentational only.
import { Ban, Check, ShieldCheck } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

function Criterion({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
      <span>{children}</span>
    </li>
  )
}

export default function Badges() {
  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="badges"
      user={USER}
      title="Verification badge & upgrade path"
      subtitle="Tier criteria and how to upgrade your trust signal."
    >
      <Card className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-[15px] font-semibold">Your current badge:</h2>
          <Badge variant="gold">
            <ShieldCheck className="h-3 w-3" /> Gold
          </Badge>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Shown on your profile, every listing, and message thread headers.
        </p>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Standard */}
        <Card className="flex flex-col p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Standard</h3>
            <Badge variant="neutral">Met</Badge>
          </div>
          <ul className="space-y-2 text-[13px] text-secondary-foreground">
            <Criterion>Government-issued ID</Criterion>
            <Criterion>Proof of address</Criterion>
            <Criterion>Profile photo</Criterion>
          </ul>
          <p className="mt-3 text-[12.5px] text-muted-foreground">No fee.</p>
        </Card>

        {/* Gold */}
        <Card className="flex flex-col p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Gold</h3>
            <Badge variant="gold">Current</Badge>
          </div>
          <ul className="space-y-2 text-[13px] text-secondary-foreground">
            <Criterion>Everything in Standard</Criterion>
            <Criterion>Ownership document</Criterion>
            <Criterion>BVN verification</Criterion>
            <Criterion>₦30,000 annual fee (via Paystack, before admin approval)</Criterion>
          </ul>
          <p className="mt-auto pt-4 text-[12.5px] text-muted-foreground">
            Your current verification tier — renews annually.
          </p>
        </Card>

        {/* Platinum */}
        <Card className="flex flex-col p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Platinum</h3>
            <Badge variant="platinum">Next upgrade</Badge>
          </div>
          <ul className="space-y-2 text-[13px] text-secondary-foreground">
            <Criterion>Everything in Gold</Criterion>
            <Criterion>Police character check</Criterion>
            <Criterion>≥3 approved listings</Criterion>
            <Criterion>Zero disputes in the last 60 days</Criterion>
          </ul>
          <div className="mt-auto pt-4">
            <Banner tone="danger" icon={<Ban className="h-4 w-4" />}>
              <span className="font-semibold">Blocked.</span> You have 1 active dispute and 2 approved
              listings. Unmet: disputes, listing count.
            </Banner>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
