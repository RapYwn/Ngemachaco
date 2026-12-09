'use client'

import { motion } from 'framer-motion'

const LETTERS = [
  ...'Nge'.split('').map((c) => ({ c, tone: 'text-cocoa-300 hover:text-cocoa-100' })),
  ...'macha'.split('').map((c) => ({ c, tone: 'text-matcha-300 hover:text-matcha-100' })),
  ...'co'.split('').map((c) => ({ c, tone: 'text-cocoa-300 hover:text-cocoa-100' })),
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa-900 px-5 pb-6 pt-24 text-foam md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <p className="max-w-xs font-display text-2xl leading-snug md:col-span-1">
          Matcha, cokelat, dan keduanya dalam satu gigitan.
        </p>

        <nav aria-label="Footer" className="text-sm md:col-span-1">
          <h2 className="mb-4 font-semibold text-matcha-300">Jelajahi</h2>
          <ul className="space-y-3">
            <li>
              <a href="#dua-rasa" className="underline-offset-4 hover:underline">Dua rasa</a>
            </li>
            <li>
              <a href="#belanja" className="underline-offset-4 hover:underline">Belanja</a>
            </li>
            <li>
              <a href="#hero" className="underline-offset-4 hover:underline">Kembali ke atas</a>
            </li>
          </ul>
        </nav>

        <div className="text-sm md:col-span-1">
          <h2 className="mb-4 font-semibold text-matcha-300">Kontak</h2>
          <a href="mailto:halo@ngemachaco.example" className="underline-offset-4 hover:underline">
            halo@ngemachaco.example
          </a>
          <p className="mt-3 text-cocoa-200">Email demo. Ganti dengan kontak toko saat rilis.</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-20 flex select-none justify-center whitespace-nowrap font-display text-[17vw] font-semibold leading-[0.82] tracking-[-0.05em]"
      >
        {LETTERS.map(({ c, tone }, i) => (
          <span key={i} className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em]">
            <motion.span
              className={`inline-block cursor-default transition-colors duration-300 ${tone}`}
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              whileHover={{ y: '-6%', rotate: i % 2 ? 3 : -3 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-cocoa-200">© 2026 Ngemachaco</p>
    </footer>
  )
}
