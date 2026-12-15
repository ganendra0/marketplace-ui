import { getProduct } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { rupiah } from '../../utils/format'
import type { ReactNode } from 'react'
const Row = ({ a, b, cls = '' }: { a: ReactNode; b: ReactNode; cls?: string }) => <div className={`flex justify-between py-1 ${cls}`}><span>{a}</span><span>{b}</span></div>
export default function OrderSummary({ showItems = false, children }: { showItems?: boolean; children?: ReactNode }) {
  const c = useCart()
  return <aside className="self-start border border-line bg-white p-6">
    <h3 className="mb-3 text-3xl">Order Summary</h3>
    {showItems && c.items.map((x) => <Row key={x.productId + x.color} a={`${getProduct(x.productId)!.name} × ${x.qty}`} b={rupiah(getProduct(x.productId)!.price * x.qty)} />)}
    <Row a="Subtotal" b={rupiah(c.subtotal)} /><Row a="Discount" b={`−${rupiah(c.savings)}`} /><Row a="Shipping estimate" b={c.shipping ? rupiah(c.shipping) : 'Free'} />
    <Row a="Total" b={rupiah(c.total)} cls="mt-2 border-t border-line pt-3 text-lg font-medium" />{children}</aside>
}
