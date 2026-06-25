// US-6-3 Saved searches · US-7-2 Shortlist · US-9-1 Appointments
// Buyer dashboard. Presentational only — props in, markup out. No data fetching, no business logic.
import {
  ArrowRight, Bell, BookmarkCheck, CalendarClock, MessageSquare, Play, Search as SearchIcon, Trash2,
} from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { StatTile } from '../../components/ui/StatTile'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

const savedSearches = [
  'Lekki · 3-bed · ≤ ₦90M',
  'Yaba · 2-bed · rent',
  'Ikoyi · duplex · verified only',
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Search" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-1 text-[20px] font-bold">Welcome back, Adaeze</h1>
        <p className="mb-4 text-[13px] text-muted-foreground">
          Your shortlist, saved searches and upcoming viewings at a glance.
        </p>

        {/* summary tiles */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile icon={<BookmarkCheck className="h-4 w-4" />} value="12" label="Shortlisted" />
          <StatTile icon={<SearchIcon className="h-4 w-4" />} value="3" label="Saved searches" />
          <StatTile icon={<MessageSquare className="h-4 w-4" />} value="2" label="Active threads" />
          <StatTile icon={<CalendarClock className="h-4 w-4" />} value="1" label="Upcoming viewing" />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {/* saved searches & alerts */}
          <Card className="p-5">
            <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
              <h2 className="text-[15px] font-semibold">Saved searches &amp; alerts</h2>
              <Button variant="outline" className="px-3 py-1.5 text-[13px]">
                <SearchIcon className="h-3.5 w-3.5" />
                New search
              </Button>
            </div>
            <p className="mb-3 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <Bell className="h-3.5 w-3.5" />
              Stored as pill toggles. Alert fires when a new matching listing is published.
            </p>
            <div className="space-y-2">
              {savedSearches.map((s) => (
                <div
                  key={s}
                  className="flex items-center justify-between gap-3 rounded-md bg-muted px-3 py-2.5 text-[13px]"
                >
                  <span className="font-medium">{s}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <button className="inline-flex items-center gap-1 text-[12.5px] font-medium text-primary hover:underline">
                      <Play className="h-3.5 w-3.5" />
                      Run
                    </button>
                    <span className="text-border">·</span>
                    <button className="inline-flex items-center gap-1 text-[12.5px] text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* messages & appointments */}
          <Card className="p-5">
            <h2 className="mb-3 text-[15px] font-semibold">Messages &amp; appointments</h2>
            <Table>
              <Thead>
                <Tr className="bg-muted/40">
                  <Th>Property</Th>
                  <Th>Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                <Tr>
                  <Td className="font-medium">3-Bed Apt, Lekki Phase 1</Td>
                  <Td>
                    <Badge variant="success">
                      <CalendarClock className="h-3 w-3" />
                      Viewing confirmed · 24 Jun, 14:00
                    </Badge>
                  </Td>
                </Tr>
                <Tr>
                  <Td className="font-medium">Detached Duplex, Ikoyi</Td>
                  <Td>
                    <Badge variant="warning">Awaiting reply</Badge>
                  </Td>
                </Tr>
              </Tbody>
            </Table>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="outline" className="px-3 py-1.5 text-[13px]">
                <CalendarClock className="h-3.5 w-3.5" />
                View appointments
              </Button>
              <Button variant="outline" className="px-3 py-1.5 text-[13px]">
                <MessageSquare className="h-3.5 w-3.5" />
                Open messages
              </Button>
            </div>
          </Card>
        </div>

        {/* shortlist summary */}
        <Card className="mt-4 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="text-[15px] font-semibold">Shortlist (12)</h2>
            <p className="text-[12.5px] text-muted-foreground">
              Saved properties persist across sessions. Open to manage, or compare up to four side by side.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" className="px-4 py-2 text-[13px]">
              Open shortlist
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button variant="outline" className="px-4 py-2 text-[13px]">
              Compare
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
