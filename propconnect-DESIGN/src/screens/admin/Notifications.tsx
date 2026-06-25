import { Check, Minus } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

type Cell = 'yes' | 'no' | string

const ON = <Check className="mx-auto h-4 w-4 text-success" />
const OFF = <Minus className="mx-auto h-4 w-4 text-muted-foreground" />

function renderCell(cell: Cell) {
  if (cell === 'yes') return ON
  if (cell === 'no') return OFF
  return <span className="block text-center text-[12px] text-muted-foreground">{cell}</span>
}

const EVENTS: { event: string; inApp: Cell; email: Cell; sms: Cell }[] = [
  { event: 'New inquiry / lead', inApp: 'yes', email: 'yes', sms: 'no' },
  { event: 'Listing approved / rejected', inApp: 'yes', email: 'yes', sms: 'no' },
  { event: 'Viewing confirmed / reminders', inApp: 'yes', email: 'yes', sms: 'opt-in (24h, 1h)' },
  { event: 'Payment receipt', inApp: 'yes', email: '✓ (transactional)', sms: 'no' },
  { event: 'KYC status / template update', inApp: 'yes', email: '✓ + grace deadline', sms: 'no' },
  { event: 'OTP at registration', inApp: 'no', email: 'no', sms: '✓ (mandatory for phone)' },
]

/** US-18-1 In-app & email · US-18-2 SMS (OTP & viewing reminders). Presentational only. */
export default function Notifications() {
  return (
    <AdminLayout
      active="notifications"
      title="Notifications"
      subtitle="Channel matrix per event, plus delivery rules."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Channels &amp; events</h2>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Event</Th>
                <Th className="text-center">In-app</Th>
                <Th className="text-center">Email</Th>
                <Th className="text-center">SMS</Th>
              </Tr>
            </Thead>
            <Tbody>
              {EVENTS.map((e) => (
                <Tr key={e.event}>
                  <Td className="font-medium">{e.event}</Td>
                  <Td>{renderCell(e.inApp)}</Td>
                  <Td>{renderCell(e.email)}</Td>
                  <Td>{renderCell(e.sms)}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Rules</h2>
          <div className="space-y-3 text-[13px]">
            <p>
              Transactional emails (receipts, viewing confirmations) are always delivered even if the user
              opted out of digests.
            </p>
            <p>
              New-matching-listing digests and SMS viewing reminders are opt-in. Push notifications are
              Phase 2.
            </p>
            <p className="text-[12px] text-muted-foreground">
              Open items (BA): email provider (SendGrid or equivalent) and SMS gateway (Termii or Twilio) to
              be confirmed before build.
            </p>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}
