// US-11-2 Seller replies · US-12-3 Agency quick-reply · US-8 PII masking (both directions)
// Conversation. Professional side of a buyer↔seller/agent thread. Presentational shell;
// local useState only (thread append, draft, quick-reply insert, contact reveal).
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Lock, MessageSquarePlus, Send, ShieldCheck, UserRound } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Textarea } from '../../components/ui/Textarea'
import { cn } from '../../lib/cn'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { sellerNav, agentNav, agencyNav } from '../../lib/personaNav'

type Persona = 'seller' | 'agent' | 'agency'

const PERSONA = {
  seller: {
    persona: 'Seller',
    nav: sellerNav,
    active: 'leads',
    user: { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } },
  },
  agent: {
    persona: 'Agent',
    nav: agentNav,
    active: 'dashboard',
    user: { name: 'Tunde Bakare', role: 'Agent', badge: { label: 'Verified', variant: 'success' as const } },
  },
  agency: {
    persona: 'Agency Owner',
    nav: agencyNav,
    active: 'inbox',
    user: { name: 'Lekki Prime Realty', role: 'Agency Owner' },
  },
} as const

const HIDDEN = '[Contact details hidden]'

/**
 * Mask PII both directions: emails, +234 numbers and 10-digit local mobiles (with optional
 * spaces/dashes) → [Contact details hidden]. When `revealed` the text passes through.
 */
function maskPII(text: string, revealed: boolean): string {
  if (revealed) return text
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, HIDDEN)
    .replace(/\+234[\s-]?\d(?:[\s-]?\d){8,9}/g, HIDDEN)
    .replace(/\b0?\d(?:[\s-]?\d){9}\b/g, HIDDEN)
}

type Status = 'Sent' | 'Delivered' | 'Read'
interface Message {
  id: number
  dir: 'in' | 'out'
  /** Raw text as authored; masking is applied at render time via maskPII. */
  text: string
  status: Status
  time: string
}

const initialThread: Message[] = [
  { id: 1, dir: 'in', text: 'Good afternoon, is the Lekki 3-bed still available for this month?', status: 'Read', time: '09:14' },
  { id: 2, dir: 'out', text: 'Good afternoon — yes, it is still available. I can arrange a viewing this week.', status: 'Read', time: '09:21' },
  { id: 3, dir: 'in', text: 'Great. You can reach me directly on 0803 555 1234 or buyer4821@example.com to fix a time.', status: 'Read', time: '09:26' },
  { id: 4, dir: 'out', text: 'Let us keep everything on PropConnect for your protection. Please pick a slot from my availability and I will confirm.', status: 'Delivered', time: '09:30' },
]

const QUICK_REPLIES = [
  { label: 'Share availability', text: 'My next available viewing slots are Mon 24 Jun 10:00–13:00 and Tue 25 Jun 14:00–17:00. Let me know what suits you.' },
  { label: 'Confirm viewing', text: 'Your viewing is confirmed. You will receive reminders 24 hours and 1 hour before we meet.' },
  { label: 'Request documents', text: 'Could you upload your proof of identity and proof of funds via PropConnect so we can proceed securely?' },
]

