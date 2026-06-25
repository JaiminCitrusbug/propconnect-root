// US-3-3 Team management — invite/remove sub-agents & control permissions.
// Presentational only — props in, markup out. Local useState for the invite modal.
import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agencyNav } from '../../lib/personaNav'

const USER = { name: 'Lekki Prime Realty', role: 'Agency Owner' }

const team: {
  name: string
  status: string
  variant: BadgeVariant
  billing: string
  action: string
}[] = [
  { name: 'Tunde Bakare', status: 'Linked', variant: 'success', billing: 'Routes to Owner', action: 'remove' },
  { name: 'Ngozi Okafor', status: 'Linked', variant: 'success', billing: 'Routes to Owner', action: 'remove' },
  { name: 'new.agent@lekkiprime.ng', status: 'Invite pending', variant: 'warning', billing: '—', action: 'cancel' },
]

export default function Team() {
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <DashboardLayout
      persona="Agency Owner"
      nav={agencyNav}
      active="team"
      user={USER}
      title="Team management"
      subtitle="Invite and remove sub-agents and control their permissions."
      actions={
        <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={() => setInviteOpen(true)}>
          <UserPlus className="h-4 w-4" />
          Invite sub-agent
        </Button>
      }
    >
      <p className="mb-3 text-[12.5px] text-muted-foreground">
        One Owner · unlimited sub-agents. Sub-agents cannot invite or remove others, or initiate
        purchases.
      </p>

      <Card className="p-5">
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Sub-agent</Th>
              <Th>Status</Th>
              <Th>Billing</Th>
              <Th className="text-right">Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {team.map((m) => (
              <Tr key={m.name}>
                <Td className="font-medium">{m.name}</Td>
                <Td>
                  <Badge variant={m.variant}>{m.status}</Badge>
                </Td>
                <Td className="text-muted-foreground">{m.billing}</Td>
                <Td className="text-right">
                  <button className="text-[12.5px] font-medium text-muted-foreground hover:text-destructive">
                    {m.action}
                  </button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Card>

      <Banner tone="muted" className="mt-4">
        All sub-agent purchases route through the Agency Owner's billing account. Lead reassignment
        between sub-agents is Phase 1-deferred.
      </Banner>

      <Modal open={inviteOpen} title="Invite sub-agent" onClose={() => setInviteOpen(false)}>
        <Input label="Sub-agent email" defaultValue="new.agent@lekkiprime.ng" />
        <p className="mt-2 text-[12.5px] text-muted-foreground">
          A pending invite link is created; they are linked once they accept.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" className="px-4 py-2 text-[13px]" onClick={() => setInviteOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={() => setInviteOpen(false)}>
            Send invite
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
