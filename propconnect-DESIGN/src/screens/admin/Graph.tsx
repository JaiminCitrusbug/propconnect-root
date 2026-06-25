import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

const CLUSTERS = [
  {
    id: 'Cluster #G-117',
    signal: '4 buyers, one seller, low conversion, same IP/device',
    label: 'Gaming Cluster',
    tone: 'danger' as const,
  },
  {
    id: 'Cluster #G-120',
    signal: 'Same-IP circular inquiries, same window',
    label: 'Flagged',
    tone: 'warning' as const,
  },
]

/** US-16-1 Pattern detection · US-16-2 Admin graph dashboard & actions. Presentational only. */
export default function Graph() {
  const [open, setOpen] = useState(false)

  return (
    <AdminLayout
      active="graph"
      title="Smart Property Graph — fraud dashboard"
      subtitle="Detected gaming clusters and suspicious listing matches surfaced by analysis runs."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Gaming cluster flags</h2>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Cluster</Th>
                <Th>Signal</Th>
              </Tr>
            </Thead>
            <Tbody>
              {CLUSTERS.map((c) => (
                <Tr key={c.id}>
                  <Td className="font-medium">{c.id}</Td>
                  <Td>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-muted-foreground">{c.signal}</span>
                      <Badge variant={c.tone}>{c.label}</Badge>
                    </div>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Suspicious match cards</h2>
          <div className="rounded-md bg-muted p-3 text-[13px]">
            <p>
              Listings <span className="font-medium">PC-10482</span> ↔{' '}
              <span className="font-medium">PC-10500</span> — geo 28m, size 3%, image-hash match.
            </p>
            <Button variant="outline" className="mt-3 px-3 py-1.5 text-[13px]" onClick={() => setOpen(true)}>
              Take action
            </Button>
          </div>
        </Card>
      </div>

      <Banner tone="muted" className="mt-4">
        GraphTrustScore is updated only by analysis runs — admins can view it but not edit it; it is hidden
        from sellers, agents and buyers.
      </Banner>

      <Modal open={open} title="Graph moderation" onClose={() => setOpen(false)}>
        <div className="space-y-3 text-[13px]">
          <p className="text-muted-foreground">
            Trigger from the graph: badge downgrade · listing removal · suspension. The action is applied and
            audit-logged.
          </p>
          <div className="grid gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Badge downgrade
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Remove listing
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Suspend
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}
