// US-11-3 — Per-listing performance analytics. Presentational only.
import { Bookmark, Clock, Eye, MessageSquare } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Card } from '../../components/ui/Card'
import { StatTile } from '../../components/ui/StatTile'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

export default function Analytics() {
  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="analytics"
      user={USER}
      title="Per-listing analytics — 3-Bed Apt, Lekki Phase 1"
      subtitle="Performance metrics for this listing."
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon={<Eye className="h-4 w-4" />} value="312" label="Unique views" />
        <StatTile icon={<MessageSquare className="h-4 w-4" />} value="18" label="Inquiries" />
        <StatTile icon={<Clock className="h-4 w-4" />} value="~3h" label="Avg response" />
        <StatTile icon={<Bookmark className="h-4 w-4" />} value="27" label="Saves" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Status &amp; age</h2>
          <dl className="space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Verification</dt>
              <dd><Badge variant="success">Verified</Badge></dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Listing age</dt>
              <dd className="font-medium">22 days</dd>
            </div>
          </dl>
        </Card>

        <Banner tone="muted" className="h-fit">
          Self-views and repeated IPs are excluded from unique views. Conversion rates, lead-source
          splits and feedback scores are Phase 2 (not in scope).
        </Banner>
      </div>
    </DashboardLayout>
  )
}
