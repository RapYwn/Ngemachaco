'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { useShopStore } from '@/store/useShopStore'
import { formatRupiah } from '@/lib/utils'
import { CATEGORIES, type Product } from '@/lib/types'

const ORDER = [
  'matcha-seremonial',
  'batang-putih-matcha',
  'dark-70',
  'latte-mix-matcha',
  'truffle-matcha',
  'susu-hazelnut',
  'set-kocok-matcha',
  'hampers-dua-rasa',
]

function getSlot(index: number, total: number): { span: string; height: string } {
  if (total === 1) return { span: 'md:col-span-12', height: 'md:h-[32rem]' }
  if (total === 2) {
    return index === 0
      ? { span: 'md:col-span-7', height: 'md:h-[30rem]' }
      : { span: 'md:col-span-5', height: 'md:h-[30rem]' }
  }
  if (total === 3) return { span: 'md:col-span-4', height: 'md:h-[26rem]' }
  if (index === 0) return { span: 'md:col-span-7', height: 'md:h-[30rem]' }
  if (index === 1) return { span: 'md:col-span-5', height: 'md:h-[30rem]' }
  return { span: 'md:col-span-4', height: 'md:h-[26rem]' }
}

const TINT: Record<string, string> = {
  Matcha: 'bg-matcha-200',
  'Matcha × Cokelat': 'bg-matcha-300',
  Cokelat: 'bg-cocoa-200',
  Hampers: 'bg-cocoa-100',
}

function sortProducts(list: Product[]) {
  const rank = (slug: string) => {
    const i = ORDER.indexOf(slug)
    return i === -1 ? ORDER.length : i
  }
  return [...list].sort((a, b) => rank(a.slug) - rank(b.slug))
}

export function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const category = useShopStore((s) => s.category)
  const setCategory = useShopStore((s) => s.setCategory)

  const load = useCallback(async () => {
    setLoading(true)
    setFailed(false)
    try {
      const res = await fetch('/api/products')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setProducts(sortProducts(await res.json()))
    } catch (error) {
      console.error('Failed to fetch products:', error)
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const visible = category === 'Semua' ? products : products.filter((p) => p.category === category)

  return (
    <section id="belanja" className="relative bg-foam px-5 pb-28 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-[clamp(3.5rem,12vw,10rem)] font-semibold leading-[0.85] tracking-[-0.045em]"
          >
            Belanja
          </motion.h2>
          <p className="text-sm font-medium text-cocoa-600" aria-live="polite">
            {loading ? 'Memuat produk' : `${visible.length} produk`}
          </p>
        </div>

        <LayoutGroup>
          <div className="mt-12 flex gap-6 overflow-x-auto border-b border-cocoa-900/15 pb-px md:gap-10" role="group" aria-label="Filter kategori">
            {CATEGORIES.map((cat) => {
              const active = cat === category
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`relative shrink-0 pb-4 text-base font-semibold transition-colors md:text-lg ${
                    active ? 'text-cocoa-900' : 'text-cocoa-400 hover:text-cocoa-700'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-matcha-500"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </LayoutGroup>

        {loading ? (
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-12" aria-hidden="true">
            {[0, 1, 2].map((i) => {
              const l = getSlot(i, 8)
              return (
                <div key={i} className={`${l.span} animate-pulse`}>
                  <div className={`h-80 rounded-[1.75rem] bg-cocoa-100 ${l.height}`} />
                  <div className="mt-4 h-5 w-2/3 rounded bg-cocoa-100" />
                </div>
              )
            })}
          </div>
        ) : failed ? (
          <div className="mt-16 flex flex-col items-start gap-4">
            <p className="text-lg">Produk belum bisa dimuat. Periksa koneksi lalu coba lagi.</p>
            <button onClick={load} className="btn-solid">
              <span>Muat ulang</span>
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {visible.map((product, i) => (
                <ProductTile key={product.id} product={product} index={i} total={visible.length} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && !failed && visible.length === 0 && (
          <p className="mt-16 text-lg">Belum ada produk di kategori ini.</p>
        )}
      </div>
    </section>
  )
}

function ProductTile({ product, index, total }: { product: Product; index: number; total: number }) {
  const addItem = useCartStore((s) => s.addItem)
  const [broken, setBroken] = useState(false)
  const [added, setAdded] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const slot = getSlot(index, total)
  const tint = TINT[product.category] ?? 'bg-cocoa-100'

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleAdd() {
    addItem(product)
    setAdded(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group flex flex-col ${slot.span}`}
    >
      <div className={`relative h-80 overflow-hidden rounded-[1.75rem] ${tint} ${slot.height}`}>
        {broken ? (
          <div className="grid h-full place-items-center font-display text-8xl font-semibold text-cocoa-900/30">
            {product.name.charAt(0)}
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
        )}

        <button
          onClick={handleAdd}
          aria-label={`Tambah ${product.name} ke keranjang`}
          className="absolute bottom-4 right-4 flex h-12 items-center overflow-hidden rounded-full bg-foam text-cocoa-900 shadow-[0_8px_24px_rgba(31,19,12,0.2)] transition-colors hover:bg-matcha-300 focus-visible:bg-matcha-300 active:scale-95"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center">
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.svg key="ok" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 13l4 4L19 7" />
                </motion.svg>
              ) : (
                <motion.svg key="plus" initial={{ scale: 0, rotate: 40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </motion.svg>
              )}
            </AnimatePresence>
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold transition-all duration-500 group-hover:max-w-40 group-hover:pr-5 group-focus-within:max-w-40 group-focus-within:pr-5">
            {added ? 'Ditambahkan' : 'Tambah'}
          </span>
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-cocoa-500">
            {product.category} · {product.cacaoPercentage}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
            {product.name}
          </h3>
        </div>
        <p className="shrink-0 pt-1 font-display text-xl font-medium">{formatRupiah(product.price)}</p>
      </div>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-cocoa-700">{product.description}</p>
    </motion.article>
  )
}
