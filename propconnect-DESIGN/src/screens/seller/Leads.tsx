// US-11-2 — Consolidated lead inbox with masked buyer names. Presentational only.
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

export default function Leads() {
  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="leads"
      user={USER}
      title="Lead inbox"
      subtitle="Consolidated leads across your listings with masked buyer names."
    >
      <Table>
        <Thead>
          <Tr className="bg-muted/40">
            <Th>Buyer</Th>
            <Th>Property</Th>
            <Th>Received</Th>
            <Th>Status</Th>
            <Th className="text-right">Action</Th>
          </Tr>
        </Thead>
        <Tbody>
          <Tr>
            <Td className="font-medium">
              Buyer #4821 <span className="text-[12px] font-normal text-muted-foreground">(masked)</span>
            </Td>
            <Td>3-Bed Apt, Lekki Phase 1</Td>
            <Td className="text-muted-foreground">2h ago</Td>
            <Td><Badge variant="success">New</Badge></Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]">open</Button>
            </Td>
          </Tr>
          <Tr>
            <Td className="font-medium">
              Buyer #4790 <span className="text-[12px] font-normal text-muted-foreground">(masked)</span>
            </Td>
            <Td>Detached Duplex, Ikoyi</Td>
            <Td className="text-muted-foreground">1d ago</Td>
            <Td><Badge variant="warning">In Progress</Badge></Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]">open</Button>
            </Td>
          </Tr>
          <Tr>
            <Td className="font-medium">
              Buyer #4712 <span className="text-[12px] font-normal text-muted-foreground">(masked)</span>
            </Td>
            <Td>3-Bed Apt, Lekki Phase 1</Td>
            <Td className="text-muted-foreground">3d ago</Td>
            <Td><Badge variant="neutral">Responded</Badge></Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]">open</Button>
            </Td>
          </Tr>
        </Tbody>
      </Table>

      <p className="mt-4 text-[12.5px] text-muted-foreground">
        Buyer names stay masked until contact-reveal conditions are met. Replies are PII-masked per
        platform rules.
      </p>
    </DashboardLayout>
  )
}
