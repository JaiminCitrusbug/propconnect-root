// US-3-1 Agent KYC submission — professional KYC (licence, BVN, headshot).
// Presentational only — props in, markup out. Local useState for the submit modal.
import { useState } from 'react'
import { Clock } from 'lucide-react'
import { Badge, type BadgeVariant } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { UploadField } from '../../components/ui/UploadField'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { agentNav } from '../../lib/personaNav'

const USER = {
  name: 'Tunde Bakare',
  role: 'Agent',
  badge: { label: 'Verified', variant: 'success' as BadgeVariant },
}

export default function Kyc() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <DashboardLayout
      persona="Agent"
      nav={agentNav}
      active="kyc"
      user={USER}
      title="Agent KYC submission"
      subtitle="Professional verification for Lagos agents — licence, business proof, BVN and headshot."
    >
      <Card className="p-5">
        <h2 className="mb-4 text-[15px] font-semibold">Lagos Agent KYC form</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <UploadField label="Government-issued ID" required />
          <UploadField label="Professional Licence / Registration Certificate" required />
          <UploadField label="Business proof" required />
          <UploadField label="Proof of address" required />
          <Input
            label="BVN *"
            defaultValue="221••••••89"
            hint="Bank Verification Number — stored encrypted in your KYC vault."
          />
          <UploadField label="Headshot" required />
        </div>
        <div className="mt-5">
          <Button variant="primary" onClick={() => setSubmitted(true)}>
            Submit
          </Button>
        </div>
      </Card>

      <Banner tone="muted" className="mt-4">
        KYC score &amp; grace-period logic are identical to the Seller KYC module. An Agent who also
        holds a Seller role keeps separate <span className="font-medium">kyc_agent</span> /{' '}
        <span className="font-medium">kyc_seller</span> profiles and independent badges.
      </Banner>

      <Modal open={submitted} title="Submitted" onClose={() => setSubmitted(false)}>
        <p className="text-[13.5px] text-secondary-foreground">
          Your submission enters the Pending Approvals queue with status{' '}
          <Badge variant="warning">
            <Clock className="h-3 w-3" />
            Pending Verification
          </Badge>
          . Listing access is granted only after admin approval.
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
