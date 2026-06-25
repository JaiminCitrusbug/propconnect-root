import { ArrowUpRight, Building2, Clock, Flag, Users } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { KpiCard } from '../../components/ui/KpiCard'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'

/** US-19-1 Platform KPI Dashboard (statistics, revenue, freshness/visibility). Presentational only. */
export default function AdminDashboard() {
  return (
    <AdminLayout
      active="dashboard"
      title="Platform overview"
      subtitle="Monitor platform health, revenue and listing visibility."
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Users (all roles)" value="8,412" sub="Buyer · Seller · Agent · Agency" icon={<Users className="h-4 w-4" />} />
        <KpiCard label="Active listings" value="1,290" sub="currently live" icon={<Building2 className="h-4 w-4" />} />
        <KpiCard label="Pending moderation" value="37" sub="awaiting review" icon={<Clock className="h-4 w-4" />} />
        <KpiCard label="Flagged listings" value="11" sub="duplicate / reported" icon={<Flag className="h-4 w-4" />} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">Platform statistics</h2>
          <Table>
            <Tbody>
              <Tr><Td className="text-muted-foreground">Verified by tier</Td><Td className="text-right font-medium">Std 612 · Gold 188 · Plat 41</Td></Tr>
              <Tr><Td className="text-muted-foreground">Inquiry volume (7d)</Td><Td className="text-right font-medium">3,204</Td></Tr>
              <Tr><Td className="text-muted-foreground">Search → Message conversion</Td><Td className="text-right font-medium">6.8%</Td></Tr>
              <Tr><Td className="text-muted-foreground">Disputes (count / rate)</Td><Td className="text-right font-medium">23 · 0.9%</Td></Tr>
            </Tbody>
          </Table>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-[15px] font-semibold">
            Revenue breakdown <span className="text-[12px] font-normal text-muted-foreground">(Phase 1)</span>
          </h2>
          <Table>
            <Tbody>
              <Tr><Td className="text-muted-foreground">Featured listing fees</Td><Td className="text-right font-medium">₦1,420,000</Td></Tr>
              <Tr><Td className="text-muted-foreground">Verification upgrade fees</Td><Td className="text-right font-medium">₦2,910,000</Td></Tr>
              <Tr><Td className="text-muted-foreground">Additional slot fees</Td><Td className="text-right font-medium">₦388,000</Td></Tr>
              <Tr><Td className="font-medium">Total</Td><Td className="text-right font-semibold">₦4,718,000</Td></Tr>
            </Tbody>
          </Table>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[15px] font-semibold">Listing freshness &amp; visibility</h2>
            <p className="text-[12px] text-muted-foreground">
              Manual boost/suppress within ±0.10 of the computed score; applies at the next display cycle.
            </p>
          </div>
          <a className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium text-primary">
            Configure ranking weights <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Listing</Th>
              <Th>Freshness</Th>
              <Th>FinalVisibilityScore</Th>
              <Th className="text-right">Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            <Tr>
              <Td className="font-medium">Penthouse, VI</Td>
              <Td><Badge variant="success">Fresh</Badge></Td>
              <Td className="tabular-nums">0.81</Td>
              <Td className="text-right">
                <div className="inline-flex gap-1.5">
                  <Button variant="ghost" className="px-2.5 py-1 text-[12px]">Boost</Button>
                  <Button variant="ghost" className="px-2.5 py-1 text-[12px]">Suppress</Button>
                </div>
              </Td>
            </Tr>
            <Tr>
              <Td className="font-medium">Yaba 2-Bed</Td>
              <Td><Badge variant="warning">Stale</Badge></Td>
              <Td className="tabular-nums">0.42</Td>
              <Td className="text-right">
                <div className="inline-flex gap-1.5">
                  <Button variant="ghost" className="px-2.5 py-1 text-[12px]">Boost</Button>
                  <Button variant="ghost" className="px-2.5 py-1 text-[12px]">Suppress</Button>
                </div>
              </Td>
            </Tr>
          </Tbody>
        </Table>
      </Card>
    </AdminLayout>
  )
}
