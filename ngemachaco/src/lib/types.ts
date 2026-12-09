export interface Product {
  id: string
  name: string
  slug: string
  category: string
  price: number
  description: string
  /** Free-form spec label shown under the name, e.g. "30 g" or "70% kakao". */
  cacaoPercentage: string
  image: string
  rating: number
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CartItem extends Product {
  quantity: number
}

export const PRODUCT_CATEGORIES = ['Matcha', 'Matcha × Cokelat', 'Cokelat', 'Hampers'] as const
export const CATEGORIES = ['Semua', ...PRODUCT_CATEGORIES] as const
export type Category = (typeof CATEGORIES)[number]
