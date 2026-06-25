import type { NavItem } from '../components/layout/DashboardLayout'

// Centralized persona sidebars so every screen in a persona shows the same nav.
export const sellerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'kyc', label: 'KYC onboarding' },
  { key: 'badges', label: 'Badges' },
  { key: 'listings', label: 'My listings' },
  { key: 'wizard', label: 'Create listing' },
  { key: 'viewings', label: 'Viewings' },
  { key: 'leads', label: 'Lead inbox' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'payments', label: 'Payments' },
]

export const agentNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'kyc', label: 'Agent KYC' },
  { key: 'inventory', label: 'Inventory' },
  { key: 'viewings', label: 'Viewings' },
  { key: 'dualrole', label: 'Add Seller role' },
]

export const agencyNav: NavItem[] = [
  { key: 'kyc', label: 'Firm KYC' },
  { key: 'dashboard', label: 'Consolidated view' },
  { key: 'team', label: 'Team management' },
  { key: 'inbox', label: 'Shared inbox' },
]
