// US-12-2 Agency consolidated view — aggregated metrics per sub-agent (owner-only).
// Presentational only — props in, markup out. No business logic.
import { Building2, Inbox, Users, Zap } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Card } from '../../components/ui/Card'
import { StatTile } from '../../components/ui/StatTile'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agencyNav } from '../../lib/personaNav'

const USER = { name: 'Lekki Prime Realty', role: 'Agency Owner' }

const subAgents: {
  name: string
  listings: number
  leads: number
  avgResponse: string
  eligible: boolean
}[] = [
  { name: 'Tunde Bakare', listings: 12, leads: 34, avgResponse: '~2h', eligible: true },
  { name: 'Ngozi Okafor', listings: 9, leads: 21, avgResponse: '~5h', eligible: false },
  { name: 'Emeka Nwosu', listings: 7, leads: 18, avgResponse: '~3h', eligible: true },
]

export default function Dashboard() {
  return (
    <DashboardLayout
      persona="Agency Owner"
      nav={agencyNav}
      active="dashboard"
      user={USER}
      title="Agency — consolidated view"
      subtitle="Aggregated performance across all sub-agents in your firm."
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon={<Users className="h-4 w-4" />} value="6" label="Sub-agents" />
        <StatTile icon={<Building2 className="h-4 w-4" />} value="41" label="Active listings" />
        <StatTile icon={<Inbox className="h-4 w-4" />} value="128" label="Open leads" />
        <StatTile icon={<Zap className="h-4 w-4" />} value="3" label="Auto-publish eligible" />
      </div>

      <Card className="mt-4 p-5">
        <h2 className="mb-3 text-[15px] font-semibold">Per sub-agent</h2>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Sub-agent</Th>
              <Th>Listings</Th>
              <Th>Leads</Th>
              <Th>Avg response</Th>
              <Th>Auto-publish</Th>
            </Tr>
          </Thead>
          <Tbody>
            {subAgents.map((a) => (
              <Tr key={a.name}>
                <Td className="font-medium">{a.name}</Td>
                <Td className="tabular-nums">{a.listings}</Td>
                <Td className="tabular-nums">{a.leads}</Td>
                <Td className="tabular-nums text-muted-foreground">{a.avgResponse}</Td>
                <Td>
                  <Badge variant={(a.eligible ? 'success' : 'neutral') as BadgeVariant}>
                    {a.eligible ? 'Eligible' : 'Not eligible'}
                  </Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Card>

      <Banner tone="muted" className="mt-4">
        Only the Agency Owner can access this view; sub-agents are blocked.
      </Banner>
    </DashboardLayout>
  )
}
