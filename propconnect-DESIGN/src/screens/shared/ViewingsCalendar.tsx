// US-9-2 Seller & Agent viewing calendar management
// Viewings & availability. Presentational shell; local useState only (availability slots,
// add-slot form, per-row request status, reschedule modal).
import { useState } from 'react'
import { Bell, CalendarClock, CalendarPlus, Check, Trash2, X } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { sellerNav, agentNav } from '../../lib/personaNav'

type Persona = 'seller' | 'agent'

const PERSONA = {
  seller: {
    persona: 'Seller',
    nav: sellerNav,
    user: { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } },
  },
  agent: {
    persona: 'Agent',
    nav: agentNav,
    user: { name: 'Tunde Bakare', role: 'Agent', badge: { label: 'Verified', variant: 'success' as const } },
  },
} as const

interface Slot {
  id: number
  day: string
  range: string
}

const initialSlots: Slot[] = [
  { id: 1, day: 'Mon 24 Jun', range: '10:00–13:00' },
  { id: 2, day: 'Tue 25 Jun', range: '14:00–17:00' },
  { id: 3, day: 'Thu 27 Jun', range: '09:00–11:00' },
]

const DAY_OPTIONS = ['Mon 24 Jun', 'Tue 25 Jun', 'Wed 26 Jun', 'Thu 27 Jun', 'Fri 28 Jun', 'Sat 29 Jun']
const RANGE_OPTIONS = ['09:00–11:00', '10:00–13:00', '11:00–13:00', '14:00–17:00', '16:00–18:00']

type ReqStatus = 'Requested' | 'Confirmed' | 'Declined' | 'Rescheduled'
const STATUS_TONE: Record<ReqStatus, BadgeVariant> = {
  Requested: 'warning',
  Confirmed: 'success',
  Declined: 'neutral',
  Rescheduled: 'platinum',
}

interface ViewingRequest {
  id: number
  buyer: string
  property: string
  slot: string
  status: ReqStatus
}

const initialRequests: ViewingRequest[] = [
  { id: 4821, buyer: 'Buyer #4821', property: 'Lekki 3-Bed', slot: 'Mon 24 Jun · 14:00', status: 'Requested' },
  { id: 4790, buyer: 'Buyer #4790', property: 'Ikoyi Duplex', slot: 'Tue 25 Jun · 11:00', status: 'Confirmed' },
  { id: 4772, buyer: 'Buyer #4772', property: 'Yaba 2-Bed', slot: 'Wed 26 Jun · 16:00', status: 'Requested' },
]

