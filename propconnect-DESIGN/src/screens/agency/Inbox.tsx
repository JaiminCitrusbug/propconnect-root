// US-12-3 Shared lead inbox — sub-agents see only their assigned listings' leads.
// Presentational only — props in, markup out. No business logic.
import { Clock } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Card } from '../../components/ui/Card'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agencyNav } from '../../lib/personaNav'

const USER = { name: 'Lekki Prime Realty', role: 'Agency Owner' }

const leads: {
  buyer: string
  listing: string
  priority: string
  variant: BadgeVariant
  sla: string
}[] = [
  { buyer: 'Buyer #6601', listing: 'Penthouse, VI', priority: 'Hot', variant: 'danger', sla: '00:25' },
  { buyer: 'Buyer #6588', listing: 'Terrace, Lekki', priority: 'Warm', variant: 'warning', sla: '02:40' },
]

export default function Inbox() {
  return (
    <DashboardLayout
      persona="Agency Owner"
      nav={agencyNav}
      active="inbox"
      user={USER}
      title="Shared lead inbox"
      subtitle="Leads across the agency. Sub-agents see only their own assigned listings; you see all."
    >
      <Card className="p-5">
        <h2 className="mb-3 text-[15px] font-semibold">Shared lead inbox</h2>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Buyer</Th>
              <Th>Listing</Th>
              <Th>Priority</Th>
              <Th>SLA</Th>
              <Th className="text-right">Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {leads.map((l) => (
              <Tr key={l.buyer}>
                <Td className="font-medium">{l.buyer}</Td>
                <Td>{l.listing}</Td>
                <Td>
                  <Badge variant={l.variant}>{l.priority}</Badge>
                </Td>
                <Td className="tabular-nums text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {l.sla}
                  </span>
                </Td>
                <Td className="text-right">
                  <div className="inline-flex items-center gap-2 text-[12.5px]">
                    <button className="font-medium text-primary hover:underline">reply</button>
                    <span className="text-border">·</span>
                    <button className="text-muted-foreground hover:text-foreground">snooze</button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Card>

      <Banner tone="muted" className="mt-4">
        Quick-reply templates are available; replies are PII-masked. You cannot see other sub-agents'
        assigned-listing leads.
      </Banner>
    </DashboardLayout>
  )
}
