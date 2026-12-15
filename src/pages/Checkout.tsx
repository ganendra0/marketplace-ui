import { useState, type FormEvent, type ReactNode } from 'react'
import { useCart } from '../context/CartContext'
import { rupiah } from '../utils/format'
import PageTitle from '../components/common/PageTitle'
import OrderSummary from '../components/cart/OrderSummary'
import EmptyState from '../components/common/EmptyState'
import { Button, LinkButton } from '../components/common/Button'
const Field = ({ label, type = 'text', full = false }: { label: string; type?: string; full?: boolean }) => <label className={`grid gap-1 text-[13px] text-warm ${full ? 'sm:col-span-2' : ''}`}>{label}<input required type={type} className="field" /></label>
const Group = ({ title, children }: { title: string; children: ReactNode }) => <fieldset className="mb-8"><legend className="mb-3 font-serif text-3xl">{title}</legend>{children}</fieldset>
const Radios = ({ name, opts }: { name: string; opts: string[] }) => <>{opts.map((o, i) => <label key={o} className="mb-2 block border border-line bg-white px-4 py-3"><input type="radio" name={name} defaultChecked={!i} /> {o}</label>)}</>
export default function Checkout() {
  const { items, total, clear } = useCart(); const [order, setOrder] = useState('')
  if (order) return <div className="wrap"><EmptyState title="Thank you" text={`Order ${order} is placed. Please complete your payment within 24 hours.`} cta="Continue Shopping" /></div>
  if (!items.length) return <div className="wrap"><EmptyState title="Your bag is empty" text="Add a piece before checking out." /></div>
  const submit = (e: FormEvent) => { e.preventDefault(); setOrder('NZ' + Date.now().toString().slice(-6)); clear() }
  return <div className="wrap pb-20"><PageTitle title="Checkout" crumbs={['Checkout']} />
    <form onSubmit={submit} className="grid gap-12 md:grid-cols-[1.5fr_1fr]"><div>
      <Group title="Customer information"><div className="grid gap-3.5 sm:grid-cols-2"><Field label="Full name" full /><Field label="Email" type="email" /><Field label="Phone number" type="tel" /></div></Group>
      <Group title="Shipping address"><div className="grid gap-3.5 sm:grid-cols-2"><label className="grid gap-1 text-[13px] text-warm">Province<select className="field"><option>Jawa Timur</option><option>Jawa Barat</option><option>DKI Jakarta</option><option>Jawa Tengah</option></select></label><Field label="City" /><Field label="District" /><Field label="Postal code" /><Field label="Complete address" full /></div></Group>
      <Group title="Shipping method"><Radios name="ship" opts={['JNE Reguler · 2–3 days · ' + rupiah(18000), 'J&T Express · 2–4 days · ' + rupiah(16000), 'SiCepat BEST · 1–2 days · ' + rupiah(24000)]} /></Group>
      <Group title="Payment method"><Radios name="pay" opts={['Bank Transfer', 'Virtual Account', 'E-wallet (GoPay, OVO, DANA)', 'QRIS']} /></Group></div>
      <OrderSummary showItems><Button variant="rose" className="mt-4 w-full">Place Order · {rupiah(total)}</Button><LinkButton to="/cart" variant="outline" className="mt-2 w-full">Back to bag</LinkButton></OrderSummary></form></div>
}
