'use client'

import { create } from 'zustand'
import type { Category } from '@/lib/types'

interface ShopState {
  category: Category
  setCategory: (category: Category) => void
}

export const useShopStore = create<ShopState>()((set) => ({
  category: 'Semua',
  setCategory: (category) => set({ category }),
}))