export default function ViewingsCalendar({ persona = 'seller' }: { persona?: Persona }) {
  const cfg = PERSONA[persona]

  const [slots, setSlots] = useState<Slot[]>(initialSlots)
  const [newDay, setNewDay] = useState(DAY_OPTIONS[0])
  const [newRange, setNewRange] = useState(RANGE_OPTIONS[0])

  const [requests, setRequests] = useState<ViewingRequest[]>(initialRequests)
  const [rescheduleFor, setRescheduleFor] = useState<ViewingRequest | null>(null)
  const [proposedDay, setProposedDay] = useState(DAY_OPTIONS[0])
  const [proposedRange, setProposedRange] = useState(RANGE_OPTIONS[0])

  function addSlot() {
    setSlots((s) => [...s, { id: Math.max(0, ...s.map((x) => x.id)) + 1, day: newDay, range: newRange }])
  }

  function removeSlot(id: number) {
    setSlots((s) => s.filter((x) => x.id !== id))
  }

  function setStatus(id: number, status: ReqStatus, slot?: string) {
    setRequests((r) => r.map((x) => (x.id === id ? { ...x, status, ...(slot ? { slot } : {}) } : x)))
  }

  function openReschedule(req: ViewingRequest) {
    setProposedDay(DAY_OPTIONS[0])
    setProposedRange(RANGE_OPTIONS[0])
    setRescheduleFor(req)
  }

  function sendReschedule() {
    if (!rescheduleFor) return
    setStatus(rescheduleFor.id, 'Rescheduled', `${proposedDay} · ${proposedRange.split('–')[0]}`)
    setRescheduleFor(null)
  }

  return (
    <DashboardLayout
      persona={cfg.persona}
      nav={cfg.nav}
      active="viewings"
      user={cfg.user}
      title="Viewings & availability"
      subtitle="Publish your bookable slots and manage incoming viewing requests."
    >
      {/* availability manager */}
      <Card className="p-5">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
            Published availability
          </h2>
          <Badge variant="neutral">{slots.length} slots live</Badge>
        </div>
        <p className="mb-4 text-[12.5px] text-muted-foreground">
          Buyers can only book within your published slots.
        </p>

        {slots.length === 0 ? (
          <div className="rounded-md border border-dashed border-border bg-muted/40 p-4 text-[13px] text-muted-foreground">
            No availability published yet — add a slot below so buyers can request viewings.
          </div>
        ) : (
          <ul className="space-y-2">
            {slots.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/40 px-3 py-2"
              >
                <span className="flex items-center gap-2 text-[13.5px]">
                  <span className="font-medium">{s.day}</span>
                  <span className="tabular-nums text-muted-foreground">{s.range}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeSlot(s.id)}
                  aria-label={`Remove ${s.day} ${s.range}`}
                  className="flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground transition hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <Select label="Day" value={newDay} onChange={(e) => setNewDay(e.target.value)}>
            {DAY_OPTIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
          <Select label="Time range" value={newRange} onChange={(e) => setNewRange(e.target.value)}>
            {RANGE_OPTIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Select>
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={addSlot}>
            <CalendarPlus className="h-4 w-4" />
            Add availability
          </Button>
        </div>
      </Card>

      {/* incoming viewing requests */}
      <Card className="mt-4 p-5">
        <h2 className="mb-3 text-[15px] font-semibold">Incoming viewing requests</h2>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Buyer</Th>
              <Th>Property</Th>
              <Th>Requested slot</Th>
              <Th>Status</Th>
              <Th className="text-right">Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {requests.map((r) => {
              const closed = r.status === 'Declined'
              return (
                <Tr key={r.id}>
                  <Td className="font-medium">{r.buyer}</Td>
                  <Td className="text-muted-foreground">{r.property}</Td>
                  <Td className="tabular-nums text-muted-foreground">{r.slot}</Td>
                  <Td>
                    <Badge variant={STATUS_TONE[r.status]}>
                      {r.status === 'Confirmed' && <span className="h-1.5 w-1.5 rounded-full bg-success" />}
                      {r.status}
                    </Badge>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        disabled={closed || r.status === 'Confirmed'}
                        onClick={() => setStatus(r.id, 'Confirmed')}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[12px] font-medium text-foreground transition hover:bg-success-bg hover:text-success disabled:pointer-events-none disabled:opacity-40"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Confirm
                      </button>
                      <button
                        type="button"
                        disabled={closed}
                        onClick={() => openReschedule(r)}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[12px] font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
                      >
                        <CalendarClock className="h-3.5 w-3.5" />
                        Reschedule
                      </button>
                      <button
                        type="button"
                        disabled={closed}
                        onClick={() => setStatus(r.id, 'Declined')}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[12px] font-medium text-foreground transition hover:bg-destructive/10 hover:text-destructive disabled:pointer-events-none disabled:opacity-40"
                      >
                        <X className="h-3.5 w-3.5" />
                        Decline
                      </button>
                    </div>
                  </Td>
                </Tr>
              )
            })}
          </Tbody>
        </Table>

        <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
          <Bell className="h-3.5 w-3.5" />
          Reminders are sent 24h and 1h before confirmed viewings. Two-way external calendar sync is
          Phase 2.
        </p>
      </Card>

      {/* reschedule modal */}
      <Modal
        open={rescheduleFor !== null}
        title="Propose a new slot"
        onClose={() => setRescheduleFor(null)}
      >
        <p className="mb-3 text-[13px] text-muted-foreground">
          Proposing an alternative time to{' '}
          <span className="font-medium text-foreground">{rescheduleFor?.buyer}</span> for{' '}
          <span className="font-medium text-foreground">{rescheduleFor?.property}</span>. The buyer
          accepts or declines your proposal.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select label="Day" value={proposedDay} onChange={(e) => setProposedDay(e.target.value)}>
            {DAY_OPTIONS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
          <Select label="Time range" value={proposedRange} onChange={(e) => setProposedRange(e.target.value)}>
            {RANGE_OPTIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Select>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button
            variant="ghost"
            className="px-4 py-2 text-[13px]"
            onClick={() => setRescheduleFor(null)}
          >
            Cancel
          </Button>
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={sendReschedule}>
            <CalendarClock className="h-4 w-4" />
            Send proposal
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
