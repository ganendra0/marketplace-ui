import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { discountPct, rupiah } from '../../utils/format'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import Photo from '../common/Photo'
export default function ProductCard({ product: p }: { product: Product }) {
  const { add } = useCart(); const w = useWishlist(); const d = discountPct(p)
  const tag = d ? `-${d}%` : p.isBestseller ? 'Bestseller' : p.isNew ? 'New' : ''
  return <article className="group bg-white">
    <Link to={`/product/${p.id}`} className="block">
      <div className="relative aspect-[3/4] overflow-hidden bg-champagne">
        <Photo src={p.images[0]} alt={`${p.name} — ${p.category}`} className="transition-transform duration-700 group-hover:scale-105" />
        {tag && <span className={`absolute left-2.5 top-2.5 px-2 py-0.5 text-xs ${d ? 'bg-rosewood text-white' : 'bg-white'}`}>{tag}</span>}
        {!p.stock && <span className="absolute bottom-2.5 left-2.5 bg-white px-2 py-0.5 text-xs">Sold out</span>}
        <button aria-label={w.has(p.id) ? 'Remove from wishlist' : 'Add to wishlist'} onClick={(e) => { e.preventDefault(); w.toggle(p.id) }} className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/85">
          <Heart size={18} className={w.has(p.id) ? 'fill-rose text-rose' : ''} /></button>
        <button onClick={(e) => { e.preventDefault(); add(p.id) }} className="absolute inset-x-0 bottom-0 hidden translate-y-full border-t border-line bg-white py-3 text-center transition-transform group-hover:translate-y-0 md:block">Quick add</button>
      </div>
      <h3 className="min-h-[2.75rem] px-3 pt-3 font-sans text-[15px] font-medium leading-5">{p.name}</h3>
      <p className="px-3 pb-3 text-warm"><span className="text-espresso">{rupiah(p.price)}</span>{p.originalPrice && <s className="ml-2 text-sm">{rupiah(p.originalPrice)}</s>}</p>
    </Link></article>
}
