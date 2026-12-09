# Ngemachaco

Storefront e-commerce untuk produk matcha, cokelat, dan perpaduan keduanya, dibangun dengan Next.js 14 App Router, Tailwind CSS, Framer Motion, Lenis, Zustand, dan Prisma (SQLite).

## Fitur Utama

- **Hero Belah Dua Interaktif**: Tampilan *split-screen* matcha dan cokelat dengan pembagi yang mengikuti kursor serta animasi tipografi per huruf.
- **Marquee & Sticky Scroll "Dua Rasa"**: Pita kategori bergerak dan bagian gulir 3 babak (*Matcha → Cokelat → Dua-duanya*) dengan transisi warna latar serta ilustrasi cakram berputar.
- **Katalog Produk Asimetris**: Grid responsif 12 kolom untuk 8 produk dengan filter kategori animasi (`Semua`, `Matcha`, `Matcha × Cokelat`, `Cokelat`, `Hampers`) dan tombol tambah cepat.
- **Keranjang Persisten & Checkout**: Drawer keranjang berbasis Zustand dengan indikator progres gratis ongkir (Rp500.000) dan modal checkout yang terhubung ke API order (`/api/orders`) dengan validasi serta kalkulasi harga *authoritative* di sisi server.

## Tech Stack

- **Framework**: Next.js 14 (App Router) & TypeScript
- **Styling**: Tailwind CSS
- **Animasi & Scroll**: Framer Motion & Lenis
- **State Management**: Zustand (`persist`)
- **Database & ORM**: SQLite & Prisma

## Struktur Direktori

```text
.
├── docs/
│   └── PRD.md
└── ngemachaco/
    ├── prisma/
    │   ├── schema.prisma
    │   └── seed.js
    ├── public/
    │   └── products/
    ├── src/
    │   ├── app/
    │   │   ├── api/
    │   │   │   ├── orders/
    │   │   │   └── products/
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── components/
    │   ├── lib/
    │   └── store/
    ├── .env.example
    ├── next.config.js
    ├── package.json
    └── tailwind.config.js
```

## Menjalankan Secara Lokal

```bash
cd ngemachaco
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Script `npm run dev` menjalankan Next.js dengan host `0.0.0.0`, sehingga aplikasi juga dapat diakses dari perangkat lain dalam jaringan lokal (LAN) melalui IP lokal komputer.

## Kontributor

- **Rafli Yuwan Igas Arima** ([@RapYwn](https://github.com/RapYwn))
