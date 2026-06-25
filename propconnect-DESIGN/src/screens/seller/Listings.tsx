// US-5-2 — Listing lifecycle state machine & expiry reminders. Presentational; local modal state.
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

const LIFECYCLE = ['Draft', 'Submitted', 'Approved', 'Rejected', 'Published', 'Paused', 'Sold', 'Off-Market', 'Archived']

export default function Listings() {
  const [manage, setManage] = useState<string | null>(null)

  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="listings"
      user={USER}
      title="My listings"
      subtitle="Lifecycle state machine and expiry reminders."
      actions={
        <Button>
          <Plus className="h-4 w-4" /> Create listing
        </Button>
      }
    >
      <Card className="mb-4 p-4">
        <p className="text-[12.5px] text-muted-foreground">
          <span className="font-medium text-secondary-foreground">States:</span>{' '}
          {LIFECYCLE.join(' · ')}
        </p>
      </Card>

      <Table>
        <Thead>
          <Tr className="bg-muted/40">
            <Th>Listing</Th>
            <Th>Status</Th>
            <Th>Expiry</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          <Tr>
            <Td className="font-medium">3-Bed Apt, Lekki Phase 1</Td>
            <Td><Badge variant="success">Published</Badge></Td>
            <Td className="text-muted-foreground">
              30-day · 7 left <Badge variant="neutral">Reminder sent</Badge>
            </Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]" onClick={() => setManage('3-Bed Apt, Lekki Phase 1')}>manage</Button>
            </Td>
          </Tr>
          <Tr>
            <Td className="font-medium">Detached Duplex, Ikoyi</Td>
            <Td><Badge variant="gold">Featured</Badge></Td>
            <Td className="text-muted-foreground">45-day · 20 left</Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]" onClick={() => setManage('Detached Duplex, Ikoyi')}>manage</Button>
            </Td>
          </Tr>
          <Tr>
            <Td className="font-medium">2-Bed Flat, Yaba</Td>
            <Td><Badge variant="warning">Paused</Badge></Td>
            <Td className="text-muted-foreground">—</Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]" onClick={() => setManage('2-Bed Flat, Yaba')}>manage</Button>
            </Td>
          </Tr>
          <Tr>
            <Td className="font-medium">Surulere Land</Td>
            <Td><Badge variant="neutral">Archived — 90 days post-expiry</Badge></Td>
            <Td className="text-muted-foreground">expired</Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-3 py-1 text-[12.5px]" onClick={() => setManage('Surulere Land')}>manage</Button>
            </Td>
          </Tr>
        </Tbody>
      </Table>

      <p className="mt-4 text-[12.5px] text-muted-foreground">
        Reminders fire at 7, 3 and 1 day before expiry. Expired-without-renewal auto-archives after 90
        days. Paused / Sold / Expired / Archived are excluded from buyer search.
      </p>

      <Modal open={manage !== null} title={`Manage — ${manage ?? ''}`} onClose={() => setManage(null)}>
        <p className="mb-3 text-[13px] text-muted-foreground">Transition this listing:</p>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={() => setManage(null)}>Pause</Button>
          <Button variant="ghost" onClick={() => setManage(null)}>Mark Sold</Button>
          <Button variant="ghost" onClick={() => setManage(null)}>Off-Market</Button>
          <Button variant="ghost" onClick={() => setManage(null)}>Renew</Button>
        </div>
        <p className="mt-3 text-[12px] text-muted-foreground">
          Paused / Sold / Expired / Archived are removed from buyer search &amp; ranking.
        </p>
      </Modal>
    </DashboardLayout>
  )
}
