// Real content sourced from the PropConnect Epic & User Stories v1.1 + the UX wireframe
// (buyer-detail screen, US-7-1 / US-10-3). No placeholder copy.

export type BadgeTier = 'standard' | 'gold' | 'platinum'

export interface ComplianceDoc {
  label: string
  file: string
}

export interface Seller {
  name: string
  badge: BadgeTier
  kycVerified: boolean
  avgResponse: string
  trustTier: 'High' | 'Medium' | 'Low'
}

export interface Listing {
  id: string
  title: string
  area: string
  city: string
  type: string
  price: string
  updated: string
  imageCount: number
  beds: number
  baths: number
  sizeSqm: number
  yearBuilt: number
  amenities: string[]
  description: string
  compliance: ComplianceDoc[]
  seller: Seller
  reservationFee: string
}

export const sampleListing: Listing = {
  id: 'PC-10482',
  title: '3-Bedroom Apartment — Lekki Phase 1',
  area: 'Lekki Phase 1',
  city: 'Lagos',
  type: 'Apartment',
  price: '₦85,000,000',
  updated: '2 days ago',
  imageCount: 18,
  beds: 3,
  baths: 2,
  sizeSqm: 145,
  yearBuilt: 2019,
  amenities: ['Borehole', '24h power', 'Parking ×2', 'Gym'],
  description:
    'Spacious 3-bedroom apartment in Lekki Phase 1 with borehole water, 24-hour power and secure parking for two. Professionally managed and fully document-verified on PropConnect.',
  compliance: [
    { label: 'Title deed', file: 'title-deed.pdf' },
    { label: 'Survey plan', file: 'survey-plan.pdf' },
    { label: 'Ownership proof', file: 'ownership.pdf' },
  ],
  seller: { name: 'Chinedu Eze', badge: 'gold', kycVerified: true, avgResponse: '~3 hours', trustTier: 'High' },
  reservationFee: '₦150,000',
}

export interface SimilarItem {
  id: string
  title: string
  area: string
  price: string
  badge: BadgeTier
}

export const similarListings: SimilarItem[] = [
  { id: 'PC-10500', title: '3-Bed Apartment, Lekki', area: 'Lekki Phase 1', price: '₦88,000,000', badge: 'gold' },
  { id: 'PC-10455', title: 'Detached Duplex, Ikoyi', area: 'Ikoyi', price: '₦220,000,000', badge: 'platinum' },
  { id: 'PC-10399', title: '2-Bed Flat, Yaba', area: 'Yaba', price: '₦1,200,000/yr', badge: 'standard' },
]
