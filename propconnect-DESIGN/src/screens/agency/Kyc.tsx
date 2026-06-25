// US-3-2 Agency KYC & firm registration — corporate KYC (CAC, Director ID, TIN).
// Presentational only — props in, markup out. Local useState for the submit modal.
import { useState } from 'react'
import { Clock } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { UploadField } from '../../components/ui/UploadField'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agencyNav } from '../../lib/personaNav'

const USER = { name: 'Lekki Prime Realty', role: 'Agency Owner' }

export default function Kyc() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <DashboardLayout
      persona="Agency Owner"
      nav={agencyNav}
      active="kyc"
      user={USER}
      title="Agency KYC & firm registration"
      subtitle="Corporate verification for Lagos agencies — CAC, director ID and TIN."
    >
      <Card className="p-5">
        <h2 className="mb-4 text-[15px] font-semibold">Lagos Agency corporate KYC</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <UploadField label="CAC Certificate of Incorporation" required />
          <UploadField label="Director government-issued ID" required />
          <UploadField label="Office address proof" required />
          <Input
            label="TIN *"
            defaultValue="TIN-008812"
            hint="Tax Identification Number — verified against the firm's CAC record."
          />
          <UploadField label="Branding assets" optional />
        </div>
        <div className="mt-5">
          <Button variant="primary" onClick={() => setSubmitted(true)}>
            Submit firm for review
          </Button>
        </div>
      </Card>

      <Banner tone="muted" className="mt-4">
        Each agency has exactly one Agency Owner. Sub-agent invites and listing creation unlock only
        after approval.
      </Banner>

      <Modal open={submitted} title="Submitted" onClose={() => setSubmitted(false)}>
        <p className="text-[13.5px] text-secondary-foreground">
          Status{' '}
          <Badge variant="warning">
            <Clock className="h-3 w-3" />
            Pending Verification
          </Badge>
          . On approval you gain sub-agent management, listing creation and consolidated billing.
        </p>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={() => setSubmitted(false)}>
            OK
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
