// US-8-1 Thread & attachments · US-8-2 PII masking · US-8-3 Contact reveal
// Conversation. Presentational shell with a self-contained messaging demo (local useState only).
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Paperclip, Send, ShieldCheck } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Banner } from '../../components/ui/Banner'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { Modal } from '../../components/ui/Modal'
import { Textarea } from '../../components/ui/Textarea'
import { cn } from '../../lib/cn'
import { BuyerTopBar } from '../../components/layout/BuyerTopBar'

const HIDDEN = '[Contact details hidden]'

/**
 * Mask PII: emails, +234 numbers and 10-digit local mobile numbers (with optional spaces) →
 * [Contact details hidden]. When `revealed` (both verified + confirmed viewing) the text passes through.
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
  text: string
  status: Status
}

const initialThread: Message[] = [
  { id: 1, dir: 'in', text: 'Hi, is the Lekki apartment still available?', status: 'Delivered' },
  { id: 2, dir: 'out', text: 'Yes it is. Happy to arrange a viewing.', status: 'Read' },
]

export default function Messages() {
  const [thread, setThread] = useState<Message[]>(initialThread)
  const [draft, setDraft] = useState('You can reach me on 0803 555 1234 or chinedu@example.com')
  const [revealed, setRevealed] = useState(false)
  const [attachOpen, setAttachOpen] = useState(false)

  function send() {
    const trimmed = draft.trim()
    if (!trimmed) return
    setThread((t) => [
      ...t,
      { id: t.length + 1, dir: 'out', text: maskPII(trimmed, revealed), status: 'Sent' },
    ])
    setDraft('')
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <BuyerTopBar active="Messages" />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="mb-1 text-[20px] font-bold">Conversation — Chinedu Eze (Lekki 3-Bed)</h1>
        <p className="mb-4 flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <Badge variant="gold">Gold verified</Badge>
          Avg. response ~3h
        </p>

        <Banner
          tone="info"
          icon={<ShieldCheck className="h-4 w-4 text-primary" />}
          className="mb-4"
        >
          <span className="font-semibold">Only transact via PropConnect</span> — avoid off-platform payments.
        </Banner>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* thread + composer */}
          <div className="space-y-4 lg:col-span-7">
            <Card className="min-h-[260px] space-y-3 p-4">
              {thread.map((m) => (
                <ChatBubble key={m.id} dir={m.dir} status={m.status}>
                  {m.text}
                </ChatBubble>
              ))}
            </Card>

            <Card className="p-4">
              <Textarea
                label="Message (PII is masked before delivery)"
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={send}>
                  <Send className="h-4 w-4" />
                  Send
                </Button>
                <Button
                  variant="ghost"
                  className="px-4 py-2 text-[13px]"
                  onClick={() => setAttachOpen(true)}
                >
                  <Paperclip className="h-4 w-4" />
                  Attach
                </Button>
                <span className="text-[12px] text-muted-foreground">
                  Status flows: [Sent] → [Delivered] → [Read]
                </span>
              </div>
            </Card>
          </div>

          {/* contact-reveal explainer */}
          <div className="lg:col-span-5">
            <Card className="bg-muted/40 p-5">
              <h2 className="mb-2 text-[15px] font-semibold">Contact-reveal rule</h2>
              <p className="text-[13px] leading-relaxed text-secondary-foreground">
                Contact details stay masked as <span className="font-medium">{HIDDEN}</span> until BOTH
                parties are verified AND at least one confirmed viewing exists in this thread.
              </p>

              <div className="my-3 rounded-md border border-border bg-card p-3 text-[13px]">
                <div className="mb-1 text-[12px] font-medium text-muted-foreground">Seller contact</div>
                <div className="font-medium">{revealed ? 'chinedu@example.com · 0803 555 1234' : HIDDEN}</div>
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={revealed}
                  onChange={(e) => setRevealed(e.target.checked)}
                  className="h-4 w-4 rounded accent-primary"
                />
                <span className="text-[13.5px]">Both verified + confirmed viewing in this thread</span>
              </label>

              <p className="mt-3 text-[12.5px] text-muted-foreground">
                Toggle this, then Send the message to see masking vs. reveal. Payment links / bank details are
                always held for admin review and flag the sender's BehaviorScore.
              </p>
            </Card>
          </div>
        </div>
      </main>

      <Modal open={attachOpen} title="Attach file" onClose={() => setAttachOpen(false)}>
        <p className="mb-3 text-[13px] text-muted-foreground">Allowed: PDF, PNG, JPG. DOCX is rejected.</p>
        <div className="flex h-28 items-center justify-center rounded-md bg-gradient-to-br from-muted to-secondary text-[13px] font-medium text-muted-foreground">
          survey-plan.pdf
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" className="px-4 py-2 text-[13px]" onClick={() => setAttachOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" className="px-4 py-2 text-[13px]" onClick={() => setAttachOpen(false)}>
            Send file
          </Button>
        </div>
      </Modal>
    </div>
  )
}

/* ---- chat bubble (local; not a system primitive) ---- */
function ChatBubble({
  dir,
  status,
  children,
}: {
  dir: 'in' | 'out'
  status: Status
  children: ReactNode
}) {
  const out = dir === 'out'
  return (
    <div className={cn('flex', out ? 'justify-end' : 'justify-start')}>
      <div className={cn('max-w-[78%]')}>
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
            'mt-0.5 text-[11px] text-muted-foreground',
            out ? 'text-right' : 'text-left',
          )}
        >
          [{status}]
        </div>
      </div>
    </div>
  )
}
