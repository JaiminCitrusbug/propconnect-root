// US-2-1 Region template · US-2-2 Upload & save · US-2-3 Submit & track · US-2-4 Grace.
// Seller KYC onboarding — interactive stepper (Region → Documents → Submit → Status). Presentational.
import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Select } from '../../components/ui/Select'
import { Stepper } from '../../components/ui/Stepper'
import { UploadField } from '../../components/ui/UploadField'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }
const STEPS = ['Region', 'Documents', 'Submit', 'Status']

const OUTCOMES = {
  pending: '[Pending Verification]',
  approved: '[Verified] — Standard badge assigned, listing access granted',
  rejected: '[Rejected] — proof of address illegible (code DOC-02); see resubmission steps',
  action: '[Action Needed] — re-upload ownership document (flagged in vault)',
} as const

export default function Kyc() {
  const [current, setCurrent] = useState(0)
  const [saved, setSaved] = useState(false)
  const [status, setStatus] = useState<keyof typeof OUTCOMES>('pending')

  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="kyc"
      user={USER}
      title="Seller KYC onboarding"
      subtitle="Region template · upload & save · submit & track · grace handling."
    >
      <div className="mb-5">
        <Stepper steps={STEPS} current={current} />
      </div>

      {current === 0 && (
        <Card className="p-5">
          <h2 className="text-[15px] font-semibold">Select your operating region</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Only regions with an active KYC template for the Seller role are shown — no
            "selectable-then-blocked" regions. (Phase 1: Country &amp; State levels only; precedence
            State → Country → Block.)
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Select label="Country" defaultValue="Nigeria">
              <option>Nigeria</option>
            </Select>
            <Select label="State" defaultValue="Lagos (State template active)">
              <option>Lagos (State template active)</option>
              <option>Oyo (Country template fallback)</option>
            </Select>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-md border border-border bg-muted/50 p-3 text-[12.5px] text-secondary-foreground">
            Selected: Nigeria → Lagos <Badge variant="success">State-level template active</Badge>
          </div>
          <div className="mt-4">
            <Button onClick={() => setCurrent(1)}>Confirm region &amp; load form</Button>
          </div>
        </Card>
      )}

      {current === 1 && (
        <div className="space-y-4">
          <Card className="p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15px] font-semibold">Lagos Seller KYC form</h2>
              <span className="text-[12px] text-muted-foreground">
                Fields are template-driven · progress auto-saves
              </span>
            </div>
            <div className="space-y-4">
              <UploadField
                label="Government-issued ID"
                required
                status="uploaded"
                filename="national-id.pdf"
              />
              <UploadField
                label="Proof of address"
                required
                status="error"
                error="Proof of address is required (template message)."
              />
              <UploadField label="Profile photo" required status="empty" />
              <UploadField label="Ownership document" optional status="empty" />
            </div>
            {saved && (
              <Banner tone="success" className="mt-4">
                Progress saved. You can leave and resume — entered values and uploaded documents are
                restored.
              </Banner>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button variant="ghost" onClick={() => setCurrent(0)}>Back</Button>
              <Button variant="outline" onClick={() => setSaved(true)}>Save &amp; continue later</Button>
              <Button onClick={() => setCurrent(2)}>Submit for review</Button>
            </div>
          </Card>

          <Banner tone="muted">
            <span className="font-semibold">Template-update case (US-2-4):</span> if a new version
            activates while this is in Draft, newly required fields are appended; previously approved
            fields stay locked; you complete only the new fields within the grace period.
          </Banner>
        </div>
      )}

      {current === 2 && (
        <Card className="p-5">
          <h2 className="text-[15px] font-semibold">Submit for review</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Your Lagos Seller documents are queued for admin review. You'll be notified in-app and by
            email when the outcome is ready.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-md border border-border bg-muted/50 p-3 text-[12.5px] text-secondary-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
            Documents are encrypted at rest in the vault. Review typically completes within 1–2
            business days.
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Button variant="ghost" onClick={() => setCurrent(1)}>Back</Button>
            <Button onClick={() => setCurrent(3)}>Confirm submission</Button>
          </div>
        </Card>
      )}

      {current === 3 && (
        <Card className="p-5">
          <h2 className="text-[15px] font-semibold">Submission status</h2>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
            <span className="text-muted-foreground">Status:</span>
            <Badge variant={status === 'approved' ? 'success' : status === 'rejected' ? 'danger' : 'warning'}>
              {OUTCOMES[status]}
            </Badge>
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground">
            Possible outcomes: <span className="font-medium">Verified</span> + badge &amp; listing
            access · <span className="font-medium">Rejected</span> with field-level reason codes ·{' '}
            <span className="font-medium">Action Needed</span> with flagged documents.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
            <span className="text-[12px] text-muted-foreground">Demo outcomes:</span>
            <Button variant="ghost" className="px-3 py-1.5 text-[12.5px]" onClick={() => setStatus('approved')}>approved</Button>
            <Button variant="ghost" className="px-3 py-1.5 text-[12.5px]" onClick={() => setStatus('rejected')}>rejected (DOC-02)</Button>
            <Button variant="ghost" className="px-3 py-1.5 text-[12.5px]" onClick={() => setStatus('action')}>action needed</Button>
          </div>
        </Card>
      )}
    </DashboardLayout>
  )
}
