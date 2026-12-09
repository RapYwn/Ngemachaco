import type { Metadata, Viewport } from 'next'
import { Fraunces, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import { LenisProvider } from '@/components/LenisProvider'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/CartDrawer'
import { CheckoutModal } from '@/components/CheckoutModal'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT', 'WONK'],
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ngemachaco | Matcha dan cokelat',
  description:
    'Toko online matcha, cokelat, dan campuran keduanya. Belanja bubuk matcha, batang cokelat, truffle, dan hampers.',
  keywords: ['ngemachaco', 'matcha', 'cokelat', 'truffle', 'hampers', 'matcha latte'],
  authors: [{ name: 'Ngemachaco' }],
  openGraph: {
    title: 'Ngemachaco | Matcha dan cokelat',
    description: 'Toko online matcha, cokelat, dan campuran keduanya.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#B6CC6C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${fraunces.variable} ${bricolage.variable} lenis`}>
      <body className="min-h-screen">
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <CartDrawer />
          <CheckoutModal />
        </LenisProvider>
      </body>
    </html>
  )
}
