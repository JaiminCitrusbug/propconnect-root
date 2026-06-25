// US-7-2 Shortlist management (unlimited, persists across sessions)
// My shortlist. Presentational only. No data fetching, no business logic.
import { BookmarkX, GitCompareArrows } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

type ScreenState = 'list' | 'empty'

const rows = [
  { id: 'PC-10482', title: '3-Bed Apt, Lekki Phase 1', price: '₦85,000,000', status: 'Published', tone: 'success' as const, selected: true, available: true },
  { id: 'PC-10733', title: 'Detached Duplex, Ikoyi', price: '₦220,000,000', status: 'Published', tone: 'success' as const, selected: true, available: true },
  { id: 'PC-10911', title: '2-Bed Flat, Yaba', price: '₦1,200,000/yr', status: 'Sold — unavailable', tone: 'neutral' as const, selected: false, available: false },
]

export default function Shortlist({ state = 'list' }: { state?: ScreenState }) {
  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Shortlist" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-4 text-[20px] font-bold">My shortlist</h1>

        {state === 'empty' ? (
          <EmptyState
            icon={<BookmarkX className="h-7 w-7" />}
            title="You haven't shortlisted any properties yet."
            hint="Save properties from search to compare and track them here. Your shortlist persists across sessions."
            action={<Button variant="primary">Browse properties</Button>}
          />
        ) : (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <Button variant="primary" className="px-4 py-2 text-[13px]">
                <GitCompareArrows className="h-4 w-4" />
                Compare selected
              </Button>
              <span className="text-[12.5px] text-muted-foreground">
                Withdrawn / archived items keep a status indicator.
              </span>
            </div>

            <Table>
              <Thead>
                <Tr className="bg-muted/40">
                  <Th className="w-10">Select</Th>
                  <Th>Property</Th>
                  <Th className="text-right">Price</Th>
                  <Th>Status</Th>
                  <Th className="text-right">Action</Th>
                </Tr>
              </Thead>
              <Tbody>
                {rows.map((r) => (
                  <Tr key={r.id}>
                    <Td>
                      <input
                        type="checkbox"
                        defaultChecked={r.selected}
                        disabled={!r.available}
                        className="h-4 w-4 rounded accent-primary disabled:opacity-50"
                      />
                    </Td>
                    <Td className="font-medium">{r.title}</Td>
                    <Td className="text-right tabular-nums">{r.price}</Td>
                    <Td>
                      <Badge variant={r.tone}>
                        {r.tone === 'success' && <span className="h-1.5 w-1.5 rounded-full bg-success" />}
                        {r.status}
                      </Badge>
                    </Td>
                    <Td className="text-right">
                      <div className="inline-flex gap-1.5">
                        <Button variant="ghost" className="px-2.5 py-1 text-[12px]">View</Button>
                        <Button variant="ghost" className="px-2.5 py-1 text-[12px]">Remove</Button>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </>
        )}
      </main>
    </div>
  )
}
