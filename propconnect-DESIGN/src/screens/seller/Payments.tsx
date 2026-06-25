// US-10-1 Featured/slots · US-10-2 Gold badge fee. Upgrades & payments.
// Presentational; local modal state for the Paystack checkout dialog.
import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { sellerNav } from '../../lib/personaNav'

const USER = { name: 'Chinedu Eze', role: 'Seller', badge: { label: 'Gold', variant: 'gold' as const } }

const PRODUCTS = [
  {
    key: 'featured',
    title: 'Featured listing',
    price: '₦5,000',
    blurb: '₦5,000 · 45 days · top of category. Gold / Platinum featured become homepage-carousel eligible.',
    cta: 'Buy via Paystack',
    checkoutLabel: 'Featured listing — ₦5,000',
  },
  {
    key: 'slot',
    title: 'Additional slot',
    price: '₦2,000',
    blurb: '₦2,000 each. Free tier caps at 3 active listings.',
    cta: 'Buy via Paystack',
    checkoutLabel: 'Additional slot — ₦2,000',
  },
  {
    key: 'gold',
    title: 'Gold badge (annual)',
    price: '₦30,000',
    blurb: '₦30,000 unlocks eligibility only. Badge is assigned after admin reviews your ownership doc + BVN — payment alone does not grant it.',
    cta: 'Pay fee & submit docs',
    checkoutLabel: 'Gold badge fee — ₦30,000',
  },
]

export default function Payments() {
  const [checkout, setCheckout] = useState<string | null>(null)

  return (
    <DashboardLayout
      persona="Seller"
      nav={sellerNav}
      active="payments"
      user={USER}
      title="Upgrades & payments"
      subtitle="Featured placement, extra slots and Gold badge eligibility."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <Card key={p.key} className="flex flex-col p-5">
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <h3 className="text-[15px] font-semibold">{p.title}</h3>
              <span className="text-[16px] font-bold tracking-tight">{p.price}</span>
            </div>
            <p className="text-[13px] text-secondary-foreground">{p.blurb}</p>
            <div className="mt-auto pt-4">
              <Button className="w-full" onClick={() => setCheckout(p.checkoutLabel)}>{p.cta}</Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4 p-5">
        <h2 className="mb-3 text-[15px] font-semibold">Receipts</h2>
        <Table>
          <Thead>
            <Tr className="bg-muted/40">
              <Th>Item</Th>
              <Th>Amount</Th>
              <Th>Date</Th>
              <Th className="text-right">Reference</Th>
            </Tr>
          </Thead>
          <Tbody>
            <Tr>
              <Td className="font-medium">Featured — Detached Duplex, Ikoyi</Td>
              <Td>₦5,000</Td>
              <Td className="text-muted-foreground">12 Jun</Td>
              <Td className="text-right tabular-nums">PSK-90211</Td>
            </Tr>
          </Tbody>
        </Table>
        <p className="mt-3 text-[12.5px] text-muted-foreground">
          No refunds in Phase 1. Activation only after the Paystack webhook is verified (HMAC-SHA512) —
          receipts here reflect confirmed payments.
        </p>
      </Card>

      <Modal open={checkout !== null} title="Paystack checkout" onClose={() => setCheckout(null)}>
        <p className="text-[14px] font-medium">{checkout}</p>
        <div className="mt-3 flex items-start gap-2 rounded-md border border-border bg-muted/50 p-3 text-[12.5px] text-secondary-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          Activation occurs only after the webhook is verified (HMAC-SHA512) and the reference is checked
          for idempotency.
        </div>
        <div className="mt-4 flex gap-2">
          <Button className="flex-1" onClick={() => setCheckout(null)}>Pay now</Button>
          <Button variant="ghost" className="flex-1" onClick={() => setCheckout(null)}>Cancel</Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
