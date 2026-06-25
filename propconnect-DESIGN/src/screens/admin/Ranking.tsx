import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Td, Tr } from '../../components/ui/Table'

/** US-17-1 Nightly FinalVisibilityScore · US-17-2 Weight configuration. Presentational only. */
export default function Ranking() {
  const [saved, setSaved] = useState(false)

  return (
    <AdminLayout
      active="ranking"
      title="Ranking & visibility weights"
      subtitle="Tune the component weights used by the nightly visibility score."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Component weights</h2>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Recency" defaultValue="40%" />
            <Input label="Engagement" defaultValue="30%" />
            <Input label="Verification" defaultValue="20%" />
            <Input label="Quality" defaultValue="10%" />
          </div>
          <Button className="mt-4" onClick={() => setSaved(true)}>
            Save weights
          </Button>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">How the nightly score works</h2>
          <div className="rounded-md bg-muted p-3 text-[13px] font-medium">
            FinalVisibilityScore = 0.4·Recency + 0.3·Engagement + 0.2·Verification + 0.1·Quality
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground">
            Computed each night for approved listings and <span className="font-medium text-foreground">capped at 0.85</span>.
            Recency resets to 1.0 at most once per 7 days (anti-gaming). Sold / Off-Market / Expired /
            Archived are excluded.
          </p>
          <h3 className="mb-2 mt-4 text-[13px] font-semibold">Verification multiplier</h3>
          <Table>
            <Tbody>
              <Tr>
                <Td className="text-muted-foreground">Platinum</Td>
                <Td className="text-right font-medium tabular-nums">1.0</Td>
              </Tr>
              <Tr>
                <Td className="text-muted-foreground">Gold</Td>
                <Td className="text-right font-medium tabular-nums">0.8</Td>
              </Tr>
              <Tr>
                <Td className="text-muted-foreground">Standard</Td>
                <Td className="text-right font-medium tabular-nums">0.5</Td>
              </Tr>
              <Tr>
                <Td className="text-muted-foreground">Unverified</Td>
                <Td className="text-right font-medium tabular-nums">0.2</Td>
              </Tr>
            </Tbody>
          </Table>
          <p className="mt-3 text-[12px] text-muted-foreground">−0.1 if inactive &gt; 30 days.</p>
        </Card>
      </div>

      <Modal open={saved} title="Saved" onClose={() => setSaved(false)}>
        <div className="space-y-3 text-[13px]">
          <p className="text-muted-foreground">
            Stored in <span className="font-medium text-foreground">ranking_config</span>, audit-logged.
            Takes effect at the <span className="font-medium text-foreground">next nightly run only</span> —
            today's scores are unaffected.
          </p>
          <Button className="w-full" onClick={() => setSaved(false)}>
            OK
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  )
}
