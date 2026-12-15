import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { products } from '../data/products'
import { rupiah } from '../utils/format'
import PageTitle from '../components/common/PageTitle'
import ProductGrid from '../components/product/ProductGrid'
import { Button } from '../components/common/Button'
type Status = 'Pending Payment' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
const ORDERS: { no: string; status: Status; item: string; total: number }[] = [
  { no: 'NZ104822', status: 'Delivered', item: 'Astriella Mist Pashmina', total: 108000 }, { no: 'NZ104911', status: 'Shipped', item: 'Elegant Prayer Set', total: 289000 },
  { no: 'NZ105006', status: 'Pending Payment', item: 'Signature Voal Square', total: 79000 }, { no: 'NZ103310', status: 'Processing', item: 'Flowers Series Scarf', total: 89000 }, { no: 'NZ101200', status: 'Cancelled', item: 'Ashen Motif Hijab', total: 58500 }]
const TABS = ['Profile', 'Addresses', 'Orders', 'Wishlist', 'Settings'] as const
export default function Account() {
  const { user, logout } = useAuth(), toast = useToast(), { ids } = useWishlist(); const [tab, setTab] = useState<(typeof TABS)[number]>('Orders')
  if (!user) return <Navigate to="/login" replace />
  return <div className="wrap pb-20"><PageTitle title="My Account" crumbs={['Account']} />
    <div className="grid gap-10 md:grid-cols-[200px_1fr]"><nav className="flex gap-4 overflow-x-auto md:block">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`block whitespace-nowrap border-b border-line py-2.5 text-left md:w-full ${t === tab ? '' : 'text-warm'}`}>{t}</button>)}</nav>
      <div><h2 className="mb-4 text-4xl">{tab}</h2>
        {tab === 'Profile' && <><p className="text-xl">{user.name}</p><p className="text-warm">{user.email}</p></>}
        {tab === 'Addresses' && <div className="border border-line bg-white p-6">Jl. Contoh No. 12, Wonokromo<br />Surabaya, Jawa Timur 60243<br /><button className="mt-2 underline" onClick={() => toast('Address editing is not in this prototype')}>Edit</button></div>}
        {tab === 'Orders' && ORDERS.map((o) => <div key={o.no} className="flex flex-wrap justify-between gap-3 border-t border-line py-4"><div><b className="font-medium">{o.no}</b><br />{o.item}<br /><span className="text-warm">{rupiah(o.total)}</span></div><div className="text-right"><span className="bg-champagne px-2.5 py-0.5 text-xs">{o.status}</span><br /><button className="mt-1.5 underline" onClick={() => toast(`${o.no}: ${o.status}`)}>Track order</button></div></div>)}
        {tab === 'Wishlist' && (ids.length ? <ProductGrid products={products.filter((p) => ids.includes(p.id))} /> : <p>Nothing saved yet.</p>)}
        {tab === 'Settings' && <Button variant="outline" onClick={() => { logout(); toast('Logged out') }}>Log out</Button>}</div></div></div>
}
