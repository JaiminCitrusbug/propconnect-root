// US-6-1 Text & filter search · US-6-2 Map & radius
// Search properties. Presentational; local view toggle only (List/Grid/Map). No data fetching.
import { useState } from 'react'
import {
  AlertTriangle, Bath, Bed, LayoutGrid, List as ListIcon, Loader2, MapPin, Map as MapIcon, Ruler,
  SearchX,
} from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { EmptyState } from '../../components/ui/EmptyState'
import { Input } from '../../components/ui/Input'
import { SegmentedControl } from '../../components/ui/SegmentedControl'
import { Select } from '../../components/ui/Select'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

type ScreenState = 'results' | 'empty' | 'loading' | 'error'

interface Result {
  id: string
  title: string
  area: string
  price: string
  type: string
  beds: number
  baths: number
  size: string
  badge: BadgeVariant
  badgeLabel: string
}

const results: Result[] = [
  { id: 'PC-10482', title: '3-Bed Apt, Lekki Phase 1', area: 'Lekki Phase 1', price: '₦85,000,000', type: 'Apartment', beds: 3, baths: 2, size: '145 m²', badge: 'gold', badgeLabel: 'Gold' },
  { id: 'PC-10733', title: 'Detached Duplex, Ikoyi', area: 'Ikoyi', price: '₦220,000,000', type: 'Duplex', beds: 5, baths: 5, size: '420 m²', badge: 'platinum', badgeLabel: 'Platinum' },
  { id: 'PC-10911', title: '2-Bed Flat, Yaba', area: 'Yaba', price: '₦1,200,000/yr', type: 'Flat', beds: 2, baths: 1, size: '78 m²', badge: 'standard', badgeLabel: 'Standard' },
  { id: 'PC-11204', title: 'Penthouse, Victoria Island', area: 'Victoria Island', price: '₦310,000,000', type: 'Apartment', beds: 4, baths: 4, size: '260 m²', badge: 'gold', badgeLabel: 'Gold' },
]

const viewOptions = [
  { key: 'list', label: 'List', icon: <ListIcon className="h-3.5 w-3.5" /> },
  { key: 'grid', label: 'Grid', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { key: 'map', label: 'Map', icon: <MapIcon className="h-3.5 w-3.5" /> },
]

export default function Search({ state = 'results' }: { state?: ScreenState }) {
  const [view, setView] = useState('grid')

  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Search" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-4 text-[20px] font-bold">Search properties</h1>

        {/* filter bar */}
        <Card className="mb-4 bg-muted/40 p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Input label="Location" defaultValue="Lekki, Lagos" />
            <Input label="Price range (₦)" defaultValue="0 – 90,000,000" />
            <Select label="Type" defaultValue="Any">
              <option>Any</option>
              <option>Apartment</option>
              <option>Duplex</option>
              <option>Land</option>
            </Select>
            <Input label="Beds / Baths" defaultValue="3+ / 2+" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Checkbox label="Show verified only" />
            <Checkbox label="Show Gold/Platinum only" />
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <span className="text-[12.5px] text-muted-foreground">Sort:</span>
              <Select className="w-auto py-1.5" defaultValue="FinalVisibilityScore (default)">
                <option>FinalVisibilityScore (default)</option>
                <option>Newest</option>
                <option>Price ascending</option>
                <option>Price descending</option>
              </Select>
              <Button variant="primary" className="px-4 py-2">Apply</Button>
            </div>
          </div>
        </Card>

        {/* view toggle + ranking note */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <SegmentedControl options={viewOptions} active={view} onSelect={setView} />
          <span className="text-[12.5px] text-muted-foreground">
            Ranked by FinalVisibilityScore · switching view preserves filters
          </span>
        </div>

        {/* body by state */}
        {state === 'loading' && <LoadingBody />}
        {state === 'error' && (
          <EmptyState
            icon={<AlertTriangle className="h-7 w-7 text-destructive" />}
            title="Something went wrong"
            hint="We couldn't load results just now. Check your connection and try again."
            action={<Button variant="outline">Retry search</Button>}
          />
        )}
        {state === 'empty' && (
          <EmptyState
            icon={<SearchX className="h-7 w-7" />}
            title="No properties match your filters"
            hint="Try widening the price range, removing the verified-only filter, or searching a nearby area."
            action={<Button variant="outline">Clear filters</Button>}
          />
        )}
        {state === 'results' && (
          <>
            {view === 'grid' && <GridBody />}
            {view === 'list' && <ListBody />}
            {view === 'map' && <MapBody />}
          </>
        )}
      </main>
    </div>
  )
}

/* ---- results renderings (local; not system primitives) ---- */

function GridBody() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((r) => (
        <Card key={r.id} className="overflow-hidden">
          <div className="relative flex h-40 items-end bg-gradient-to-br from-muted to-secondary p-2">
            <span className="rounded-md border border-border bg-background/90 px-2 py-0.5 text-[11px]">
              {r.area}
            </span>
            <span className="absolute right-2 top-2">
              <Badge variant={r.badge}>{r.badgeLabel}</Badge>
            </span>
          </div>
          <div className="p-4">
            <div className="text-[14px] font-semibold">{r.title}</div>
            <div className="mt-0.5 text-[15px] font-bold tracking-tight">{r.price}</div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Bed className="h-3.5 w-3.5" />{r.beds}</span>
              <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{r.baths}</span>
              <span className="inline-flex items-center gap-1"><Ruler className="h-3.5 w-3.5" />{r.size}</span>
            </div>
            <Button variant="outline" className="mt-3 w-full px-3 py-2 text-[13px]">View listing</Button>
          </div>
        </Card>
      ))}
    </div>
  )
}

