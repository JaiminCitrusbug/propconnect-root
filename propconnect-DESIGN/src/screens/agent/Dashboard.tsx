// US-12-1 Agent dashboard — listings, leads, calendar, performance, KYC status.
// Presentational only — props in, markup out. Local useState for the status filter.
import { useState } from 'react'
import {
  ArrowRight, BadgeCheck, CalendarClock, Clock, Inbox, Package, ShieldCheck, UserPlus,
} from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { Select } from '../../components/ui/Select'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agentNav } from '../../lib/personaNav'

const USER = {
  name: 'Tunde Bakare',
  role: 'Agent',
  badge: { label: 'Verified', variant: 'success' as BadgeVariant },
}

const listings: { title: string; status: string; variant: BadgeVariant }[] = [
  { title: 'Penthouse, VI', status: 'Published', variant: 'success' },
  { title: 'Terrace, Lekki', status: 'Expiring', variant: 'warning' },
]

const leads: { buyer: string; priority: string; variant: BadgeVariant; sla: string }[] = [
  { buyer: 'Buyer #5512', priority: 'Hot', variant: 'danger', sla: '00:42 left' },
  { buyer: 'Buyer #5498', priority: 'Warm', variant: 'warning', sla: '03:10 left' },
  { buyer: 'Buyer #5470', priority: 'Cold', variant: 'neutral', sla: '—' },
]

export default function Dashboard() {
  const [status, setStatus] = useState('All')

  return (
    <DashboardLayout
      persona="Agent"
      nav={agentNav}
      active="dashboard"
      user={USER}
      title="Agent dashboard"
      subtitle="Your listings, leads, viewings and verification status at a glance."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {/* My listings */}
        <Card className="p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold">
              <Package className="h-4 w-4 text-primary" />
              My listings
            </h2>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-auto py-1.5 text-[13px]"
            >
              <option>All</option>
              <option>Draft</option>
              <option>Published</option>
              <option>Expiring</option>
              <option>Paused</option>
              <option>Sold</option>
            </Select>
          </div>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Listing</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {listings.map((l) => (
                <Tr key={l.title}>
                  <Td className="font-medium">{l.title}</Td>
                  <Td>
                    <Badge variant={l.variant}>{l.status}</Badge>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          <Button variant="outline" className="mt-3 px-3 py-1.5 text-[13px]">
            Manage inventory
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Card>

        {/* Leads inbox */}
        <Card className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-[15px] font-semibold">
            <Inbox className="h-4 w-4 text-primary" />
            Leads inbox
          </h2>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Buyer</Th>
                <Th>Priority</Th>
                <Th>SLA</Th>
              </Tr>
            </Thead>
            <Tbody>
              {leads.map((l) => (
                <Tr key={l.buyer}>
                  <Td className="font-medium">{l.buyer}</Td>
                  <Td>
                    <Badge variant={l.variant}>{l.priority}</Badge>
                  </Td>
                  <Td className="tabular-nums text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {l.sla}
                    </span>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* Upcoming viewings */}
        <Card className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-[15px] font-semibold">
            <CalendarClock className="h-4 w-4 text-primary" />
            Upcoming viewings
          </h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-md border border-border p-2.5 text-[13px]">
              <span><span className="font-medium">Penthouse, VI</span> · Buyer #5512</span>
              <Badge variant="neutral">Today · 14:00</Badge>
            </div>
            <div className="flex items-center justify-between rounded-md border border-border p-2.5 text-[13px]">
              <span><span className="font-medium">Terrace, Lekki</span> · Buyer #5498</span>
              <Badge variant="neutral">Tue · 10:30</Badge>
            </div>
          </div>
          <p className="mt-3 text-[12px] text-muted-foreground">
            Reminders sent 24h and 1h before each viewing. Full availability calendar with external sync
            is Phase 2.
          </p>
        </Card>

        {/* KYC status */}
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold">
              <ShieldCheck className="h-4 w-4 text-primary" />
              KYC status
            </h2>
            <Badge variant="success">
              <BadgeCheck className="h-3 w-3" />
              Verified
            </Badge>
          </div>
          <ProgressBar value={88} tone="success" label="KYC score" showValue />
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 text-[13px]">
            <span className="text-secondary-foreground">Trust tier</span>
            <Badge variant="success">High</Badge>
          </div>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Buyers see this trust signal. The full score breakdown is admin-only.
          </p>
          <p className="mt-3 text-[12.5px] text-muted-foreground">
            Your professional verification is complete. Listings publish under the Agent badge.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" className="px-3 py-1.5 text-[13px]">
              View KYC
            </Button>
            <Button variant="ghost" className="px-3 py-1.5 text-[13px]">
              <UserPlus className="h-3.5 w-3.5" />
              Add Seller role
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
