import { useState } from 'react'
import { ImageIcon, ShieldAlert } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import type { BadgeVariant } from '../../components/ui/Badge'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

type Row = {
  listing: string
  reason: string
  status: string
  tone: BadgeVariant
  // US-14-1 Buyer-facing fields surfaced in the Preview modal.
  price: string
  type: string
  beds: number
  baths: number
  size: string
}

const ROWS: Row[] = [
  {
    listing: 'Penthouse, VI',
    reason: 'Pending review',
    status: 'Pending',
    tone: 'warning',
    price: '₦185,000,000',
    type: 'For sale · Apartment',
    beds: 3,
    baths: 3,
    size: '240 m²',
  },
  {
    listing: 'Detached Duplex, Ikoyi',
    reason: 'Duplicate match (geo 30m, size 4%)',
    status: 'Flagged',
    tone: 'danger',
    price: '₦320,000,000',
    type: 'For sale · Duplex',
    beds: 5,
    baths: 5,
    size: '410 m²',
  },
  {
    listing: '2-Bed Flat, Yaba',
    reason: 'Buyer-reported',
    status: 'Re-entered queue',
    tone: 'neutral',
    price: '₦1,800,000 / yr',
    type: 'For rent · Flat',
    beds: 2,
    baths: 2,
    size: '95 m²',
  },
]

/** US-14-1 Review queue & actions · US-14-2 Super-Admin hard delete / minor edit. Presentational only. */
export default function Moderation() {
  const [active, setActive] = useState<Row | null>(null)
  const [superAdmin, setSuperAdmin] = useState(false)
  // US-14-1 Holds the listing shown in the buyer-facing preview modal.
  const [preview, setPreview] = useState<Row | null>(null)

  return (
    <AdminLayout
      active="moderation"
      title="Listing moderation"
      subtitle="Review the queue, act on flagged and reported listings."
    >
      <Table>
        <Thead>
          <Tr className="bg-muted/40">
            <Th>Listing</Th>
            <Th>Reason in queue</Th>
            <Th>Status</Th>
            <Th className="text-right">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {ROWS.map((r) => (
            <Tr key={r.listing}>
              <Td className="font-medium">{r.listing}</Td>
              <Td className="text-muted-foreground">{r.reason}</Td>
              <Td>
                <Badge variant={r.tone}>{r.status}</Badge>
              </Td>
              <Td className="text-right">
                <Button variant="ghost" className="px-2.5 py-1 text-[12px]" onClick={() => setActive(r)}>
                  Actions
                </Button>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Banner tone="muted" className="mt-4">
        Content checks: image quality · prohibited terms · duplicate result · price anomaly. Reported or
        flagged listings always re-enter the queue, even if they met auto-publish criteria.
      </Banner>

      <Banner tone="info" className="mt-3">
        <span className="font-semibold">Super-Admin only.</span> Hard delete requires a mandatory reason
        code and is permanently audit-logged; minor edits (typo / spacing) go via preview and are logged
        with a diff. Material changes (price, specs, media, docs) are blocked and routed to Request Edit,
        regardless of role.{' '}
        <button
          className="font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => setSuperAdmin(true)}
        >
          Hard delete / minor edit →
        </button>
      </Banner>

      <Modal open={!!active} title={active ? `Actions — ${active.listing}` : ''} onClose={() => setActive(null)}>
        {active && (
          <div className="space-y-3">
            <Select label="Reject reason code" defaultValue="MOD-03 · prohibited terms">
              <option>MOD-03 · prohibited terms</option>
              <option>MOD-05 · duplicate listing</option>
              <option>MOD-08 · price anomaly</option>
            </Select>
            <div className="grid grid-cols-2 gap-2">
              {/* US-14-1 Open the buyer-facing preview for the selected listing. */}
              <Button variant="ghost" onClick={() => setPreview(active)}>
                Preview
              </Button>
              <Button onClick={() => setActive(null)}>Approve</Button>
              <Button variant="outline" onClick={() => setActive(null)}>
                Reject
              </Button>
              <Button variant="ghost" onClick={() => setActive(null)}>
                Request edit → Draft
              </Button>
              <Button variant="ghost" onClick={() => setActive(null)}>
                {active.status === 'Flagged' ? 'Unflag' : 'Flag'}
              </Button>
              <Button variant="ghost" onClick={() => setActive(null)}>
                Soft delete
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* US-14-1 Buyer-facing listing preview for the selected listing. */}
      <Modal
        open={!!preview}
        title={preview ? `Preview — ${preview.listing}` : ''}
        onClose={() => setPreview(null)}
      >
        {preview && (
          <div className="space-y-3">
            <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-border bg-gradient-to-br from-muted to-secondary text-muted-foreground">
              <ImageIcon className="h-7 w-7" />
              <span className="text-[13px] font-medium">Listing media</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[15px] font-semibold">{preview.listing}</h4>
              <Badge variant={preview.tone}>{preview.status}</Badge>
            </div>
            <p className="text-[18px] font-bold text-primary tabular-nums">{preview.price}</p>
            <p className="text-[13px] text-muted-foreground">{preview.type}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
              <span><span className="font-medium tabular-nums">{preview.beds}</span> beds</span>
              <span><span className="font-medium tabular-nums">{preview.baths}</span> baths</span>
              <span><span className="font-medium tabular-nums">{preview.size}</span></span>
            </div>
            <p className="text-[12px] text-muted-foreground">This is the buyer-facing preview.</p>
            <Button className="w-full" onClick={() => setPreview(null)}>
              Close preview
            </Button>
          </div>
        )}
      </Modal>

      <Modal open={superAdmin} title="Super-Admin actions" onClose={() => setSuperAdmin(false)}>
        <div className="space-y-3 text-[13px]">
          <Banner tone="danger" icon={<ShieldAlert className="h-4 w-4" />}>
            Hard delete requires a mandatory reason code and is permanently audit-logged.
          </Banner>
          <p className="text-muted-foreground">
            Minor edit (typo / spacing) via preview, logged with diff. Material changes (price, specs,
            media, docs) are blocked → routed to Request Edit, regardless of role.
          </p>
          <Select label="Hard delete reason code" defaultValue="HARD-01 · confirmed fraud">
            <option>HARD-01 · confirmed fraud</option>
            <option>HARD-02 · legal takedown</option>
            <option>HARD-04 · duplicate of removed listing</option>
          </Select>
          <Button className="w-full" onClick={() => setSuperAdmin(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
