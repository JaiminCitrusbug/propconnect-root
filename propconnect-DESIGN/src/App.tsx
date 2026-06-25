import { useState, type ReactNode } from 'react'
import Register from './screens/auth/Register'
import VerifyOtp from './screens/auth/VerifyOtp'
import RoleSelection from './screens/auth/RoleSelection'
import Login from './screens/auth/Login'
import BuyerListingDetail from './screens/BuyerListingDetail'
import BuyerDashboard from './screens/buyer/Dashboard'
import BuyerSearch from './screens/buyer/Search'
import BuyerShortlist from './screens/buyer/Shortlist'
import BuyerCompare from './screens/buyer/Compare'
import BuyerMessages from './screens/buyer/Messages'
import BuyerViewings from './screens/buyer/Viewings'
import SellerDashboard from './screens/seller/Dashboard'
import SellerKyc from './screens/seller/Kyc'
import SellerBadges from './screens/seller/Badges'
import SellerListings from './screens/seller/Listings'
import SellerWizard from './screens/seller/Wizard'
import SellerLeads from './screens/seller/Leads'
import SellerAnalytics from './screens/seller/Analytics'
import SellerPayments from './screens/seller/Payments'
import AgentDashboard from './screens/agent/Dashboard'
import AgentKyc from './screens/agent/Kyc'
import AgentInventory from './screens/agent/Inventory'
import AgentDualRole from './screens/agent/DualRole'
import AgencyKyc from './screens/agency/Kyc'
import AgencyDashboard from './screens/agency/Dashboard'
import AgencyTeam from './screens/agency/Team'
import AgencyInbox from './screens/agency/Inbox'
import AdminLogin from './screens/admin/AdminLogin'
import AdminDashboard from './screens/admin/AdminDashboard'
import AdminUsers from './screens/admin/Users'
import AdminKycQueue from './screens/admin/KycQueue'
import AdminKycReview from './screens/admin/KycReview'
import AdminModeration from './screens/admin/Moderation'
import AdminTemplates from './screens/admin/Templates'
import AdminTrust from './screens/admin/Trust'
import AdminGraph from './screens/admin/Graph'
import AdminRanking from './screens/admin/Ranking'
import AdminNotifications from './screens/admin/Notifications'
import AdminTemplateEditor from './screens/admin/TemplateEditor'
import Conversation from './screens/shared/Conversation'
import ViewingsCalendar from './screens/shared/ViewingsCalendar'

interface Entry {
  key: string
  label: string
  states?: string[]
  el: (s: string) => ReactNode
}

