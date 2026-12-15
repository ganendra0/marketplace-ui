import { createContext, useContext, type ReactNode } from 'react'
import type { CartItem } from '../types'
import { getProduct } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'
interface CartCtx {
  items: CartItem[]; count: number; subtotal: number; savings: number; shipping: number; total: number
  add: (productId: number, color?: string, qty?: number) => boolean
  setQty: (i: number, qty: number) => void; remove: (i: number) => void; clear: () => void
}
const Ctx = createContext<CartCtx | null>(null)
const isCart = (value: unknown): value is CartItem[] => Array.isArray(value) && value.every((item) =>
  !!item && typeof item === 'object' && Number.isInteger(item.productId) && typeof item.color === 'string' && Number.isInteger(item.qty) && item.qty > 0)
export const useCart = () => { const c = useContext(Ctx); if (!c) throw new Error('useCart outside CartProvider'); return c }
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('nz_cart', [], isCart)
  const toast = useToast()
  const add: CartCtx['add'] = (productId, color, qty = 1) => {
    const p = getProduct(productId); if (!p) return false
    if (!p.stock) { toast('Sorry, this item is sold out'); return false }
    const c = color ?? p.colors[0]
    setItems((s) => s.some((x) => x.productId === productId && x.color === c) ? s.map((x) => x.productId === productId && x.color === c ? { ...x, qty: x.qty + qty } : x) : [...s, { productId, color: c, qty }])
    toast('Added to your bag'); return true
  }
  const live = items.filter((x) => getProduct(x.productId))
  const subtotal = live.reduce((a, x) => a + getProduct(x.productId)!.price * x.qty, 0)
  const savings = live.reduce((a, x) => { const p = getProduct(x.productId)!; return a + ((p.originalPrice ?? p.price) - p.price) * x.qty }, 0)
  const shipping = subtotal && subtotal < 250000 ? 18000 : 0
  return <Ctx.Provider value={{ items: live, count: live.reduce((a, x) => a + x.qty, 0), subtotal, savings, shipping, total: subtotal + shipping, add,
    setQty: (i, q) => setItems((s) => s.map((x, j) => j === i ? { ...x, qty: Math.max(1, q) } : x)), remove: (i) => setItems((s) => s.filter((_, j) => j !== i)), clear: () => setItems([]) }}>{children}</Ctx.Provider>
}
