import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'
interface WishCtx { ids: number[]; has: (id: number) => boolean; toggle: (id: number) => void }
const Ctx = createContext<WishCtx | null>(null)
const isWishlist = (value: unknown): value is number[] => Array.isArray(value) && value.every(Number.isInteger)
export const useWishlist = () => { const c = useContext(Ctx); if (!c) throw new Error('useWishlist outside WishlistProvider'); return c }
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<number[]>('nz_wish', [], isWishlist)
  const toast = useToast()
  const toggle = (id: number) => { const on = ids.includes(id); setIds(on ? ids.filter((x) => x !== id) : [...ids, id]); toast(on ? 'Removed from wishlist' : 'Saved to wishlist') }
  return <Ctx.Provider value={{ ids, has: (id) => ids.includes(id), toggle }}>{children}</Ctx.Provider>
}