const FLOWS: Record<string, Entry[]> = {
  Auth: [
    { key: 'register', label: 'Register', states: ['default', 'duplicate'], el: (s) => <Register state={s as any} /> },
    { key: 'otp', label: 'Verify OTP', states: ['default', 'expired', 'locked'], el: (s) => <VerifyOtp state={s as any} /> },
    { key: 'role', label: 'Role selection', el: () => <RoleSelection /> },
    { key: 'login', label: 'Login', states: ['default', 'invalid', 'suspended'], el: (s) => <Login state={s as any} /> },
  ],
  Buyer: [
    { key: 'b-dash', label: 'Dashboard', el: () => <BuyerDashboard /> },
    { key: 'b-search', label: 'Search', states: ['results', 'empty', 'loading', 'error'], el: (s) => <BuyerSearch state={s as any} /> },
    { key: 'b-short', label: 'Shortlist', states: ['list', 'empty'], el: (s) => <BuyerShortlist state={s as any} /> },
    { key: 'b-compare', label: 'Compare', el: () => <BuyerCompare /> },
    { key: 'b-msg', label: 'Messages', el: () => <BuyerMessages /> },
    { key: 'b-view', label: 'Viewings', el: () => <BuyerViewings /> },
    { key: 'b-detail', label: 'Listing Detail', states: ['default', 'withdrawn', 'flagged'], el: (s) => <BuyerListingDetail state={s as any} /> },
  ],
  Seller: [
    { key: 's-dash', label: 'Dashboard', states: ['pending', 'verified'], el: (s) => <SellerDashboard state={s as any} /> },
    { key: 's-kyc', label: 'KYC onboarding', el: () => <SellerKyc /> },
    { key: 's-badge', label: 'Badges', el: () => <SellerBadges /> },
    { key: 's-list', label: 'My listings', el: () => <SellerListings /> },
    { key: 's-wiz', label: 'Listing wizard', el: () => <SellerWizard /> },
    { key: 's-viewings', label: 'Viewings', el: () => <ViewingsCalendar persona="seller" /> },
    { key: 's-leads', label: 'Lead inbox', el: () => <SellerLeads /> },
    { key: 's-msg', label: 'Conversation', el: () => <Conversation persona="seller" /> },
    { key: 's-anal', label: 'Analytics', el: () => <SellerAnalytics /> },
    { key: 's-pay', label: 'Payments', el: () => <SellerPayments /> },
  ],
  Agent: [
    { key: 'a-dash', label: 'Dashboard', el: () => <AgentDashboard /> },
    { key: 'a-kyc', label: 'Agent KYC', el: () => <AgentKyc /> },
    { key: 'a-inv', label: 'Inventory', el: () => <AgentInventory /> },
    { key: 'a-viewings', label: 'Viewings', el: () => <ViewingsCalendar persona="agent" /> },
    { key: 'a-msg', label: 'Conversation', el: () => <Conversation persona="agent" /> },
    { key: 'a-dual', label: 'Add Seller role', el: () => <AgentDualRole /> },
  ],
  Agency: [
    { key: 'ag-kyc', label: 'Firm KYC', el: () => <AgencyKyc /> },
    { key: 'ag-dash', label: 'Consolidated view', el: () => <AgencyDashboard /> },
    { key: 'ag-team', label: 'Team', el: () => <AgencyTeam /> },
    { key: 'ag-inbox', label: 'Shared inbox', el: () => <AgencyInbox /> },
    { key: 'ag-msg', label: 'Conversation', el: () => <Conversation persona="agency" /> },
  ],
  Admin: [
    { key: 'ad-login', label: 'Login (2FA)', states: ['default', 'denied'], el: (s) => <AdminLogin state={s as any} /> },
    { key: 'ad-dash', label: 'Dashboard', el: () => <AdminDashboard /> },
    { key: 'ad-users', label: 'Users', el: () => <AdminUsers /> },
    { key: 'ad-queue', label: 'KYC queue', el: () => <AdminKycQueue /> },
    { key: 'ad-review', label: 'KYC review', el: () => <AdminKycReview /> },
    { key: 'ad-mod', label: 'Moderation', el: () => <AdminModeration /> },
    { key: 'ad-tmpl', label: 'Templates', el: () => <AdminTemplates /> },
    { key: 'ad-tmpl-edit', label: 'Template editor', el: () => <AdminTemplateEditor /> },
    { key: 'ad-trust', label: 'Trust DNA', el: () => <AdminTrust /> },
    { key: 'ad-graph', label: 'Fraud graph', el: () => <AdminGraph /> },
    { key: 'ad-rank', label: 'Ranking', el: () => <AdminRanking /> },
    { key: 'ad-notif', label: 'Notifications', el: () => <AdminNotifications /> },
  ],
}

/** Dev harness only — flow / screen / state picker for review. Not product chrome. */
export default function App() {
  const flowNames = Object.keys(FLOWS)
  const [flow, setFlow] = useState('Buyer')
  const [screenKey, setScreenKey] = useState('b-dash')
  const [state, setState] = useState('default')

  const screens = FLOWS[flow]
  const screen = screens.find((s) => s.key === screenKey) ?? screens[0]
  const states = screen.states ?? []
  const cur = states.includes(state) ? state : states[0] ?? 'default'

  function pickFlow(f: string) {
    const first = FLOWS[f][0]
    setFlow(f)
    setScreenKey(first.key)
    setState(first.states?.[0] ?? 'default')
  }
  function pickScreen(k: string) {
    const sc = screens.find((s) => s.key === k)
    setScreenKey(k)
    setState(sc?.states?.[0] ?? 'default')
  }

  const btn = (activeState: boolean) =>
    'rounded px-2 py-0.5 ' + (activeState ? 'bg-background font-semibold text-foreground' : 'opacity-70 hover:opacity-100')

  return (
    <div>
      <div className="space-y-1 bg-foreground px-4 py-2 text-[12px] text-background">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 shrink-0 opacity-60">FLOW</span>
          {flowNames.map((f) => (
            <button key={f} onClick={() => pickFlow(f)} className={btn(flow === f)}>{f}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 shrink-0 opacity-60">screen</span>
          {screens.map((s) => (
            <button key={s.key} onClick={() => pickScreen(s.key)} className={btn(screen.key === s.key)}>{s.label}</button>
          ))}
        </div>
        {states.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-12 shrink-0 opacity-60">state</span>
            {states.map((st) => (
              <button key={st} onClick={() => setState(st)} className={btn(cur === st)}>{st}</button>
            ))}
          </div>
        )}
      </div>
      {screen.el(cur)}
    </div>
  )
}
