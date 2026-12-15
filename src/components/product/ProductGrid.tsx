import type { Product } from '../../types'
import ProductCard from './ProductCard'
export default function ProductGrid({ products }: { products: Product[] }) {
  return <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 md:grid-cols-3 lg:gap-x-5 lg:gap-y-9 xl:grid-cols-4">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
}
