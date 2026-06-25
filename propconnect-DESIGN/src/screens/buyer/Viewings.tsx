// US-9-1 Viewing request, statuses, auto-cancel on sold/expired
// Viewings & appointments. Presentational; local state for the request-confirmation modal only.
import { useState } from 'react'
import { Bell, CalendarClock } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

const appointments: { title: string; when: string; status: string; tone: BadgeVariant }[] = [
  { title: 'Lekki 3-Bed', when: '24 Jun, 14:00', status: 'Confirmed', tone: 'success' },
  { title: 'Ikoyi Duplex', when: '25 Jun, 11:00', status: 'Requested', tone: 'warning' },
  { title: 'Yaba 2-Bed', when: '—', status: 'Auto-cancelled — listing sold', tone: 'neutral' },
]

export default function Viewings() {
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Viewings" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-4 text-[20px] font-bold">Viewings &amp; appointments</h1>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* request a viewing */}
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold">Request a viewing — Lekki 3-Bed</h2>
            <p className="mb-3 text-[12.5px] text-muted-foreground">
              Slots shown in your local timezone, from the seller's availability.
            </p>
            <Select label="Available slots" defaultValue="Mon 24 Jun · 14:00">
              <option>Mon 24 Jun · 14:00</option>
              <option>Tue 25 Jun · 10:30</option>
              <option>Wed 26 Jun · 16:00</option>
            </Select>
            <Button
              variant="primary"
              className="mt-4 px-4 py-2 text-[13px]"
              onClick={() => setConfirmOpen(true)}
            >
              <CalendarClock className="h-4 w-4" />
              Submit request
            </Button>
          </Card>

          {/* my appointments */}
          <Card className="p-5">
            <h2 className="mb-3 text-[15px] font-semibold">My appointments</h2>
            <Table>
              <Thead>
                <Tr className="bg-muted/40">
                  <Th>Property</Th>
                  <Th>When</Th>
                  <Th>Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                {appointments.map((a) => (
                  <Tr key={a.title}>
                    <Td className="font-medium">{a.title}</Td>
                    <Td className="tabular-nums text-muted-foreground">{a.when}</Td>
                    <Td>
                      <Badge variant={a.tone}>
                        {a.tone === 'success' && <span className="h-1.5 w-1.5 rounded-full bg-success" />}
                        {a.status}
                      </Badge>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
            <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <Bell className="h-3.5 w-3.5" />
              Reminders are sent 24h and 1h before a confirmed viewing.
            </p>
          </Card>
        </div>
      </main>

      <Modal open={confirmOpen} title="Request sent" onClose={() => setConfirmOpen(false)}>
        <p className="text-[13.5px] leading-relaxed">
          Appointment created with status{' '}
          <Badge variant="warning">Requested</Badge>. The seller has been notified.
        </p>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={() => setConfirmOpen(false)}>
            OK
          </Button>
        </div>
      </Modal>
    </div>
  )
}
