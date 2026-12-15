import { ChevronDown } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { CATEGORIES, CATEGORY_COPY, products } from '../data/products'
import { rupiah } from '../utils/format'
import PageTitle from '../components/common/PageTitle'
import ProductGrid from '../components/product/ProductGrid'
import EmptyState from '../components/common/EmptyState'
const SORTS: Record<string, string> = { new: 'Newest', best: 'Best Selling', low: 'Price: Low to High', high: 'Price: High to Low' }
export default function Shop() {
  const { category = 'All' } = useParams(); const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? '', sort = sp.get('sort') ?? '', max = Number(sp.get('max') ?? 0), color = sp.get('color') ?? '', stock = sp.get('stock') === '1'
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n) }
  const colors = [...new Set(products.flatMap((p) => p.colors.map((c) => c.split(' ')[0])))]
  const list = products.filter((p) => (category === 'All' || p.category === category || (category === 'New' && p.isNew) || (category === 'Sale' && p.originalPrice))
    && (!q || `${p.name} ${p.category} ${p.material}`.toLowerCase().includes(q.toLowerCase())) && (!max || p.price <= max) && (!color || p.colors.some((c) => c.includes(color))) && (!stock || p.stock > 0))
    .sort((a, b) => sort === 'new' ? b.id - a.id : sort === 'best' ? Number(!!b.isBestseller) - Number(!!a.isBestseller) : sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  const tabs = ['All', ...CATEGORIES, 'New', 'Sale']
  const sel = 'w-full appearance-none border border-line bg-white py-2 pl-3 pr-10'
  const selectWrap = 'relative w-full sm:w-auto'
  const arrow = <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-warm" />
  return <div className="wrap pb-20">
    <PageTitle title={category === 'All' ? 'All Pieces' : category === 'New' ? 'New Arrivals' : category} crumbs={category === 'All' ? ['Shop'] : ['Shop', category]} text={CATEGORY_COPY[category] ?? CATEGORY_COPY.All} />
    <div className="mb-6 flex gap-6 overflow-x-auto border-b border-line">{tabs.map((t) => <Link key={t} to={t === 'All' ? '/shop' : `/shop/${t}`} className={`whitespace-nowrap py-2.5 ${t === category ? 'border-b-[1.5px] border-charcoal' : 'text-warm'}`}>{t === 'All' ? 'All Products' : t === 'New' ? 'New Arrivals' : t}</Link>)}</div>
    <div className="mb-7 flex flex-wrap items-center gap-3">
      <div className={selectWrap}><select aria-label="Sort" className={sel} value={sort} onChange={(e) => set('sort', e.target.value)}><option value="">Recommended</option>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>{arrow}</div>
      <div className={selectWrap}><select aria-label="Price" className={sel} value={max || ''} onChange={(e) => set('max', e.target.value)}><option value="">Any price</option>{[75000, 100000, 150000, 300000].map((v) => <option key={v} value={v}>Up to {rupiah(v)}</option>)}</select>{arrow}</div>
      <div className={selectWrap}><select aria-label="Color" className={sel} value={color} onChange={(e) => set('color', e.target.value)}><option value="">All colors</option>{colors.map((c) => <option key={c}>{c}</option>)}</select>{arrow}</div>
      <label className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2"><input type="checkbox" checked={stock} onChange={(e) => set('stock', e.target.checked ? '1' : '')} /> In stock only</label>
      <span className="text-warm md:ml-auto">{list.length} items{q && ` for “${q}”`}</span></div>
    {list.length ? <ProductGrid products={list} /> : <EmptyState title="Nothing matches" text="Try removing a filter or searching for something else." cta="Clear filters" />}</div>
}
