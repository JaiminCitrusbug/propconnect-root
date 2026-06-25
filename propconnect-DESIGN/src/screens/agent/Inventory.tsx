// US-12-4 Inventory management — create listings as personal or agency entity.
// Presentational only — props in, markup out. Local useState for the entity radio choice.
import { useState } from 'react'
import { ArrowRight, Building2, User } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { cn } from '../../lib/cn'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agentNav } from '../../lib/personaNav'

const USER = {
  name: 'Tunde Bakare',
  role: 'Agent',
  badge: { label: 'Verified', variant: 'success' as BadgeVariant },
}

export default function Inventory() {
  const [entity, setEntity] = useState<'agent' | 'agency'>('agent')

  return (
    <DashboardLayout
      persona="Agent"
      nav={agentNav}
      active="inventory"
      user={USER}
      title="Inventory management"
      subtitle="Create a new listing as your personal account or on behalf of your agency."
    >
      <Card className="p-5">
        <h2 className="mb-4 text-[15px] font-semibold">New listing — choose entity</h2>
        <div className="space-y-3">
          <label
            className={cn(
              'flex cursor-pointer items-start justify-between gap-3 rounded-md border p-4 transition',
              entity === 'agent' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/40',
            )}
          >
            <div className="flex items-start gap-3">
              <User className="mt-0.5 h-4 w-4 text-primary" />
              <div>
                <Checkbox
                  type="radio"
                  name="entity"
                  defaultChecked
                  onChange={() => setEntity('agent')}
                  label={<span className="font-medium">Personal account</span>}
                />
                <p className="mt-1 pl-6 text-[12.5px] text-muted-foreground">
                  → owner_entity_type = agent
                </p>
              </div>
            </div>
          </label>

          <label
            className={cn(
              'flex cursor-pointer items-start justify-between gap-3 rounded-md border p-4 transition',
              entity === 'agency' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/40',
            )}
          >
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 text-primary" />
              <div>
                <Checkbox
                  type="radio"
                  name="entity"
                  onChange={() => setEntity('agency')}
                  label={<span className="font-medium">Agency: Lekki Prime Realty</span>}
                />
                <p className="mt-1 pl-6 text-[12.5px] text-muted-foreground">
                  → owner_entity_type = agency
                </p>
              </div>
            </div>
          </label>
        </div>

        <Button variant="primary" className="mt-5">
          Start 5-step wizard
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Card>

      <Banner tone="muted" className="mt-4">
        Same wizard as sellers. Auto-publish &amp; duplicate detection apply per entity. (Bulk CSV,
        portfolio tags and multi-unit listings are Phase 2.)
      </Banner>
    </DashboardLayout>
  )
}
