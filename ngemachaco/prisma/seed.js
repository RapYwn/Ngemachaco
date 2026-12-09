// prisma/seed.js
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

// `cacaoPercentage` holds a short spec label (weight, cacao %, contents).
// `rating` is required by the schema but is not shown in the UI.
const products = [
  {
    name: 'Matcha Seremonial',
    slug: 'matcha-seremonial',
    category: 'Matcha',
    price: 185000,
    description: 'Bubuk matcha dalam kaleng. Kocok dengan chasen untuk matcha panas, pahit lembut dan hijau terang.',
    cacaoPercentage: 'Kaleng 30 g',
    image: '/products/matcha-seremonial.jpg',
    rating: 0,
    featured: true,
  },
  {
    name: 'Latte Mix Matcha',
    slug: 'latte-mix-matcha',
    category: 'Matcha',
    price: 125000,
    description: 'Campuran matcha dan susu bubuk. Seduh dengan air atau susu, panas maupun dingin.',
    cacaoPercentage: 'Pouch 200 g',
    image: '/products/latte-mix-matcha.jpg',
    rating: 0,
    featured: false,
  },
  {
    name: 'Set Kocok Matcha',
    slug: 'set-kocok-matcha',
    category: 'Matcha',
    price: 245000,
    description: 'Mangkuk keramik, chasen bambu, dan sendok chashaku. Semua yang dibutuhkan untuk menyeduh matcha di rumah.',
    cacaoPercentage: '3 alat',
    image: '/products/set-kocok-matcha.jpg',
    rating: 0,
    featured: false,
  },
  {
    name: 'Batang Putih Matcha',
    slug: 'batang-putih-matcha',
    category: 'Matcha × Cokelat',
    price: 78000,
    description: 'Cokelat putih dengan pusaran matcha. Creamy di awal, pahit hijau di akhir.',
    cacaoPercentage: 'Batang 85 g',
    image: '/products/batang-putih-matcha.jpg',
    rating: 0,
    featured: true,
  },
  {
    name: 'Truffle Matcha',
    slug: 'truffle-matcha',
    category: 'Matcha × Cokelat',
    price: 165000,
    description: 'Truffle ganache cokelat gelap, ditaburi bubuk matcha. Isi 9 butir.',
    cacaoPercentage: 'Isi 9',
    image: '/products/truffle-matcha.jpg',
    rating: 0,
    featured: false,
  },
  {
    name: 'Dark 70%',
    slug: 'dark-70',
    category: 'Cokelat',
    price: 65000,
    description: 'Cokelat gelap 70% kakao dengan taburan nibs. Patah tegas, rasa kakao panggang.',
    cacaoPercentage: '70% kakao, 70 g',
    image: '/products/dark-70.jpg',
    rating: 0,
    featured: false,
  },
  {
    name: 'Susu Hazelnut',
    slug: 'susu-hazelnut',
    category: 'Cokelat',
    price: 68000,
    description: 'Cokelat susu dengan hazelnut panggang utuh. Manis, gurih, dan renyah.',
    cacaoPercentage: 'Batang 70 g',
    image: '/products/susu-hazelnut.jpg',
    rating: 0,
    featured: false,
  },
  {
    name: 'Hampers Dua Rasa',
    slug: 'hampers-dua-rasa',
    category: 'Hampers',
    price: 450000,
    description: 'Satu kaleng matcha, dua batang cokelat, dan truffle matcha dalam kotak kraft.',
    cacaoPercentage: '1 kotak',
    image: '/products/hampers-dua-rasa.jpg',
    rating: 0,
    featured: true,
  },
]

async function main() {
  console.log('Seeding database...')

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    })
    console.log(`+ ${product.name}`)
  }

  // Remove the old chocolate-only catalog unless an order still references it.
  const removed = await prisma.product.deleteMany({
    where: {
      slug: { notIn: products.map((p) => p.slug) },
      orderItems: { none: {} },
    },
  })
  console.log(`Removed ${removed.count} outdated products`)

  console.log('Seeding completed')
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
