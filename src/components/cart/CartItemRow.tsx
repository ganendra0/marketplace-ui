import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import type { CartItem } from '../../types'
import { getProduct } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { rupiah } from '../../utils/format'
import Photo from '../common/Photo'
import QtyStepper from '../common/QtyStepper'
export default function CartItemRow({ item, index }: { item: CartItem; index: number }) {
  const { setQty, remove } = useCart(); const p = getProduct(item.productId)!
  return <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3 border-b border-line py-4 sm:grid-cols-[84px_minmax(0,1fr)_auto] sm:gap-4 sm:py-5">
    <Link to={`/product/${p.id}`} className="row-span-2 aspect-[3/4] sm:row-span-1"><Photo src={p.images[0]} alt={p.name} /></Link>
    <div><Link to={`/product/${p.id}`} className="font-medium">{p.name}</Link><p className="text-warm">{item.color} · {rupiah(p.price)}</p><div className="mt-2"><QtyStepper value={item.qty} onChange={(n) => setQty(index, n)} /></div></div>
    <div className="col-start-2 flex items-center justify-between gap-3 sm:col-start-auto sm:block sm:text-right">{rupiah(p.price * item.qty)}<button aria-label={`Remove ${p.name}`} onClick={() => remove(index)} className="flex items-center gap-1 text-sm text-warm underline sm:ml-auto sm:mt-2"><Trash2 size={14} />Remove</button></div></div>
}