export default function Conversation({ persona = 'seller' }: { persona?: Persona }) {
  const cfg = PERSONA[persona]

  const [thread, setThread] = useState<Message[]>(initialThread)
  const [draft, setDraft] = useState('')
  const [revealed, setRevealed] = useState(false)

  function insertQuickReply(text: string) {
    setDraft((d) => (d.trim() ? `${d.trim()} ${text}` : text))
  }

  function send() {
    const trimmed = draft.trim()
    if (!trimmed) return
    setThread((t) => [
      ...t,
      { id: t.length + 1, dir: 'out', text: trimmed, status: 'Sent', time: 'now' },
    ])
    setDraft('')
  }

  const banner = (
    <Banner tone="info" icon={<ShieldCheck className="h-4 w-4 text-primary" />} className="mb-5">
      <span className="font-semibold">Only transact via PropConnect</span> — avoid off-platform
      payments. Outgoing replies are PII-masked until contact reveal is unlocked.
    </Banner>
  )

  return (
    <DashboardLayout
      persona={cfg.persona}
      nav={cfg.nav}
      active={cfg.active}
      user={cfg.user}
      title="Conversation — Buyer #4821 (Lekki 3-Bed)"
      subtitle="Buyer enquiries and your replies. Contact details stay masked both ways until reveal conditions are met."
      banner={banner}
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* thread + reply composer */}
        <div className="space-y-4 lg:col-span-7">
          <Card className="min-h-[280px] space-y-3 p-4">
            {thread.map((m) => (
              <ChatBubble key={m.id} dir={m.dir} status={m.status} time={m.time}>
                {maskPII(m.text, revealed)}
              </ChatBubble>
            ))}
          </Card>

          <Card className="p-4">
            <div className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Quick-reply templates
            </div>
            <div className="mb-3 flex flex-wrap gap-2">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => insertQuickReply(q.text)}
                  className="rounded-full border border-border bg-muted px-3 py-1 text-[12.5px] font-medium text-foreground transition hover:bg-primary/10 hover:text-primary"
                >
                  {q.label}
                </button>
              ))}
            </div>

            <Textarea
              label="Reply (PII is masked before delivery)"
              rows={3}
              value={draft}
              placeholder="Type a reply, or insert a quick-reply template above…"
              onChange={(e) => setDraft(e.target.value)}
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={send}>
                <Send className="h-4 w-4" />
                Send reply
              </Button>
              <span className="text-[12px] text-muted-foreground">
                Status flows: [Sent] → [Delivered] → [Read]
              </span>
            </div>
          </Card>
        </div>

        {/* masked identity + reveal rule */}
        <div className="space-y-4 lg:col-span-5">
          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
                <UserRound className="h-4 w-4 text-muted-foreground" />
                Buyer identity
              </h2>
              <Badge variant={revealed ? 'success' : 'neutral'}>
                {revealed ? 'Revealed' : 'Masked'}
              </Badge>
            </div>

            <div className="flex items-center gap-3 rounded-md border border-border bg-muted/40 p-3">
              <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-muted to-secondary" />
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium">{revealed ? 'Amara Okafor' : 'Buyer #4821'}</div>
                <div className="truncate text-[12.5px] text-muted-foreground">
                  {revealed ? 'buyer4821@example.com · 0803 555 1234' : HIDDEN}
                </div>
              </div>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-[12.5px] leading-relaxed text-secondary-foreground">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              Identity and contact details unlock only when{' '}
              <span className="font-medium">both parties are verified</span> and there is{' '}
              <span className="font-medium">at least one confirmed viewing</span> in this thread.
            </p>
          </Card>

          <Card className="bg-muted/40 p-5">
            <h2 className="mb-2 text-[15px] font-semibold">Reveal status</h2>
            <ul className="mb-3 space-y-1.5 text-[13px] text-secondary-foreground">
              <li className="flex items-center justify-between gap-2">
                <span>Both parties verified</span>
                <Badge variant="success">Met</Badge>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>≥1 confirmed viewing</span>
                <Badge variant={revealed ? 'success' : 'warning'}>{revealed ? 'Met' : 'Pending'}</Badge>
              </li>
            </ul>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={revealed}
                onChange={(e) => setRevealed(e.target.checked)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-[13.5px]">Simulate reveal conditions met</span>
            </label>

            <p className="mt-3 text-[12.5px] text-muted-foreground">
              Toggle this to see masking lift on inbound enquiries and your outgoing replies.
              Off-platform payment requests are always held for admin review.
            </p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

/* ---- chat bubble (local; not a system primitive) ---- */
function ChatBubble({
  dir,
  status,
  time,
  children,
}: {
  dir: 'in' | 'out'
  status: Status
  time: string
  children: ReactNode
}) {
  const out = dir === 'out'
  return (
    <div className={cn('flex', out ? 'justify-end' : 'justify-start')}>
      <div className="max-w-[78%]">
        <div
          className={cn(
            'rounded-lg px-3 py-2 text-[13.5px]',
            out
              ? 'bg-primary text-primary-foreground'
              : 'border border-border bg-muted text-foreground',
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            'mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground',
            out ? 'justify-end' : 'justify-start',
          )}
        >
          <span>{time}</span>
          <span>·</span>
          <span>[{status}]</span>
        </div>
      </div>
    </div>
  )
}
