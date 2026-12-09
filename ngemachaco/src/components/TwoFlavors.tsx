'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useShopStore } from '@/store/useShopStore'
import type { Category } from '@/lib/types'

const STOPS = [0, 0.27, 0.4, 0.6, 0.73, 1]
const BG = ['#B6CC6C', '#B6CC6C', '#2F1D13', '#2F1D13', '#485B23', '#485B23']
const FG = ['#1F130C', '#1F130C', '#CFDF9C', '#CFDF9C', '#EFF1DF', '#EFF1DF']

interface Panel {
  title: string
  body: string
  cta: string
  category: Category
  fade: [number, number, number, number]
}

const PANELS: Panel[] = [
  {
    title: 'Matcha',
    body: 'Hijau terang, pahit yang lembut, ada manis tipis di ujung. Kocok dengan air hangat, atau campur susu dingin.',
    cta: 'Belanja matcha',
    category: 'Matcha',
    fade: [0, 0, 0.25, 0.33],
  },
  {
    title: 'Cokelat',
    body: 'Pekat, gurih, dengan aroma kakao panggang. Dari batang dark yang tegas sampai susu hazelnut yang ringan.',
    cta: 'Belanja cokelat',
    category: 'Cokelat',
    fade: [0.33, 0.42, 0.58, 0.67],
  },
  {
    title: 'Dua-duanya',
    body: 'Cokelat putih bertemu matcha. Manis yang creamy diseimbangkan pahit hijau, dalam satu batang atau satu truffle.',
    cta: 'Belanja campuran',
    category: 'Matcha × Cokelat',
    fade: [0.67, 0.75, 1, 1],
  },
]

function usePanelMotion(p: MotionValue<number>, fade: Panel['fade']) {
  const opacity = useTransform(p, fade, [0, 1, 1, 0])
  const y = useTransform(p, fade, [48, 0, 0, -48])
  const events = useTransform(opacity, (o) => (o > 0.5 ? 'auto' : 'none'))
  return { opacity, y, events }
}

function PanelText({ panel, p }: { panel: Panel; p: MotionValue<number> }) {
  const { opacity, y, events } = usePanelMotion(p, panel.fade)
  const setCategory = useShopStore((s) => s.setCategory)
  return (
    <motion.div style={{ opacity, y, pointerEvents: events }} className="absolute inset-0 flex flex-col justify-center">
      <h2 className="font-display text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
        {panel.title}
      </h2>
      <p className="mt-6 max-w-md text-lg leading-relaxed md:text-xl">{panel.body}</p>
      <a
        href="#belanja"
        onClick={() => setCategory(panel.category)}
        className="btn mt-8 w-fit border-2 border-current transition-colors hover:bg-foam hover:text-cocoa-900"
      >
        {panel.cta}
      </a>
    </motion.div>
  )
}

function DiscLayer({ panel, p, children }: { panel: Panel; p: MotionValue<number>; children: React.ReactNode }) {
  const { opacity } = usePanelMotion(p, panel.fade)
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      {children}
    </motion.div>
  )
}

function Index({ panel, p }: { panel: Panel; p: MotionValue<number> }) {
  const { opacity } = usePanelMotion(p, panel.fade)
  const o = useTransform(opacity, [0, 1], [0.35, 1])
  const w = useTransform(opacity, [0, 1], ['0.75rem', '2.5rem'])
  return (
    <motion.li style={{ opacity: o }} className="flex items-center gap-3 text-sm font-semibold">
      <motion.span style={{ width: w }} className="h-0.5 bg-current" />
      {panel.title}
    </motion.li>
  )
}

export function TwoFlavors() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const bg = useTransform(p, STOPS, BG)
  const color = useTransform(p, STOPS, FG)
  const rotate = useTransform(p, [0, 1], [0, 220])
  const scale = useTransform(p, [0, 0.33, 0.5, 0.67, 1], [0.92, 1, 0.92, 1, 1.04])

  return (
    <motion.section ref={ref} id="dua-rasa" style={{ backgroundColor: bg, color }} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 pt-20 md:flex-row md:gap-16 md:pt-0">
          <motion.div
            style={{ rotate, scale }}
            className="relative aspect-square w-[min(58vw,26rem)] shrink-0 md:w-[min(42vw,34rem)]"
            aria-hidden="true"
          >
            <DiscLayer panel={PANELS[0]} p={p}>
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <circle cx="200" cy="200" r="195" fill="#5F782B" />
                <circle cx="200" cy="200" r="172" fill="#7B9638" />
                <circle cx="200" cy="200" r="150" fill="#98B34A" />
                {[
                  [128, '210 120'],
                  [98, '150 110'],
                  [68, '90 80'],
                  [38, '50 40'],
                ].map(([r, d]) => (
                  <circle key={String(r)} cx="200" cy="200" r={Number(r)} fill="none" stroke="#E4ECC6" strokeWidth="9" strokeLinecap="round" strokeDasharray={String(d)} opacity=".85" />
                ))}
                <circle cx="200" cy="200" r="12" fill="#F3F6E6" />
              </svg>
            </DiscLayer>

            <DiscLayer panel={PANELS[1]} p={p}>
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <circle cx="200" cy="200" r="195" fill="#5B3A24" />
                <circle cx="200" cy="200" r="172" fill="#432A1B" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1="200" y1="200" x2="200" y2="30" stroke="#2F1D13" strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 30} 200 200)`} />
                ))}
                <circle cx="200" cy="200" r="92" fill="#764C2D" />
                <circle cx="200" cy="200" r="52" fill="#96683F" />
                <circle cx="200" cy="200" r="14" fill="#D4B8A1" />
              </svg>
            </DiscLayer>

            <DiscLayer panel={PANELS[2]} p={p}>
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <defs>
                  <clipPath id="disc-clip">
                    <circle cx="200" cy="200" r="195" />
                  </clipPath>
                </defs>
                <g clipPath="url(#disc-clip)">
                  <rect width="400" height="400" fill="#B6CC6C" />
                  <path d="M200 0c60 70-60 110 0 200s-60 130 0 200H400V0Z" fill="#432A1B" />
                  <path d="M200 0c60 70-60 110 0 200s-60 130 0 200" fill="none" stroke="#EFF1DF" strokeWidth="10" strokeLinecap="round" />
                  <circle cx="120" cy="150" r="22" fill="#98B34A" />
                  <circle cx="280" cy="260" r="22" fill="#764C2D" />
                </g>
              </svg>
            </DiscLayer>
          </motion.div>

          <div className="relative h-[19rem] w-full md:h-[28rem]">
            {PANELS.map((panel) => (
              <PanelText key={panel.title} panel={panel} p={p} />
            ))}
          </div>
        </div>

        <ul className="absolute bottom-6 left-6 hidden flex-col gap-2 md:flex" aria-hidden="true">
          {PANELS.map((panel) => (
            <Index key={panel.title} panel={panel} p={p} />
          ))}
        </ul>
      </div>
    </motion.section>
  )
}
