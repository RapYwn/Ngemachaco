'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'

export function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [count, setCount] = useState(0)
  const [bumpKey, setBumpKey] = useState(0)
  const lastY = useRef(0)
  const lastCount = useRef(0)
  const toggleCart = useCartStore((state) => state.toggleCart)

  // Hide while scrolling down, return on scroll up so the cart stays reachable.
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const delta = latest - lastY.current
    if (latest > 160 && delta > 4) setHidden(true)
    else if (delta < -4 || latest < 160) setHidden(false)
    lastY.current = latest
  })

  useEffect(() => {
    const sync = (n: number) => {
      if (n > lastCount.current) setBumpKey((k) => k + 1)
      lastCount.current = n
      setCount(n)
    }
    sync(useCartStore.getState().itemCount())
    return useCartStore.subscribe((state) =>
      sync(state.items.reduce((sum, item) => sum + item.quantity, 0))
    )
  }, [])

  return (
    <motion.header
      animate={{ y: hidden ? '-140%' : 0 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed inset-x-3 top-3 z-50 md:inset-x-6 md:top-5"
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-cocoa-900/10 bg-foam/90 px-5 py-3 backdrop-blur-md"
      >
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-cocoa-900">
          Nge<span className="text-matcha-600">macha</span>co
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="#dua-rasa" className="group relative py-1">
            Dua rasa
            <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cocoa-900 transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
          <Link href="#belanja" className="group relative py-1">
            Belanja
            <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cocoa-900 transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </div>

        <button
          onClick={toggleCart}
          className="relative flex items-center gap-2 rounded-full bg-cocoa-900 py-2 pl-4 pr-3 text-sm font-semibold text-foam transition-colors hover:bg-matcha-700"
          aria-label={`Buka keranjang, ${count} barang`}
        >
          Keranjang
          <span
            key={bumpKey}
            className={`flex h-6 min-w-6 items-center justify-center rounded-full bg-matcha-300 px-1.5 text-xs font-bold text-cocoa-900 ${
              bumpKey > 0 ? 'animate-bump' : ''
            }`}
          >
            {count > 99 ? '99+' : count}
          </span>
        </button>
      </nav>
    </motion.header>
  )
}
