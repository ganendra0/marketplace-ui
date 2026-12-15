import type { Category, Product } from '../types'
// Product photos use image URLs selected to match each product category.
const PH = {
  hijabWhite: 'https://images.unsplash.com/photo-1545266241-3516e2a6e016?auto=format&fit=crop&w=1200&q=85',
  hijabIndonesian: 'https://images.unsplash.com/photo-1634707532472-00e23a3a5f43?auto=format&fit=crop&w=1200&q=85',
  modestPortrait: 'https://images.unsplash.com/photo-1765055821829-ca4520fea5f4?auto=format&fit=crop&w=1400&q=85',
  pashmina: 'https://images.unsplash.com/photo-1677478989068-38a2f447ab44?auto=format&fit=crop&w=1200&q=85',
  scarfPortrait: 'https://images.unsplash.com/photo-1550614412-40be4484c638?auto=format&fit=crop&w=1200&q=85',
  silkScarf: 'https://images.unsplash.com/photo-1677478863154-55ecce8c7536?auto=format&fit=crop&w=1200&q=85',
  floralScarf: 'https://down-my.img.susercontent.com/file/sg-11134201-821ea-mgn8uedsm1ala2',
  mukena: 'https://images.pexels.com/photos/36211965/pexels-photo-36211965.jpeg?auto=compress&cs=tinysrgb&w=1200',
  prayerSet: 'https://images.pexels.com/photos/7249400/pexels-photo-7249400.jpeg?auto=compress&cs=tinysrgb&w=1200',
}
export const img = (id: keyof typeof PH) => PH[id]
const im = (...keys: (keyof typeof PH)[]) => keys.map((key) => img(key))
export const CATEGORIES: Category[] = ['Hijab', 'Pashmina', 'Scarf', 'Mukena']
export const CATEGORY_IMAGE: Record<Category, string> = { Hijab: img('hijabIndonesian'), Pashmina: img('pashmina'), Scarf: img('floralScarf'), Mukena: img('mukena') }
export const CATEGORY_COPY: Record<string, string> = {
  Hijab: 'Lightweight, easy to shape and holds its structure through a long day.',
  Pashmina: 'Soft drape with a gentle sheen, made to layer over your outfit.',
  Scarf: 'Printed scarves with a fluid hand-feel, styled a dozen ways.',
  Mukena: 'Breathable and light for comfortable daily prayer.',
  All: 'The full Naylareza edit: hijabs, pashminas, scarves and mukena for every day.',
}
export const HERO_IMAGE = img('modestPortrait'), CAMPAIGN_IMAGE = img('floralScarf'), STORY_IMAGE = img('hijabWhite')
export const products: Product[] = [
  { id: 1, name: 'Astriella Mist Pashmina', category: 'Pashmina', price: 108000, originalPrice: 120000, colors: ['Mauve', 'Blush'], material: 'Ceruty Babydoll', size: '75 × 175 cm', images: im('pashmina', 'scarfPortrait', 'silkScarf'), isNew: true, isBestseller: true, stock: 30 },
  { id: 2, name: 'Signature Voal Square', category: 'Hijab', price: 79000, colors: ['Ivory', 'Blush', 'Charcoal'], material: 'Premium Voal', size: '115 × 115 cm', images: im('hijabIndonesian', 'hijabWhite', 'modestPortrait'), isNew: true, stock: 50 },
  { id: 3, name: 'Flowers Series Scarf', category: 'Scarf', price: 89000, originalPrice: 99000, colors: ['Pink Floral', 'Sage Floral'], material: 'Silk Satin Print', size: '110 × 110 cm', images: im('floralScarf', 'silkScarf', 'scarfPortrait'), isNew: true, isBestseller: true, stock: 22 },
  { id: 4, name: 'Premium Daily Hijab', category: 'Hijab', price: 58500, originalPrice: 65000, colors: ['Maroon', 'Ivory', 'Sand'], material: 'Polycotton', size: '110 × 110 cm', images: im('hijabWhite', 'hijabIndonesian', 'modestPortrait'), isBestseller: true, stock: 80 },
  { id: 5, name: 'Elegant Prayer Set', category: 'Mukena', price: 289000, colors: ['White', 'Soft Pink'], material: 'Rayon Fine Silk', size: 'All size (140 cm)', included: 'Bag, top, skirt', images: im('mukena', 'prayerSet', 'hijabWhite'), isNew: true, stock: 12 },
  { id: 6, name: 'Ashen Motif Hijab', category: 'Hijab', price: 58500, originalPrice: 65000, colors: ['Slate Blue', 'Ash'], material: 'Voal Print', size: '115 × 115 cm', images: im('hijabIndonesian', 'modestPortrait', 'hijabWhite'), stock: 44 },
  { id: 7, name: 'Lavanya Rose Pashmina', category: 'Pashmina', price: 96000, colors: ['Rose', 'Champagne'], material: 'Ceruty Premium', size: '75 × 175 cm', images: im('scarfPortrait', 'pashmina', 'silkScarf'), isBestseller: true, stock: 0 },
  { id: 8, name: 'Petite Perle Scarf', category: 'Scarf', price: 72000, originalPrice: 80000, colors: ['Pearl', 'Blush'], material: 'Cotton Voile', size: '105 × 105 cm', images: im('floralScarf', 'scarfPortrait', 'silkScarf'), stock: 35 },
  { id: 9, name: 'Daily Mukena Travel', category: 'Mukena', price: 215000, colors: ['White', 'Mauve'], material: 'Parachute Silk', size: 'All size (135 cm)', included: 'Pouch, top, skirt', images: im('prayerSet', 'mukena', 'hijabWhite'), isBestseller: true, stock: 18 },
]
export const getProduct = (id: number) => products.find((p) => p.id === id)
