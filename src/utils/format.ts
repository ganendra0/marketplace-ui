import type { Product } from '../types'
export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')
export const discountPct = (p: Product) => (p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0)
