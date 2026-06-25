import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import { Input } from '../../components/ui/Input'
import { Banner } from '../../components/ui/Banner'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

const FIELDS = [
  { field: 'Government ID', type: 'Document', req: 'Yes', validation: 'PDF/JPG · "ID required"', weight: '40%' },
  {
    field: 'Proof of address',
    type: 'Document',
    req: 'Yes',
    validation: '≤ 3 months · "Address required"',
    weight: '35%',
  },
  { field: 'Profile photo', type: 'Document', req: 'Yes', validation: 'JPG/PNG', weight: '25%' },
]

type Dialog = 'deactivate' | 'activate' | null

/** US-4-1 Create/activate/deactivate · US-4-2 Versioning · US-4-3 Grace enforcement. Presentational only. */
export default function Templates() {
  const [dialog, setDialog] = useState<Dialog>(null)
  const [showError, setShowError] = useState(false)
  const close = () => setDialog(null)

  return (
    <AdminLayout
      active="templates"
      title="KYC template configuration"
      subtitle="Create, version and activate role-region templates with grace enforcement."
    >
      <Card className="p-4">
        <div className="flex flex-wrap items-end gap-3">
          <Select label="Role" className="w-44" defaultValue="Seller">
            <option>Seller</option>
            <option>Agent</option>
            <option>Agency</option>
          </Select>
          <Select label="Country" className="w-44" defaultValue="Nigeria">
            <option>Nigeria</option>
          </Select>
          <Select label="State" className="w-44" defaultValue="Lagos">
            <option>Lagos</option>
            <option>Country-level</option>
          </Select>
          <Button className="px-4 py-2">Load / new template</Button>
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold">
            Lagos · Seller · v3 <Badge variant="success">Active</Badge>
          </h2>
          <Button variant="outline" className="px-3 py-1.5 text-[13px]" onClick={() => setDialog('deactivate')}>
            Deactivate
          </Button>
        </div>

        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Field</Th>
              <Th>Type</Th>
              <Th>Req?</Th>
              <Th>Validation / error</Th>
              <Th className="text-right">Weight</Th>
            </Tr>
          </Thead>
          <Tbody>
            {FIELDS.map((f) => (
              <Tr key={f.field}>
                <Td className="font-medium">{f.field}</Td>
                <Td className="text-muted-foreground">{f.type}</Td>
                <Td className="text-muted-foreground">{f.req}</Td>
                <Td className="text-muted-foreground">{f.validation}</Td>
                <Td className="text-right tabular-nums">{f.weight}</Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-medium italic">Total</Td>
              <Td className="text-muted-foreground">—</Td>
              <Td className="text-muted-foreground">—</Td>
              <Td className="text-muted-foreground">—</Td>
              <Td className="text-right font-semibold tabular-nums">100%</Td>
            </Tr>
          </Tbody>
        </Table>

        {showError && (
          <Banner tone="danger" className="mt-3">
            Weights must sum to exactly 100% · at least one mandatory field required.
          </Banner>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button onClick={() => setDialog('activate')}>Save &amp; activate version</Button>
          <Button variant="ghost" className="px-3 py-2 text-[13px]" onClick={() => setShowError((v) => !v)}>
            demo: 98% / 102% blocked
          </Button>
        </div>
      </Card>

      <Banner tone="muted" className="mt-4">
        <span className="font-semibold">Grace enforcement (US-4-3):</span> a daily job scores unsubmitted
        mandatory fields as 0.0 only after the deadline passes. During an active grace period, KYC &amp;
        composite Trust scores are protected (unchanged). City-level templates are Phase 2.
      </Banner>

      <Modal open={dialog === 'deactivate'} title="Deactivate template" onClose={close}>
        <div className="space-y-3 text-[13px]">
          <p className="text-muted-foreground">
            Marks inactive: no new onboarding for this role-region; the region is hidden from new users'
            dropdown. In-progress Draft / Pending submissions may still complete.
          </p>
          <Button className="w-full" onClick={close}>
            Confirm deactivate
          </Button>
        </div>
      </Modal>

      <Modal open={dialog === 'activate'} title="Activate version" onClose={close}>
        <div className="space-y-3">
          <Input label="Grace period for affected users (required)" defaultValue="14 days" />
          <p className="text-[12px] text-muted-foreground">
            Structural changes create a new version automatically; label / error-only edits do not. Affected
            users are notified with the deadline.
          </p>
          <Button className="w-full" onClick={close}>
            Activate &amp; notify
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
