// US-7-3 Side-by-side comparison (up to 4; 5th blocked)
// Compare properties. Presentational; local state for the 4-listing limit notice only.
import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronRight, Info, Plus } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

const columns = ['Lekki 3-Bed', 'Ikoyi Duplex', 'Yaba 2-Bed']

const attributeRows: { label: string; values: ReactNode[] }[] = [
  { label: 'Price', values: ['₦85,000,000', '₦220,000,000', '₦1,200,000/yr'] },
  { label: 'Type', values: ['Apartment', 'Duplex', 'Flat'] },
  { label: 'Beds / Baths', values: ['3 / 2', '5 / 5', '2 / 1'] },
  { label: 'Size', values: ['145 m²', '420 m²', '78 m²'] },
  { label: 'Amenities', values: ['Borehole, gym', 'Pool, BQ, gym', 'Borehole'] },
  {
    label: 'Badge',
    values: (
      [
        ['gold', 'Gold'],
        ['platinum', 'Platinum'],
        ['standard', 'Standard'],
      ] as [BadgeVariant, string][]
    ).map(([variant, label]) => <Badge key={label} variant={variant}>{label}</Badge>),
  },
  { label: 'Location', values: ['Lekki Phase 1', 'Ikoyi', 'Yaba'] },
]

export default function Compare() {
  const [limitReached, setLimitReached] = useState(false)

  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Shortlist" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <nav className="mb-3 flex items-center gap-1 text-[12.5px] text-muted-foreground">
          <a className="cursor-pointer hover:text-primary">Shortlist</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">Compare</span>
        </nav>
        <h1 className="mb-4 text-[20px] font-bold">Compare properties</h1>

        {limitReached && (
          <Banner tone="info" icon={<Info className="h-4 w-4 text-primary" />} className="mb-4">
            <span className="font-semibold">Comparison is limited to four listings.</span> Remove one to add
            another.
          </Banner>
        )}

        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Attribute</Th>
              {columns.map((c) => (
                <Th key={c}>{c}</Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {attributeRows.map((row) => (
              <Tr key={row.label}>
                <Td className="font-medium text-muted-foreground">{row.label}</Td>
                {row.values.map((v, i) => (
                  <Td key={i}>{v}</Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>

        <div className="mt-4">
          <Button
            variant="outline"
            className="px-4 py-2 text-[13px]"
            onClick={() => setLimitReached(true)}
          >
            <Plus className="h-4 w-4" />
            Add 5th listing
          </Button>
        </div>
      </main>
    </div>
  )
}