function ListBody() {
  return (
    <Table>
      <Thead>
        <Tr className="bg-muted/40">
          <Th>Property</Th>
          <Th>Type</Th>
          <Th>Beds / Baths</Th>
          <Th className="text-right">Price</Th>
          <Th>Tier</Th>
          <Th className="text-right">Action</Th>
        </Tr>
      </Thead>
      <Tbody>
        {results.map((r) => (
          <Tr key={r.id}>
            <Td>
              <div className="font-medium">{r.title}</div>
              <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {r.area}
              </div>
            </Td>
            <Td className="text-muted-foreground">{r.type}</Td>
            <Td className="tabular-nums">{r.beds} / {r.baths}</Td>
            <Td className="text-right font-semibold tabular-nums">{r.price}</Td>
            <Td><Badge variant={r.badge}>{r.badgeLabel}</Badge></Td>
            <Td className="text-right">
              <Button variant="ghost" className="px-2.5 py-1 text-[12px]">View</Button>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  )
}

function MapBody() {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="overflow-hidden lg:col-span-7">
        <div className="relative flex h-[420px] items-center justify-center bg-gradient-to-br from-muted to-secondary">
          <div className="flex flex-col items-center text-muted-foreground">
            <MapIcon className="h-9 w-9" />
            <span className="mt-2 text-[13px] font-medium">Map of Lekki, Lagos</span>
            <span className="text-[12px]">Pins ranked by FinalVisibilityScore</span>
          </div>
          <Button variant="ghost" className="absolute left-3 top-3 px-3 py-1.5 text-[12.5px]">
            <MapPin className="h-3.5 w-3.5" />
            Draw radius
          </Button>
        </div>
      </Card>
      <div className="space-y-3 lg:col-span-5">
        {results.map((r) => (
          <Card key={r.id} className="flex items-center justify-between gap-3 p-3">
            <div>
              <div className="text-[13.5px] font-semibold">{r.title}</div>
              <div className="text-[12.5px] text-muted-foreground">{r.price} · {r.area}</div>
            </div>
            <Badge variant={r.badge}>{r.badgeLabel}</Badge>
          </Card>
        ))}
      </div>
    </div>
  )
}

function LoadingBody() {
  return (
    <div>
      <div className="mb-4 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading results…
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="overflow-hidden">
            <div className="h-40 animate-pulse bg-gradient-to-br from-muted to-secondary" />
            <div className="space-y-2 p-4">
              <div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-3.5 w-1/2 animate-pulse rounded bg-muted" />
              <div className="h-8 w-full animate-pulse rounded bg-muted" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
