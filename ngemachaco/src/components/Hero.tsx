'use client'

import { useEffect, useRef } from 'react'
import {
  motion,
  animate,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
  type AnimationPlaybackControls,
} from 'framer-motion'
import { useShopStore } from '@/store/useShopStore'

const WORD = 'Ngemachaco'.split('')

type Tone = 'matcha' | 'cocoa'

function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.5 1.5C5.5 4.5 2.5 11 4 21.5c9-.8 16.5-6.8 17-17.5-3.2-1.4-6.3-2.6-8.5-2.5Z" />
      <path d="M5 20.5C8.5 14 12 10 17 7" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth=".8" strokeLinecap="round" />
    </svg>
  )
}

function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="6.2" ry="10" />
      <path d="M12 2.4c-2.6 3.2 2.6 6.4 0 9.6s2.6 6.4 0 9.6" fill="none" stroke="rgba(0,0,0,.3)" strokeWidth=".9" strokeLinecap="round" />
    </svg>
  )
}

function Layer({ tone, drift }: { tone: Tone; drift: MotionValue<number> }) {
  const matcha = tone === 'matcha'
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden px-[3vw] pb-[2vw] pt-28 md:pt-32 ${
        matcha ? 'bg-matcha-300 text-cocoa-900' : 'bg-cocoa-900 text-matcha-200'
      }`}
    >
      <motion.div style={{ x: drift }} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Leaf
          className={`absolute left-[8%] top-[24%] h-20 w-20 animate-floaty md:h-36 md:w-36 ${
            matcha ? 'text-matcha-600' : 'text-matcha-400'
          }`}
        />
        <Bean
          className={`absolute right-[12%] top-[20%] h-16 w-16 animate-floaty [--r:-20deg] [animation-delay:-2s] md:h-28 md:w-28 ${
            matcha ? 'text-cocoa-700' : 'text-cocoa-400'
          }`}
        />
        <Leaf
          className={`absolute bottom-[34%] right-[30%] hidden h-14 w-14 animate-floaty [--r:40deg] [animation-delay:-4s] md:block ${
            matcha ? 'text-matcha-500' : 'text-matcha-300'
          }`}
        />
        <Bean
          className={`absolute bottom-[40%] left-[24%] hidden h-12 w-12 animate-floaty [--r:30deg] [animation-delay:-5s] md:block ${
            matcha ? 'text-cocoa-500' : 'text-cocoa-300'
          }`}
        />
      </motion.div>

      <p className="relative max-w-[20ch] font-display text-3xl leading-[1.05] md:text-5xl">
        Matcha, cokelat, dan keduanya dalam satu gigitan.
      </p>

      <div
        aria-hidden="true"
        className="relative select-none whitespace-nowrap font-display text-[16.5vw] font-semibold leading-[0.9] tracking-[-0.045em]"
      >
        {WORD.map((letter, i) => (
          <span key={i} className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] pt-[0.04em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '115%', rotate: 6 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.055, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {letter}
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const idleRef = useRef<AnimationPlaybackControls | null>(null)
  const setCategory = useShopStore((s) => s.setCategory)

  const x = useMotionValue(50)
  const xs = useSpring(x, { stiffness: 90, damping: 18, mass: 0.6 })
  const clip = useTransform(xs, (v) => `inset(0 0 0 ${v}%)`)
  const dividerLeft = useTransform(xs, (v) => `${v}%`)
  const drift = useTransform(xs, (v) => (v - 50) * -0.9)

  useEffect(() => {
    if (reduce) return
    idleRef.current = animate(x, [36, 64, 36], { duration: 10, repeat: Infinity, ease: 'easeInOut' })
    return () => idleRef.current?.stop()
  }, [reduce, x])

  function onPointerMove(e: React.PointerEvent) {
    const el = sectionRef.current
    if (!el) return
    idleRef.current?.stop()
    const rect = el.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    x.set(Math.min(92, Math.max(8, pct)))
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={onPointerMove}
      className="relative min-h-[100svh] touch-pan-y overflow-hidden"
    >
      <h1 className="sr-only">Ngemachaco: matcha dan cokelat</h1>

      <Layer tone="matcha" drift={drift} />
      <motion.div className="absolute inset-0" style={{ clipPath: clip }} aria-hidden="true">
        <Layer tone="cocoa" drift={drift} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ left: dividerLeft }}
        className="pointer-events-none absolute bottom-0 top-0 z-10 w-px -translate-x-1/2 bg-foam/80"
      >
        <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foam text-cocoa-900 shadow-[0_8px_30px_rgba(31,19,12,0.25)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </div>
      </motion.div>

      <div className="absolute left-[3vw] top-[34%] z-20 flex flex-col items-start gap-3 sm:flex-row sm:items-center md:top-[35%]">
        <a
          href="#belanja"
          onClick={() => setCategory('Semua')}
          className="btn bg-foam text-cocoa-900 transition-colors hover:bg-matcha-100"
        >
          Belanja sekarang
        </a>
        <a href="#dua-rasa" className="btn border border-foam/40 bg-matcha-700 text-foam transition-colors hover:bg-matcha-800">
          Kenali dua rasa
        </a>
      </div>

      <p className="pointer-events-none absolute bottom-[1.6vw] right-[3vw] z-20 hidden rounded-full bg-foam px-4 py-2 text-xs font-medium text-cocoa-900 md:block">
        Gerakkan kursor untuk memilih rasa
      </p>
    </section>
  )
}
