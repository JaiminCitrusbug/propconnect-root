// US-11-1 Seller dashboard — overview, KYC panel, freshness. Presentational only.
import { ArrowUpRight, Building2, CalendarClock, Inbox, ShieldCheck, Users } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Card } from '../../components/ui/Card'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { StatTile } from '../../components/ui/StatTile'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

export default function Dashboard({ state = 'pending' }: { state?: 'pending' | 'verified' }) {
  const verified = state === 'verified'

  const banner = verified ? (
    <Banner tone="success" icon={<ShieldCheck className="h-4 w-4 text-success" />} className="mb-5">
      <span className="font-semibold">Account status: Verified.</span> Your KYC is approved — listing
      creation is unlocked and your badge shows on every listing.
    </Banner>
  ) : (
    <Banner tone="warning" className="mb-5">
      <span className="font-semibold">Account status:</span>{' '}
      <Badge variant="warning">Pending Verification</Badge> — listing creation unlocks after admin KYC
      approval.
    </Banner>
  )

  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="dashboard"
      user={USER}
      title="Seller dashboard"
      subtitle="Your listings, leads and verification at a glance."
      banner={banner}
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon={<Building2 className="h-4 w-4" />} value="3" label="Active listings" />
        <StatTile icon={<ShieldCheck className="h-4 w-4" />} value="1" label="Pending approval" />
        <StatTile icon={<Inbox className="h-4 w-4" />} value="5" label="New leads" />
        <StatTile icon={<CalendarClock className="h-4 w-4" />} value="2" label="Upcoming viewings" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold">KYC completion</h2>
            <Badge variant="warning">Action Needed</Badge>
          </div>
          <ProgressBar value={72} tone="warning" showValue label="Verification score" />
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 text-[13px]">
            <span className="text-secondary-foreground">Trust tier</span>
            <Badge variant="success">High</Badge>
          </div>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Buyers see this trust signal. The full score breakdown is admin-only.
          </p>
          <p className="mt-3 text-[13px] text-secondary-foreground">
            Missing / required:{' '}
            <span className="font-medium">proof of address</span> and{' '}
            <span className="font-medium">ownership document</span>.
          </p>
          <div className="mt-3 rounded-md border border-border bg-muted/50 p-3 text-[12.5px] text-secondary-foreground">
            Template update pending — grace period ends in <span className="font-semibold">6 days</span>.{' '}
            <a className="cursor-pointer font-medium text-primary">Update KYC</a> (shows only the
            action-required fields).
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Notices</h2>
          <ul className="space-y-3 text-[13px] text-secondary-foreground">
            <li className="flex items-start justify-between gap-3">
              <span>
                Listing "Yaba 2-Bed" not updated in 15+ days{' '}
                <Badge variant="warning">Stale</Badge>
              </span>
              <a className="shrink-0 cursor-pointer font-medium text-primary">renew/update</a>
            </li>
            <li className="flex items-start justify-between gap-3">
              <span>Re-upload rejected document</span>
              <a className="shrink-0 cursor-pointer font-medium text-primary">resolve</a>
            </li>
            <li className="flex items-start justify-between gap-3">
              <span>Upgrade to Gold for higher visibility</span>
              <a className="shrink-0 cursor-pointer font-medium text-primary">see criteria</a>
            </li>
          </ul>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold">Freshness indicator</h2>
          <span className="flex items-center gap-1 text-[12px] text-muted-foreground">
            <ArrowUpRight className="h-3.5 w-3.5" />
            Days since last listing update
          </span>
        </div>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Listing</Th>
              <Th>Last updated</Th>
              <Th className="text-right">Freshness</Th>
            </Tr>
          </Thead>
          <Tbody>
            <Tr>
              <Td className="font-medium">3-Bed Apt, Lekki Phase 1</Td>
              <Td className="text-muted-foreground">2 days ago</Td>
              <Td className="text-right"><Badge variant="success">Fresh</Badge></Td>
            </Tr>
            <Tr>
              <Td className="font-medium">Detached Duplex, Ikoyi</Td>
              <Td className="text-muted-foreground">9 days ago</Td>
              <Td className="text-right"><Badge variant="neutral">OK</Badge></Td>
            </Tr>
            <Tr>
              <Td className="font-medium">2-Bed Flat, Yaba</Td>
              <Td className="text-muted-foreground">18 days ago</Td>
              <Td className="text-right"><Badge variant="warning">Stale</Badge></Td>
            </Tr>
          </Tbody>
        </Table>
      </Card>
    </DashboardLayout>
  )
}
