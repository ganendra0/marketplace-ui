import { useCart } from '../context/CartContext'
import PageTitle from '../components/common/PageTitle'
import CartItemRow from '../components/cart/CartItemRow'
import OrderSummary from '../components/cart/OrderSummary'
import EmptyState from '../components/common/EmptyState'
import { LinkButton } from '../components/common/Button'
export default function Cart() {
  const { items } = useCart()
  if (!items.length) return <div className="wrap"><EmptyState title="Your bag is empty" text="Add a few pieces you love and they'll wait for you here." /></div>
  return <div className="wrap pb-20"><PageTitle title="Shopping Bag" crumbs={['Bag']} />
    <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]"><div>{items.map((x, i) => <CartItemRow key={x.productId + x.color} item={x} index={i} />)}<LinkButton to="/shop" variant="outline" className="mt-6">Continue Shopping</LinkButton></div>
      <OrderSummary><LinkButton to="/checkout" variant="rose" className="mt-4 w-full">Proceed to Checkout</LinkButton></OrderSummary></div></div>
}
