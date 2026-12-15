export type Category = 'Hijab' | 'Pashmina' | 'Scarf' | 'Mukena'
export interface Product {
  id: number; name: string; category: Category; price: number; originalPrice?: number
  colors: string[]; material: string; size: string; included?: string
  images: string[]; isNew?: boolean; isBestseller?: boolean; stock: number
}
export interface CartItem { productId: number; color: string; qty: number }
export interface User { name: string; email: string }
