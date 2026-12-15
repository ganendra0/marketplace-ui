import { products } from '../data/products'
import { useWishlist } from '../context/WishlistContext'
import PageTitle from '../components/common/PageTitle'
import ProductGrid from '../components/product/ProductGrid'
import EmptyState from '../components/common/EmptyState'
export default function Wishlist() {
  const { ids } = useWishlist(); const list = products.filter((p) => ids.includes(p.id))
  return <div className="wrap pb-20"><PageTitle title="Wishlist" crumbs={['Wishlist']} />{list.length ? <ProductGrid products={list} /> : <EmptyState title="No favorites yet" text="Tap the heart on any piece to save it." cta="Explore Collection" />}</div>
}
