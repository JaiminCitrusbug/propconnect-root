import { useState } from 'react'
import { Filter } from 'lucide-react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Banner } from '../../components/ui/Banner'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Th, Thead, Td, Tr } from '../../components/ui/Table'
import { StatTile } from '../../components/ui/StatTile'

type Row = {
  name: string
  role: string
  status: 'Active' | 'Suspended'
  kyc: string
  tier?: 'gold'
}

const USERS: Row[] = [
  { name: 'Chinedu Eze', role: 'Seller', status: 'Active', kyc: 'Verified', tier: 'gold' },
  { name: 'Tunde Bakare', role: 'Agent', status: 'Active', kyc: 'Verified' },
  { name: 'Sodiq Bello', role: 'Seller', status: 'Suspended', kyc: 'Verified' },
]

/** US-13-2 User management — filter, profile, suspend/reactivate. Presentational only. */
export default function Users() {
  const [profile, setProfile] = useState<Row | null>(null)

  return (
    <AdminLayout
      active="users"
      title="User management"
      subtitle="Filter accounts, open profiles, suspend or reactivate with a reason code."
    >
      <Card className="p-4">
        <div className="flex flex-wrap items-end gap-3">
          <Select label="Role" className="w-44" defaultValue="All">
            <option>All</option>
            <option>Buyer</option>
            <option>Seller</option>
            <option>Agent</option>
            <option>Agency</option>
          </Select>
          <Select label="Status" className="w-44" defaultValue="All">
            <option>All</option>
            <option>Active</option>
            <option>Suspended</option>
            <option>Pending</option>
          </Select>
          <Input label="Registered after…" className="w-48" defaultValue="01 Jan 2026" />
          <Button className="px-4 py-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </Card>

      <Table className="mt-4">
        <Thead>
          <Tr className="bg-muted/40">
            <Th>User</Th>
            <Th>Role</Th>
            <Th>Status</Th>
            <Th>KYC</Th>
            <Th className="text-right">Action</Th>
          </Tr>
        </Thead>
        <Tbody>
          {USERS.map((u) => (
            <Tr key={u.name}>
              <Td className="font-medium">{u.name}</Td>
              <Td className="text-muted-foreground">{u.role}</Td>
              <Td>
                <Badge variant={u.status === 'Active' ? 'success' : 'danger'}>{u.status}</Badge>
              </Td>
              <Td>
                <div className="inline-flex flex-wrap items-center gap-1.5">
                  <Badge variant="success">Verified</Badge>
                  {u.tier === 'gold' && <Badge variant="gold">Gold</Badge>}
                </div>
              </Td>
              <Td className="text-right">
                <Button variant="ghost" className="px-2.5 py-1 text-[12px]" onClick={() => setProfile(u)}>
                  Profile
                </Button>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Banner tone="muted" className="mt-4">
        Suspending hides a seller's listings from buyers and blocks login; all status changes are logged
        with a reason code.
      </Banner>

      <Modal open={!!profile} title={profile ? `Profile — ${profile.name}` : ''} onClose={() => setProfile(null)}>
        {profile && (
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
              <span className="font-medium text-foreground">{profile.role}</span>
              <span>·</span>
              <Badge variant="success">KYC Verified</Badge>
              <Badge variant={profile.tier === 'gold' ? 'gold' : 'standard'}>
                {profile.tier === 'gold' ? 'Gold' : 'Standard'}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <StatTile value="4" label="Listings" />
              <StatTile value="₦35,000" label="Payments" />
              <StatTile value="0" label="Disputes" />
            </div>

            <Table className="mt-3">
              <Tbody>
                <Tr>
                  <Td className="text-muted-foreground">Trust Score</Td>
                  <Td className="text-right font-medium">
                    <span className="tabular-nums">79</span> <Badge variant="success">High</Badge>
                  </Td>
                </Tr>
              </Tbody>
            </Table>

            {profile.status === 'Active' ? (
              <div className="mt-4">
                <Select label="Suspension reason code" defaultValue="ACCT-04 · duplicate listings">
                  <option>ACCT-04 · duplicate listings</option>
                  <option>ACCT-07 · buyer-reported conduct</option>
                  <option>ACCT-11 · failed re-verification</option>
                </Select>
                <Button className="mt-3 w-full" onClick={() => setProfile(null)}>
                  Suspend account
                </Button>
              </div>
            ) : (
              <Button className="mt-4 w-full" onClick={() => setProfile(null)}>
                Reactivate account
              </Button>
            )}

            <p className="mt-3 text-[12px] text-muted-foreground">
              Suspending hides listings, blocks login, and is logged with the reason code above.
            </p>
          </div>
        )}
      </Modal>
    </AdminLayout>
  )
}
