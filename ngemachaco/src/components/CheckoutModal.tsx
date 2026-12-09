'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { formatRupiah, calculateShipping } from '@/lib/utils'

const FIELD =
  'w-full rounded-xl border border-cocoa-900/20 bg-white/60 px-4 py-3 text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:border-matcha-500 focus:outline-none focus:ring-2 focus:ring-matcha-300'

export function CheckoutModal() {
  const { items, checkoutOpen, closeCheckout, clearCart, subtotal } = useCartStore()
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [confirmed, setConfirmed] = useState({ totalAmount: 0, itemCount: 0, email: '', address: '' })
  const [formData, setFormData] = useState({ customerName: '', email: '', address: '' })
  const [errors, setErrors] = useState<Partial<typeof formData>>({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const total = subtotal()
  const shipping = calculateShipping(total)
  const grandTotal = total + shipping

  const handleClose = useCallback(() => {
    if (step === 'success') {
      setStep('form')
      setFormData({ customerName: '', email: '', address: '' })
    }
    setErrors({})
    setSubmitError('')
    closeCheckout()
  }, [step, closeCheckout])

  useEffect(() => {
    if (!checkoutOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && handleClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [checkoutOpen, handleClose])

  function validate() {
    const next: Partial<typeof formData> = {}
    if (!formData.customerName.trim()) next.customerName = 'Nama wajib diisi'
    if (!formData.email.trim()) next.email = 'Email wajib diisi'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Format email belum benar'
    if (!formData.address.trim()) next.address = 'Alamat wajib diisi'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setSubmitError('')
    try {
      const orderItems = items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      }))

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, totalAmount: grandTotal, items: orderItems }),
      })

      if (res.ok) {
        // Snapshot totals before clearing the cart so the confirmation shows the real order.
        setConfirmed({
          totalAmount: grandTotal,
          itemCount: orderItems.reduce((sum, i) => sum + i.quantity, 0),
          email: formData.email,
          address: formData.address,
        })
        setStep('success')
        clearCart()
      } else {
        const body = await res.json().catch(() => ({}))
        setSubmitError(body.error || 'Pesanan belum bisa dibuat. Coba lagi sebentar lagi.')
      }
    } catch {
      setSubmitError('Koneksi terputus. Periksa jaringan lalu coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-cocoa-900/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[81] flex items-center justify-center p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Checkout"
              data-lenis-prevent
              className="pointer-events-auto max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-foam text-cocoa-900 shadow-[0_30px_80px_rgba(31,19,12,0.35)]"
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 30 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="flex items-center justify-between p-6 pb-2">
                <h2 className="font-display text-3xl font-semibold tracking-tight">
                  {step === 'form' ? 'Checkout' : 'Pesanan diterima'}
                </h2>
                <button
                  onClick={handleClose}
                  className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-cocoa-900 hover:text-foam"
                  aria-label="Tutup"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {step === 'form' ? (
                <form onSubmit={handleSubmit} className="space-y-6 p-6" noValidate>
                  <div className="rounded-2xl bg-matcha-100 p-4">
                    <ul className="max-h-40 space-y-2 overflow-y-auto text-sm">
                      {items.map((item) => (
                        <li key={item.id} className="flex justify-between gap-4">
                          <span>
                            {item.name} <span className="text-cocoa-500">× {item.quantity}</span>
                          </span>
                          <span className="font-semibold">{formatRupiah(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 space-y-1 border-t border-cocoa-900/15 pt-3 text-sm">
                      <div className="flex justify-between">
                        <span>Ongkir</span>
                        <span className="font-semibold">{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="font-display text-lg font-semibold">Total</span>
                        <span className="font-display text-xl font-semibold">{formatRupiah(grandTotal)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="customerName" className="mb-1 block text-sm font-semibold">
                        Nama lengkap
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        autoComplete="name"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        aria-invalid={!!errors.customerName}
                        aria-describedby={errors.customerName ? 'err-name' : undefined}
                        className={`${FIELD} ${errors.customerName ? 'border-red-700' : ''}`}
                        placeholder="Nama penerima"
                      />
                      {errors.customerName && <p id="err-name" className="mt-1 text-sm text-red-800">{errors.customerName}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1 block text-sm font-semibold">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`${FIELD} ${errors.email ? 'border-red-700' : ''}`}
                        placeholder="nama@email.com"
                      />
                      {errors.email && <p id="err-email" className="mt-1 text-sm text-red-800">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="address" className="mb-1 block text-sm font-semibold">
                        Alamat pengiriman
                      </label>
                      <textarea
                        id="address"
                        rows={3}
                        autoComplete="street-address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        aria-invalid={!!errors.address}
                        aria-describedby={errors.address ? 'err-address' : undefined}
                        className={`${FIELD} resize-none ${errors.address ? 'border-red-700' : ''}`}
                        placeholder="Jalan, nomor, kota, kode pos"
                      />
                      {errors.address && <p id="err-address" className="mt-1 text-sm text-red-800">{errors.address}</p>}
                    </div>
                  </div>

                  {submitError && (
                    <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900">
                      {submitError}
                    </p>
                  )}

                  <button type="submit" disabled={submitting} className="btn-solid w-full disabled:opacity-60">
                    <span>{submitting ? 'Memproses...' : 'Buat pesanan'}</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-6 p-6 text-left">
                  <motion.div
                    className="grid h-20 w-20 place-items-center rounded-full bg-matcha-300 text-cocoa-900"
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                  >
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.5 }} />
                    </svg>
                  </motion.div>
                  <p className="text-lg leading-relaxed">
                    Terima kasih. Pesananmu tercatat dan konfirmasi akan dikirim ke{' '}
                    <strong className="font-semibold">{confirmed.email}</strong>.
                  </p>
                  <dl className="space-y-2 rounded-2xl bg-matcha-100 p-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt>Total</dt>
                      <dd className="font-semibold">{formatRupiah(confirmed.totalAmount)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Jumlah barang</dt>
                      <dd className="font-semibold">{confirmed.itemCount}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Dikirim ke</dt>
                      <dd className="text-right font-semibold">{confirmed.address}</dd>
                    </div>
                  </dl>
                  <button onClick={handleClose} className="btn-solid w-full">
                    <span>Lanjut belanja</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
