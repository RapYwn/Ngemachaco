'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { formatRupiah, FREE_SHIPPING_THRESHOLD, calculateShipping } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, closeCart, openCheckout, removeItem, updateQuantity, subtotal, itemCount } = useCartStore()
  const total = subtotal()
  const shipping = calculateShipping(total)
  const grandTotal = total + shipping
  const count = itemCount()
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - total)
  const progress = Math.min(1, total / FREE_SHIPPING_THRESHOLD)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-cocoa-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang belanja"
            className="fixed bottom-0 right-0 top-0 z-[71] flex w-full max-w-md flex-col bg-foam text-cocoa-900 shadow-[-20px_0_60px_rgba(31,19,12,0.25)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-cocoa-900/10 p-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Keranjang <span className="text-matcha-600">{count}</span>
              </h2>
              <button
                onClick={closeCart}
                className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-cocoa-900 hover:text-foam"
                aria-label="Tutup keranjang"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-cocoa-900/10 px-6 py-4">
                <p className="text-sm font-medium">
                  {remaining === 0
                    ? 'Gratis ongkir untuk pesanan ini'
                    : `Tambah ${formatRupiah(remaining)} lagi untuk gratis ongkir`}
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-cocoa-900/10">
                  <motion.div
                    className="h-full rounded-full bg-matcha-400"
                    initial={false}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-start justify-center">
                  <p className="font-display text-4xl font-semibold leading-tight tracking-tight">
                    Keranjangmu masih kosong.
                  </p>
                  <p className="mt-3 text-cocoa-600">Pilih matcha, cokelat, atau keduanya.</p>
                  <button onClick={closeCart} className="btn-solid mt-8">
                    <span>Lihat produk</span>
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4"
                      >
                        <img src={item.image} alt="" className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg font-semibold leading-tight">{item.name}</h3>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="shrink-0 text-xs font-semibold text-cocoa-500 underline-offset-4 hover:text-cocoa-900 hover:underline"
                              aria-label={`Hapus ${item.name}`}
                            >
                              Hapus
                            </button>
                          </div>
                          <p className="text-xs text-cocoa-500">{item.cacaoPercentage}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-full border border-cocoa-900/20">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="grid h-9 w-9 place-items-center rounded-full text-lg transition-colors hover:bg-cocoa-900 hover:text-foam"
                                aria-label={`Kurangi ${item.name}`}
                              >
                                −
                              </button>
                              <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="grid h-9 w-9 place-items-center rounded-full text-lg transition-colors hover:bg-cocoa-900 hover:text-foam"
                                aria-label={`Tambah ${item.name}`}
                              >
                                +
                              </button>
                            </div>
                            <span className="font-display text-lg font-medium">{formatRupiah(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-cocoa-900/10 bg-matcha-100 p-6">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatRupiah(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Ongkir</span>
                  <span className="font-semibold">{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-cocoa-900/15 pt-3">
                  <span className="font-display text-xl font-semibold">Total</span>
                  <span className="font-display text-2xl font-semibold">{formatRupiah(grandTotal)}</span>
                </div>
                <button onClick={openCheckout} className="btn-solid w-full">
                  <span>Lanjut ke pembayaran</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
