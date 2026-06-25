import { AdminLayout } from '../../components/layout/AdminLayout'
import { Button } from '../../components/ui/Button'
import { Banner } from '../../components/ui/Banner'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

const QUEUE = [
  { submitted: '18 Jun, 09:12', applicant: 'Adaeze Okonkwo', role: 'Seller', region: 'Lagos' },
  { submitted: '18 Jun, 14:40', applicant: 'Lekki Prime Realty', role: 'Agency', region: 'Lagos' },
  { submitted: '19 Jun, 08:05', applicant: 'Emeka Nwosu', role: 'Agent', region: 'Lagos' },
]

/** US-13-3 KYC pending approvals — one shared queue, sorted oldest-first. Presentational only. */
export default function KycQueue() {
  return (
    <AdminLayout
      active="kyc"
      title="KYC pending approvals"
      subtitle="One shared queue across all roles, sorted oldest-first."
    >
      <Table>
        <Thead>
          <Tr className="bg-muted/40">
            <Th>Submitted</Th>
            <Th>Applicant</Th>
            <Th>Role</Th>
            <Th>Region</Th>
            <Th className="text-right">Action</Th>
          </Tr>
        </Thead>
        <Tbody>
          {QUEUE.map((row) => (
            <Tr key={row.applicant}>
              <Td className="tabular-nums text-muted-foreground">{row.submitted}</Td>
              <Td className="font-medium">{row.applicant}</Td>
              <Td className="text-muted-foreground">{row.role}</Td>
              <Td className="text-muted-foreground">{row.region}</Td>
              <Td className="text-right">
                <Button variant="ghost" className="px-2.5 py-1 text-[12px]">
                  Review
                </Button>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Banner tone="muted" className="mt-4">
        All roles share this queue. Open item: the 24h review SLA depends on who staffs the queue — BA to
        confirm.
      </Banner>
    </AdminLayout>
  )
}
