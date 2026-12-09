import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { TwoFlavors } from '@/components/TwoFlavors'
import { ProductCatalog } from '@/components/ProductCatalog'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <TwoFlavors />
      <ProductCatalog />
      <Footer />
    </>
  )
}
