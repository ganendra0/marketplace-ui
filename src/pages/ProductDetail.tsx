import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProduct, products } from '../data/products'
import { discountPct, rupiah } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import PageTitle from '../components/common/PageTitle'
import ProductGallery from '../components/product/ProductGallery'
import ProductGrid from '../components/product/ProductGrid'
import QtyStepper from '../components/common/QtyStepper'
import SectionHeading from '../components/common/SectionHeading'
import EmptyState from '../components/common/EmptyState'
import { Button } from '../components/common/Button'
export default function ProductDetail() {
  const { id } = useParams(); const p = getProduct(Number(id))
  const [color, setColor] = useState(''), [qty, setQty] = useState(1)
  const { add } = useCart(), w = useWishlist(), nav = useNavigate()
  if (!p) return <div className="wrap"><EmptyState title="Piece not found" text="This product is no longer available." cta="Back to shop" /></div>
  const c = color || p.colors[0], d = discountPct(p), mukena = p.category === 'Mukena'
  const specs: [string, string][] = [['Material', p.material], [mukena ? 'Size' : 'Dimensions', p.size], ...(p.included ? [['Included', p.included] as [string, string]] : []),
    ['Texture', mukena ? 'Cool, breathable, comfortable all day' : 'Soft with a light sheen'], ['Styling', mukena ? 'Pair with a prayer mat and travel pouch' : 'Pin once, drape and layer over an inner'], ['Shipping', 'Ships in 1–2 working days across Indonesia']]
  const related = [...products.filter((x) => x.category === p.category && x.id !== p.id), ...products.filter((x) => x.category !== p.category)].slice(0, 4)
  const heart = <Heart size={18} className={w.has(p.id) ? 'fill-rose text-rose' : ''} />
  return <div className="wrap pb-24 md:pb-20" key={p.id}>
    <PageTitle title="" crumbs={[p.category, p.name]} />
    <div className="grid min-w-0 gap-8 md:grid-cols-[1.25fr_1fr] md:gap-10 lg:gap-12"><ProductGallery images={p.images} name={p.name} />
      <div className="min-w-0"><p className="text-sm text-warm">{p.category}</p><h1 className="my-1.5 break-words text-4xl md:text-5xl">{p.name}</h1><p className="text-sm sm:text-base">★★★★★ <span className="text-warm">4.9 · 128 reviews</span></p>
        <p className="my-3 text-2xl">{rupiah(p.price)}{p.originalPrice && <><s className="mx-2 text-base text-warm">{rupiah(p.originalPrice)}</s><em className="bg-rosewood px-2 py-0.5 text-xs not-italic text-white">-{d}%</em></>}</p>
        <p className="text-warm">Soft, elegant and easy to wear every day. Designed to complement your individuality.</p>
        <p className="mt-5">Color: <b className="font-medium">{c}</b></p>
        <div className="mb-5 mt-2 flex flex-wrap gap-2">{p.colors.map((x) => <button key={x} onClick={() => setColor(x)} className={`border bg-white px-4 py-2 ${x === c ? 'border-charcoal' : 'border-line'}`}>{x}</button>)}</div>
        <p className={`mb-2 ${p.stock < 20 ? 'font-medium text-mocha' : 'text-warm'}`}>{p.stock ? (p.stock < 20 ? `Only ${p.stock} left` : 'In stock') : 'Sold out'}</p>
        <div className="my-5 grid grid-cols-[auto_minmax(0,1fr)] gap-3"><QtyStepper value={qty} onChange={setQty} /><Button variant="rose" className="min-w-0 px-4" onClick={() => add(p.id, c, qty)}>Add to Cart</Button></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"><Button className="min-w-0 px-4" onClick={() => add(p.id, c, qty) && nav('/checkout')}>Buy Now</Button><Button variant="outline" className="px-4" onClick={() => w.toggle(p.id)}>{heart} Wishlist</Button></div>
        <table className="my-6 w-full"><tbody>{specs.map(([k, v]) => <tr key={k} className="border-b border-line"><td className="w-2/5 py-2.5 text-warm">{k}</td><td>{v}</td></tr>)}</tbody></table>
        {['Dewi A.|Fabric is lovely and the color matches the photos. Easy to style.', 'Nadya R.|Packaging was neat and delivery was fast.'].map((r) => <div key={r} className="border-t border-line py-4"><b className="font-medium">{r.split('|')[0]}</b> ★★★★★<br />{r.split('|')[1]}</div>)}</div></div>
    <div className="mt-16"><SectionHeading title="You May Also Like" /><ProductGrid products={related} /></div>
    <div className="fixed inset-x-0 bottom-0 z-[15] flex gap-2.5 border-t border-line bg-white p-3 md:hidden"><Button variant="outline" aria-label="Wishlist" onClick={() => w.toggle(p.id)}>{heart}</Button><Button variant="rose" className="flex-1" onClick={() => add(p.id, c, qty)}>Add to Cart · {rupiah(p.price * qty)}</Button></div></div>
}
