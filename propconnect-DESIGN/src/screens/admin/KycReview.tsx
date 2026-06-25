import { useState } from 'react'
import { FileText } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'
import { Checkbox } from '../../components/ui/Checkbox'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

const DOCS = [
  { field: 'Government ID', file: 'national-id.pdf', ok: true },
  { field: 'Proof of address', file: 'utility-bill.pdf', ok: false },
  { field: 'Profile photo', file: 'headshot.jpg', ok: true },
]

type Dialog = 'approve' | 'reject' | 'resubmit' | null
type Doc = (typeof DOCS)[number]

/** US-13-4 KYC document review & badge assignment. Presentational only. */
export default function KycReview() {
  const [dialog, setDialog] = useState<Dialog>(null)
  // US-13-4 Admin must be able to view each uploaded document — holds the doc opened in the viewer.
  const [viewing, setViewing] = useState<Doc | null>(null)
  const close = () => setDialog(null)

  return (
    <AdminLayout
      active="kyc"
      title="Review submission — Adaeze Okonkwo (Seller · Lagos)"
      subtitle="Verify each document field, then assign a badge tier or request changes."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Documents per field</h2>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Field</Th>
                <Th>Document</Th>
                <Th className="text-right">OK?</Th>
              </Tr>
            </Thead>
            <Tbody>
              {DOCS.map((d) => (
                <Tr key={d.field}>
                  <Td className="font-medium">{d.field}</Td>
                  <Td>
                    {/* US-13-4 Filename is a clickable "View" affordance opening the document viewer. */}
                    <button
                      type="button"
                      onClick={() => setViewing(d)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary underline-offset-2 hover:underline"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {d.file}
                    </button>
                  </Td>
                  <Td className="text-right">
                    <span className="inline-flex justify-end">
                      <Checkbox label="" defaultChecked={d.ok} />
                    </span>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          <p className="mt-3 text-[12px] text-muted-foreground">
            Prior verification history is shown alongside each submission.
          </p>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Decision</h2>
          <Select label="Badge tier" defaultValue="Standard">
            <option>Standard</option>
            <option>Gold</option>
            <option>Platinum</option>
          </Select>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => setDialog('approve')}>Approve</Button>
            <Button variant="outline" onClick={() => setDialog('reject')}>
              Reject
            </Button>
            <Button variant="ghost" onClick={() => setDialog('resubmit')}>
              Request re-submission
            </Button>
          </div>
        </Card>
      </div>

      {/* US-13-4 Document viewer: header (filename + field) + placeholder preview + Close. */}
      <Modal
        open={!!viewing}
        title={viewing ? viewing.file : ''}
        onClose={() => setViewing(null)}
      >
        {viewing && (
          <div className="space-y-3">
            <p className="text-[12px] text-muted-foreground">Field: {viewing.field}</p>
            <div className="flex h-56 flex-col items-center justify-center gap-2 rounded-lg border border-border bg-gradient-to-br from-muted to-secondary text-muted-foreground">
              <FileText className="h-7 w-7" />
              <span className="text-[13px] font-medium">Document preview</span>
            </div>
            <Button className="w-full" onClick={() => setViewing(null)}>
              Close
            </Button>
          </div>
        )}
      </Modal>

      <Modal open={dialog === 'approve'} title="Approve submission" onClose={close}>
        <div className="space-y-3 text-[13px]">
          <p className="flex flex-wrap items-center gap-1.5">
            Status <Badge variant="success">Verified</Badge> · Standard badge assigned · listing access
            granted · applicant notified.
          </p>
          <p className="text-muted-foreground">
            Logged: user, role, badge, admin, date and criteria.
          </p>
          <Button className="w-full" onClick={close}>
            OK
          </Button>
        </div>
      </Modal>

      <Modal open={dialog === 'reject'} title="Reject submission" onClose={close}>
        <div className="space-y-3">
          <Input
            label="Field-level reason code (≥1 required)"
            defaultValue="DOC-02 · proof of address illegible"
          />
          <Textarea
            label="Resubmission instructions"
            rows={2}
            defaultValue="Re-upload a clear utility bill dated within 3 months."
          />
          <Button className="w-full" onClick={close}>
            Send rejection
          </Button>
        </div>
      </Modal>

      <Modal open={dialog === 'resubmit'} title="Request re-submission" onClose={close}>
        <div className="space-y-3 text-[13px]">
          <p className="flex flex-wrap items-center gap-1.5">
            Flag specific documents → status <Badge variant="warning">Action Needed</Badge>, highlighted in
            the applicant's vault.
          </p>
          <Button className="w-full" onClick={close}>
            Flag &amp; request
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
