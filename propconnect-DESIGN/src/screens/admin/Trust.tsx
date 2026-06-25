import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Banner } from '../../components/ui/Banner'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

const COMPONENTS = [
  { name: 'KYC', score: 92, weight: '25%' },
  { name: 'Behavior', score: 80, weight: '20%' },
  { name: 'Dispute', score: 74, weight: '20%' },
  { name: 'Listing quality', score: 68, weight: '15%' },
  { name: 'Engagement', score: 71, weight: '10%' },
  { name: 'Tenure', score: 60, weight: '5%' },
  { name: 'Graph trust', score: 88, weight: '5%' },
]

// US-15-1 Admin-configurable weights, defaulting to the live composite mix (sums to 100%).
const WEIGHTS = [
  { name: 'KYC', value: '25' },
  { name: 'Behavior', value: '20' },
  { name: 'Dispute', value: '20' },
  { name: 'Listing quality', value: '15' },
  { name: 'Engagement', value: '10' },
  { name: 'Tenure', value: '5' },
  { name: 'Graph trust', value: '5' },
]

/** US-15-1 Composite calc · US-15-2 Admin breakdown vs seller tier label. Presentational only. */
export default function Trust() {
  // US-15-1 Controls the admin-only "Configure weights" modal.
  const [configuring, setConfiguring] = useState(false)
  const [weights, setWeights] = useState(WEIGHTS)

  // US-15-1 Live sum so the admin can confirm the mix totals 100% before saving.
  const weightSum = weights.reduce((acc, w) => acc + (Number(w.value) || 0), 0)

  return (
    <AdminLayout
      active="trust"
      title="Trust Score DNA — Chinedu Eze"
      subtitle="Seven weighted components composite into one score; sellers see only the tier."
      actions={
        <Button variant="outline" className="px-3 py-1.5 text-[13px]" onClick={() => setConfiguring(true)}>
          <SlidersHorizontal className="h-3.5 w-3.5" /> Configure weights
        </Button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Seven components (admin view)</h2>
          <Table>
            <Thead>
              <Tr className="bg-muted/40">
                <Th>Component</Th>
                <Th className="text-right">Score</Th>
                <Th className="text-right">Weight</Th>
              </Tr>
            </Thead>
            <Tbody>
              {COMPONENTS.map((c) => (
                <Tr key={c.name}>
                  <Td className="font-medium">{c.name}</Td>
                  <Td className="text-right tabular-nums">{c.score}</Td>
                  <Td className="text-right tabular-nums text-muted-foreground">{c.weight}</Td>
                </Tr>
              ))}
              <Tr className="bg-muted/40">
                <Td className="font-semibold">Composite</Td>
                <Td className="text-right font-semibold tabular-nums">79</Td>
                <Td className="text-right">
                  <Badge variant="success">High</Badge>
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">What sellers see</h2>
          <div className="space-y-3 text-[13px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-muted-foreground">Trust Tier label:</span>
              <Badge variant="success">High ≥75</Badge>
              <Badge variant="warning">Medium 50–74</Badge>
              <Badge variant="danger">Low &lt;50</Badge>
            </div>
            <p className="text-muted-foreground">
              The component breakdown above is admin-only — sellers and agents see only the tier label.
            </p>
            <Table>
              <Tbody>
                <Tr>
                  <Td className="text-muted-foreground">DisputeScore</Td>
                  <Td className="text-right font-medium">starts 100 · min cap 20 · last 180 days</Td>
                </Tr>
                <Tr>
                  <Td className="text-muted-foreground">BehaviorScore</Td>
                  <Td className="text-right font-medium">events &gt; 90 days decay</Td>
                </Tr>
                <Tr>
                  <Td className="text-muted-foreground">GraphTrustScore</Td>
                  <Td className="text-right font-medium">non-editable · hidden from non-admins</Td>
                </Tr>
              </Tbody>
            </Table>
            <p className="text-[12px] text-muted-foreground">
              Weights are admin-configurable. The composite recalculates atomically when any sub-component
              changes.
            </p>
          </div>
        </Card>
      </div>

      {/* US-15-1 Admin-configurable component weights. */}
      <Modal open={configuring} title="Configure Trust Score weights" onClose={() => setConfiguring(false)}>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {weights.map((w, i) => (
              <Input
                key={w.name}
                label={`${w.name} %`}
                value={w.value}
                inputMode="numeric"
                className="tabular-nums"
                onChange={(e) =>
                  setWeights((prev) =>
                    prev.map((p, j) => (j === i ? { ...p, value: e.target.value } : p)),
                  )
                }
              />
            ))}
          </div>
          <Banner tone={weightSum === 100 ? 'success' : 'danger'}>
            <span className="font-semibold tabular-nums">Total: {weightSum}%.</span> Component weights
            must sum to exactly 100%.
          </Banner>
          <p className="text-[12px] text-muted-foreground">
            Changes take effect on the next recalculation and are audit-logged (admin, date, previous
            and new weights).
          </p>
          <Button className="w-full" onClick={() => setConfiguring(false)}>
            Save weights
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
