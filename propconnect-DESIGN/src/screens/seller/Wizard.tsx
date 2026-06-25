// US-5-1 — Create listing 5-step wizard: Basics → Specs → Media → Documents → Review.
// Interactive Back/Next via local useState. Presentational only.
import { useState } from 'react'
import { ImageIcon, Plus } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Stepper } from '../../components/ui/Stepper'
import { Textarea } from '../../components/ui/Textarea'
import { UploadField } from '../../components/ui/UploadField'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }
const STEPS = ['Basics', 'Specifications', 'Media', 'Documents', 'Review']

export default function Wizard() {
  const [step, setStep] = useState(0)
  const [mediaGate, setMediaGate] = useState(false)
  const [images, setImages] = useState(3)
  const [capHit, setCapHit] = useState(false)

  const next = () => {
    // Media step gate — minimum 3 images required to proceed past Media.
    if (step === 2 && images < 3) {
      setMediaGate(true)
      return
    }
    setMediaGate(false)
    setStep((s) => Math.min(STEPS.length - 1, s + 1))
  }
  const back = () => setStep((s) => Math.max(0, s - 1))

  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="wizard"
      user={USER}
      title="Create listing"
      subtitle="Basics → Specifications → Media → Documents → Review. Partial save supported."
    >
      <div className="mb-5">
        <Stepper steps={STEPS} current={step} />
      </div>

      {/* Step 1 · Basics */}
      {step === 0 && (
        <Card className="space-y-4 p-5">
          <h2 className="text-[15px] font-semibold">Step 1 · Basics</h2>
          <Input label="Title" defaultValue="3-Bedroom Apartment — Lekki Phase 1" />
          <Textarea
            label="Description"
            rows={3}
            defaultValue="Spacious 3-bed with borehole and 24h power, fitted kitchen and en-suite rooms in a serviced Lekki Phase 1 estate."
            hint="Minimum character count enforced at submission."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Select label="Property type" defaultValue="Apartment">
              <option>Apartment</option>
              <option>Detached duplex</option>
              <option>Flat</option>
              <option>Land</option>
            </Select>
            <Select label="Status" defaultValue="For sale">
              <option>For sale</option>
              <option>For rent</option>
            </Select>
            <Input label="Price (₦)" defaultValue="85,000,000" />
          </div>
          <div>
            <span className="mb-1.5 block text-[13px] font-medium text-secondary-foreground">Address (map pin)</span>
            <div className="flex h-32 items-center justify-center rounded-md bg-gradient-to-br from-muted to-secondary text-[12.5px] text-muted-foreground">
              Address + map pin
            </div>
          </div>
        </Card>
      )}

      {/* Step 2 · Specifications */}
      {step === 1 && (
        <Card className="space-y-4 p-5">
          <h2 className="text-[15px] font-semibold">Step 2 · Specifications</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Input label="Bedrooms" defaultValue="3" />
            <Input label="Bathrooms" defaultValue="2" />
            <Input label="Size (m²)" defaultValue="145" />
          </div>
          <div>
            <span className="mb-2 block text-[13px] font-medium text-secondary-foreground">Amenities</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Checkbox label="Borehole" defaultChecked />
              <Checkbox label="24h power" defaultChecked />
              <Checkbox label="Parking ×2" defaultChecked />
              <Checkbox label="Gym" defaultChecked />
              <Checkbox label="Security" />
              <Checkbox label="Swimming pool" />
            </div>
          </div>
          <Input label="Year built" defaultValue="2019" className="sm:max-w-xs" />
        </Card>
      )}

      {/* Step 3 · Media */}
      {step === 2 && (
        <Card className="space-y-4 p-5">
          <h2 className="text-[15px] font-semibold">Step 3 · Media</h2>
          <p className="text-[13px] text-muted-foreground">
            Minimum 3 images (JPEG / PNG / WEBP ≤5MB). Video via external link only. System
            auto-compresses &amp; watermarks.
          </p>
          {mediaGate && (
            <Banner tone="danger">
              <span className="font-semibold">Minimum 3 images required</span> to proceed past the Media
              step. {images} of 3 uploaded.
            </Banner>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: images }).map((_, i) => (
              <div
                key={i}
                className="flex h-28 items-center justify-center rounded-md bg-gradient-to-br from-muted to-secondary text-[12px] text-muted-foreground"
              >
                <ImageIcon className="mr-1 h-4 w-4" /> Image {i + 1}
              </div>
            ))}
            <button
              onClick={() => {
                setImages((n) => n + 1)
                setMediaGate(false)
              }}
              className="flex h-28 items-center justify-center gap-1 rounded-md border border-dashed border-input text-[12.5px] font-medium text-primary hover:bg-muted/40"
            >
              <Plus className="h-4 w-4" /> Add image
            </button>
          </div>
          <Input label="Video / 3D link (optional)" defaultValue="https://youtu.be/…" />
          <button
            onClick={() => setImages(2)}
            className="text-[12px] text-muted-foreground underline hover:text-foreground"
          >
            demo: simulate only 2 images (triggers the gate on Next)
          </button>
        </Card>
      )}

      {/* Step 4 · Documents */}
      {step === 3 && (
        <Card className="space-y-4 p-5">
          <h2 className="text-[15px] font-semibold">Step 4 · Documents</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <UploadField label="Title deed" optional status="empty" />
            <UploadField label="Survey plan" optional status="empty" />
            <UploadField label="Ownership proof" optional status="empty" />
          </div>
          <p className="text-[12.5px] text-muted-foreground">
            Optional — leaving these blank does not block submission.
          </p>
        </Card>
      )}

      {/* Step 5 · Review */}
      {step === 4 && (
        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold">Step 5 · Review &amp; publish</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Confirm details, then publish for moderation.
            </p>
          </Card>
          <Banner tone="info">
            On publish: <span className="font-medium">moderation_status</span> →{' '}
            <Badge variant="warning">Pending</Badge> ·{' '}
            <span className="font-medium">owner_entity_type</span> stamped (seller / agent / agency).
            Duplicate detection &amp; auto-publish eligibility run at submission.
          </Banner>
          {capHit && (
            <Banner tone="warning">
              <span className="font-semibold">Free-tier cap reached.</span> You have 3 active listings on
              the free tier. Purchase an additional slot (₦2,000) to add a fourth.
            </Banner>
          )}
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setCapHit(true)}>Publish (free-tier cap demo)</Button>
            <Button>Publish &amp; view listings</Button>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button variant="ghost" onClick={back} disabled={step === 0}>Back</Button>
        {step < STEPS.length - 1 && <Button onClick={next}>Next</Button>}
        <span className="text-[12.5px] text-muted-foreground">
          Partial save supported — resume from any completed step.
        </span>
      </div>
    </DashboardLayout>
  )
}
