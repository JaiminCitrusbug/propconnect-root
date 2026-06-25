import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Select'
import { Input } from '../../components/ui/Input'
import { Checkbox } from '../../components/ui/Checkbox'
import { Banner } from '../../components/ui/Banner'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

// US-4-1 Editable field row. Each row is the configurable surface the read-only Templates.tsx lacks.
type FieldRow = {
  id: number
  label: string
  type: string
  required: boolean
  validation: string
  weight: string
}

const FIELD_TYPES = ['Text', 'Integer', 'Date', 'Document Upload', 'Checkbox', 'Dropdown']

// US-4-1 Seed an active 3-field template so the editor opens with real, balanced content (40 + 35 + 25 = 100%).
const SEED_ROWS: FieldRow[] = [
  {
    id: 1,
    label: 'Government ID',
    type: 'Document Upload',
    required: true,
    validation: 'PDF/JPG · ID required',
    weight: '40',
  },
  {
    id: 2,
    label: 'Proof of address',
    type: 'Document Upload',
    required: true,
    validation: '≤3 months',
    weight: '35',
  },
  {
    id: 3,
    label: 'Profile photo',
    type: 'Document Upload',
    required: true,
    validation: 'JPG/PNG',
    weight: '25',
  },
]

/** US-4-1 Create / configure a KYC template — the editable counterpart to the read-only Templates.tsx. Presentational only. */
export default function TemplateEditor() {
  const [rows, setRows] = useState<FieldRow[]>(SEED_ROWS)
  // US-4-1 Demo toggle: flip the live weight-sum indicator between a balanced (100%) and an unbalanced state.
  const [unbalanced, setUnbalanced] = useState(false)
  const [showActivate, setShowActivate] = useState(false)

  // US-4-1 Append a blank row the admin can fill in (local-only, no persistence).
  const addRow = () =>
    setRows((prev) => [
      ...prev,
      { id: Date.now(), label: '', type: 'Text', required: false, validation: '', weight: '' },
    ])

  const removeRow = (id: number) => setRows((prev) => prev.filter((r) => r.id !== id))

  const updateRow = (id: number, patch: Partial<FieldRow>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  // US-4-1 Live weight sum across all rows; the indicator below reacts to it (with a demo offset).
  const weightSum =
    rows.reduce((acc, r) => acc + (Number(r.weight) || 0), 0) + (unbalanced ? 2 : 0)
  const balanced = weightSum === 100
  const mandatoryCount = rows.filter((r) => r.required).length
  const canSave = balanced && mandatoryCount >= 1

  return (
    <AdminLayout
      active="templates"
      title="New / edit KYC template"
      subtitle="Configure role-region fields, types, validation and weights before activating a version."
      actions={
        <Button className="px-4 py-2" disabled={!canSave} onClick={() => setShowActivate(true)}>
          Save &amp; activate version
        </Button>
      }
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
          <Select label="Version label" className="w-44" defaultValue="v4 (draft)">
            <option>v4 (draft)</option>
            <option>v3 (active)</option>
            <option>v2 (archived)</option>
          </Select>
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold">Template fields</h2>
          <Button variant="outline" className="px-3 py-1.5 text-[13px]" onClick={addRow}>
            <Plus className="h-3.5 w-3.5" /> Add field
          </Button>
        </div>

        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Field label</Th>
              <Th>Type</Th>
              <Th>Required</Th>
              <Th>Validation / custom error</Th>
              <Th className="text-right">Weight %</Th>
              <Th className="text-right">Remove</Th>
            </Tr>
          </Thead>
          <Tbody>
            {rows.map((r) => (
              <Tr key={r.id}>
                <Td>
                  <Input
                    label=""
                    value={r.label}
                    placeholder="e.g. Business registration"
                    onChange={(e) => updateRow(r.id, { label: e.target.value })}
                  />
                </Td>
                <Td>
                  <Select
                    label=""
                    className="w-40"
                    value={r.type}
                    onChange={(e) => updateRow(r.id, { type: e.target.value })}
                  >
                    {FIELD_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </Select>
                </Td>
                <Td>
                  <span className="inline-flex">
                    <Checkbox
                      label=""
                      checked={r.required}
                      onChange={(e) => updateRow(r.id, { required: e.target.checked })}
                    />
                  </span>
                </Td>
                <Td>
                  <Input
                    label=""
                    value={r.validation}
                    placeholder="rule · custom error message"
                    onChange={(e) => updateRow(r.id, { validation: e.target.value })}
                  />
                </Td>
                <Td className="text-right">
                  <Input
                    label=""
                    className="w-20 text-right tabular-nums"
                    value={r.weight}
                    inputMode="numeric"
                    placeholder="0"
                    onChange={(e) => updateRow(r.id, { weight: e.target.value })}
                  />
                </Td>
                <Td className="text-right">
                  <Button
                    variant="ghost"
                    className="px-2.5 py-1 text-[12px]"
                    onClick={() => removeRow(r.id)}
                    aria-label={`Remove ${r.label || 'field'}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>

        {/* US-4-1 Live weight-sum indicator: danger when ≠100%, success when exactly 100%. */}
        <Banner tone={balanced ? 'success' : 'danger'} className="mt-3">
          <span className="font-semibold tabular-nums">Weight total: {weightSum}%.</span>{' '}
          {balanced
            ? `Valid — ${mandatoryCount} mandatory field${mandatoryCount === 1 ? '' : 's'}.`
            : 'Weights must sum to exactly 100% and require ≥1 mandatory field.'}
        </Banner>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button disabled={!canSave} onClick={() => setShowActivate(true)}>Save &amp; activate version</Button>
          <Button
            variant="ghost"
            className="px-3 py-2 text-[13px]"
            onClick={() => setUnbalanced((v) => !v)}
          >
            demo: toggle 100% / 102%
          </Button>
        </div>
      </Card>

      <Modal open={showActivate} title="Save & activate version" onClose={() => setShowActivate(false)}>
        <div className="space-y-3">
          <Input label="Grace period for affected users (required)" defaultValue="14 days" />
          <p className="text-[12px] text-muted-foreground">
            Structural changes (add / remove field, type or weight) create a new version automatically;
            label / error-only edits do not. Affected users are notified with the deadline.
          </p>
          <Button className="w-full" onClick={() => setShowActivate(false)}>
            Activate &amp; notify
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
