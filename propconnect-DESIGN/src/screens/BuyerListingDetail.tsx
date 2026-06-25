import type { ReactNode } from 'react'
import { useState } from 'react'
import {
  BadgeCheck, Bath, Bed, Bookmark, CalendarClock, CalendarDays, Check, ChevronRight, Clock,
  Download, FileText, Image as ImageIcon, Map as MapIcon, MapPin, MessageSquare, Play, Ruler,
  ShieldCheck, Star,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Banner } from '../components/ui/Banner'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Modal } from '../components/ui/Modal'
import { StatTile } from '../components/ui/StatTile'
import { TrustRow } from '../components/ui/TrustRow'
import { BuyerTopBar } from '../components/layout/BuyerTopBar'
import { sampleListing, similarListings, type BadgeTier, type Listing } from '../data/listing'
import { cn } from '../lib/cn'

type ScreenState = 'default' | 'withdrawn' | 'flagged'

/**
 * US-7-1 Listing Detail & trust signals · US-10-3 Optional reservation fee.
 * Presentational only — props in, markup out. No data fetching, no business logic.
 * Built entirely from the shared theme + component library.
 */
export default function BuyerListingDetail({
  listing = sampleListing,
  state = 'default',
}: {
  listing?: Listing
  state?: ScreenState
}) {
  const unavailable = state === 'withdrawn'
  const flagged = state === 'flagged'
  const [reserveOpen, setReserveOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BuyerTopBar active="Search" />

      <main className="mx-auto max-w-6xl px-4 py-5">
        <nav className="mb-3 flex items-center gap-1 text-[12.5px] text-muted-foreground">
          <a className="cursor-pointer hover:text-primary">Search</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a className="cursor-pointer hover:text-primary">Lekki Phase 1</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{listing.id}</span>
        </nav>

        {unavailable && (
          <Banner tone="muted" className="mb-4">
            <span className="font-semibold">Property no longer available.</span> This listing was sold or
            withdrawn. See similar properties below.
          </Banner>
        )}
        {flagged && (
          <Banner tone="danger" className="mb-4">
            <span className="font-semibold">Caution.</span> This listing has been flagged as suspicious and
            is under review. Avoid any payment until it clears.
          </Banner>
        )}

        {/* title + context — actions live in the price/seller card (single decision hub) */}
        <div className="mb-4">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <Badge variant={unavailable ? 'neutral' : 'success'}>
              {!unavailable && <span className="h-1.5 w-1.5 rounded-full bg-success" />}
              {unavailable ? 'Unavailable' : 'Published'}
            </Badge>
            <span className="text-[12px] text-muted-foreground">
              ID {listing.id} · Updated {listing.updated}
            </span>
          </div>
          <h1 className="text-[22px] font-bold leading-tight">{listing.title}</h1>
          <p className="mt-0.5 flex items-center gap-1 text-[13.5px] text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {listing.area}, {listing.city} · {listing.type}
          </p>
        </div>

        {/* card grid */}
        <div className="grid grid-cols-12 gap-4">
          {/* media */}
          <Card className="col-span-12 overflow-hidden lg:col-span-8">
            <div className="relative flex h-[300px] items-end bg-gradient-to-br from-muted to-secondary p-3">
              <ImageIcon className="pointer-events-none absolute inset-0 m-auto h-10 w-10 text-muted-foreground/40" />
              <span className="rounded-md border border-border bg-background/90 px-2 py-1 text-[11px]">
                Photo 1 of {listing.imageCount}
              </span>
              <div className="absolute right-3 top-3 flex gap-2">
                <MediaPill icon={<Play className="h-3.5 w-3.5" />}>Video / 3D</MediaPill>
                <MediaPill icon={<MapIcon className="h-3.5 w-3.5" />}>Floor plan</MediaPill>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5 p-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-14 rounded-md bg-gradient-to-br from-muted to-secondary" />
              ))}
              <button className="h-14 rounded-md border border-border text-[12px] font-medium text-primary hover:bg-muted">
                +{listing.imageCount - 5}
              </button>
            </div>
          </Card>

          {/* price + seller trust + actions (single decision hub) */}
          <Card className="col-span-12 p-5 lg:col-span-4">
            <div className="text-[12px] text-muted-foreground">Asking price</div>
            <div className="mb-4 text-[24px] font-bold tracking-tight">{listing.price}</div>

            <div className="flex items-center gap-3 border-b border-border pb-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-muted to-secondary" />
              <div>
                <div className="text-[14px] font-semibold">{listing.seller.name}</div>
                <Badge variant={listing.seller.badge}>
                  <Star className="h-3 w-3" />
                  {cap(listing.seller.badge)} verified
                </Badge>
              </div>
            </div>

            <dl className="mt-3 space-y-2.5 text-[13px]">
              <TrustRow
                icon={<BadgeCheck className="h-4 w-4 text-success" />}
                label="KYC"
                value={<span className="font-medium text-success">Verified</span>}
              />
              <TrustRow
                icon={<Clock className="h-4 w-4 text-secondary-foreground" />}
                label="Avg. response"
                value={<span className="font-medium">{listing.seller.avgResponse}</span>}
              />
              <TrustRow
                icon={<ShieldCheck className="h-4 w-4 text-primary" />}
                label="Trust tier"
                value={<span className="font-medium">{listing.seller.trustTier}</span>}
              />
            </dl>

            <Button variant="primary" disabled={unavailable} className="mt-4 w-full">
              <MessageSquare className="h-4 w-4" />
              Message seller
            </Button>
            <Button variant="outline" disabled={unavailable} className="mt-2 w-full">
              <CalendarClock className="h-4 w-4" />
              Request a viewing
            </Button>
            <Button variant="ghost" className="mt-2 w-full">
              <Bookmark className="h-4 w-4" />
              Save to shortlist
            </Button>
          </Card>

          {/* key facts */}
          <Card className="col-span-12 p-5 lg:col-span-8">
            <h2 className="mb-3 text-[15px] font-semibold">Key facts</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <StatTile icon={<Bed className="h-4 w-4" />} value={listing.beds} label="Bedrooms" />
              <StatTile icon={<Bath className="h-4 w-4" />} value={listing.baths} label="Bathrooms" />
              <StatTile icon={<Ruler className="h-4 w-4" />} value={`${listing.sizeSqm} m²`} label="Size" />
              <StatTile icon={<CalendarDays className="h-4 w-4" />} value={listing.yearBuilt} label="Year built" />
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-secondary-foreground">{listing.description}</p>
            <h3 className="mb-2 mt-4 text-[13px] font-semibold text-secondary-foreground">Amenities</h3>
            <div className="flex flex-wrap gap-2 text-[13px]">
              {listing.amenities.map((a) => (
                <span key={a} className="rounded-full bg-muted px-2.5 py-1">
                  {a}
                </span>
              ))}
            </div>
          </Card>

          {/* compliance */}
          <Card className="col-span-12 p-5 lg:col-span-4">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-[15px] font-semibold">Compliance</h2>
              <span className="inline-flex items-center gap-1 text-[11px] text-success">
                <Check className="h-3.5 w-3.5" />
                admin-verified
              </span>
            </div>
            <p className="mb-3 text-[12.5px] text-muted-foreground">Downloadable PDFs (shown only if uploaded).</p>
            <div className="space-y-2 text-[13px]">
              {listing.compliance.map((d) => (
                <a
                  key={d.file}
                  className="flex cursor-pointer items-center justify-between rounded-md border border-border p-2.5 hover:border-primary"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    {d.file}
                  </span>
                  <Download className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              ))}
            </div>
          </Card>

          {/* safety + reservation */}
          <Card className="col-span-12 flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex max-w-2xl items-start gap-2 text-[12.5px] text-secondary-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                Only transact via PropConnect. Contact details stay masked as{' '}
                <span className="font-medium">[Contact details hidden]</span> until both parties are verified
                and a viewing is confirmed in your thread.
              </span>
            </div>
            <Button
              variant="ghost"
              disabled={unavailable}
              onClick={() => setReserveOpen(true)}
              className="text-[13px]"
            >
              Optional reservation · {listing.reservationFee}
            </Button>
          </Card>
        </div>

        <Modal open={reserveOpen} title="Reserve property" onClose={() => setReserveOpen(false)}>
          <p className="text-[13.5px] leading-relaxed text-secondary-foreground">
            Optional Paystack payment of {listing.reservationFee} to reserve this property or order a
            premium title report; declining restricts nothing.
          </p>
          <p className="mt-3 flex items-start gap-2 rounded-md bg-muted p-2.5 text-[12.5px] text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              The reservation status updates only after the Paystack webhook is verified
              (HMAC-SHA512); a receipt is issued.
            </span>
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="primary" onClick={() => setReserveOpen(false)} className="flex-1">
              Pay with Paystack ·{listing.reservationFee}
            </Button>
            <Button variant="ghost" onClick={() => setReserveOpen(false)} className="flex-1">
              Not now
            </Button>
          </div>
        </Modal>

        {unavailable && (
          <section className="mt-6">
            <h2 className="mb-3 text-[16px] font-semibold">Similar properties</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {similarListings.map((s) => (
                <Card key={s.id} className="overflow-hidden">
                  <div className="h-32 bg-gradient-to-br from-muted to-secondary" />
                  <div className="p-3">
                    <div className="text-[14px] font-semibold">{s.title}</div>
                    <div className="text-[13px] text-muted-foreground">
                      {s.price} · {s.area}
                    </div>
                    <div className="mt-2">
                      <Badge variant={s.badge}>{cap(s.badge)}</Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

/* ---- listing-specific media affordance (kept local; not a system primitive) ---- */
function MediaPill({ icon, children, className }: { icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-1 rounded-md border border-border bg-background/90 px-2.5 py-1 text-[12px] font-medium text-primary hover:bg-background',
        className,
      )}
    >
      {icon}
      {children}
    </button>
  )
}

function cap(s: BadgeTier) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
