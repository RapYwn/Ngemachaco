# PRD — Matcha Premium E-Commerce Web

## 1. Project Overview

**Nama brand:** `Ngemachaco`  
**Jenis produk:** E-commerce / direct-to-consumer untuk produk matcha premium  
**Target demo:** Localhost + jaringan LAN lokal  
**Target perangkat:** Desktop, laptop, tablet, mobile  
**Tujuan utama:** Membuat website penjualan matcha yang terasa seperti brand premium sungguhan, bukan template generik atau website yang terlihat dibuat AI.

Website harus menggabungkan:
- Visual editorial/luxury
- Fotografi produk yang kuat
- Typography premium
- Micro-interaction yang halus
- Smooth scrolling
- Storytelling berbasis scroll
- Product browsing dan checkout flow
- Backend full-stack
- Admin untuk pengelolaan produk/order
- Demo yang bisa diakses komputer lain dalam jaringan lokal

---

## 2. Product Vision

Website harus memberikan kesan:

> **Premium Japanese-inspired matcha brand + modern editorial e-commerce + cinematic web experience.**

Bukan sekadar "website jual bubuk matcha".

Pengunjung harus merasa seperti sedang masuk ke sebuah brand lifestyle premium.

### Karakter visual

**Keywords:**
- Japanese minimalism
- Premium
- Organic
- Editorial
- Modern
- Calm
- Cinematic
- Warm
- Natural
- Sophisticated

### Hindari

Jangan membuat website yang terlihat seperti:
- template Bootstrap standar
- dashboard SaaS
- landing page AI generik
- terlalu banyak gradient
- terlalu banyak glassmorphism
- terlalu banyak rounded card
- animasi berlebihan
- neon/cyberpunk
- font default
- stock-photo yang terlihat palsu
- section dengan pola "judul + paragraph + 3 card" berulang-ulang

---

# 3. Goals

## Primary Goals

1. Menjual produk matcha secara online.
2. Membuat brand terlihat premium dan terpercaya.
3. Memberikan pengalaman browsing yang memorable.
4. Menggunakan animasi scroll yang terasa mahal tetapi tetap cepat.
5. Memiliki katalog produk yang mudah dikelola.
6. Memiliki cart dan checkout.
7. Memiliki backend API.
8. Memiliki database.
9. Memiliki admin panel.
10. Bisa didemokan melalui jaringan lokal.

## Secondary Goals

1. Responsive pada mobile.
2. SEO-friendly.
3. Accessible.
4. Performance-aware.
5. Mudah dikembangkan menjadi production website.

---

# 4. Target Audience

## Primary

### Gen Z / Young Adults

Usia:
- 18–30

Karakter:
- Suka aesthetic brand
- Aktif di Instagram/TikTok
- Menyukai lifestyle premium
- Tertarik health/wellness beverage
- Suka mencoba produk baru
- Peduli visual produk

## Secondary

### Matcha Enthusiast

Karakter:
- Sudah mengenal ceremonial grade
- Membandingkan origin
- Peduli rasa dan kualitas
- Membeli whisk/accessories

---

# 5. Brand Direction

Nama brand:

**Ngemachaco**

### Brand personality

Brand harus terasa:
- Calm
- Refined
- Authentic
- Natural
- Confident

Bukan:
- childish
- terlalu cute
- terlalu corporate
- terlalu "AI generated"

---

# 6. Visual Direction

## Color Palette

Gunakan warna natural.

### Primary

Deep Matcha:
`#1E2B21`

Forest:
`#293A2B`

### Secondary

Matcha:
`#71865B`

Sage:
`#A8B39A`

### Background

Warm Ivory:
`#F6F2E8`

Cream:
`#EEE7D9`

### Accent

Natural Brown:
`#745C46`

Dark:
`#151713`

### Rule

Dominasi:
- ivory
- cream
- dark green
- natural brown

Jangan menggunakan:
- pure neon green
- saturated purple
- bright blue
- excessive gradients

---

# 7. Typography

Gunakan maksimal 2–3 keluarga font.

## Recommended

### Display

`Cormorant Garamond`

atau

`DM Serif Display`

### Sans

`Inter`

atau

`Manrope`

### Optional Japanese accent

Gunakan font Jepang yang readable jika diperlukan.

Typography harus memiliki hierarchy yang jelas.

Contoh:

Eyebrow:
`OUR SIGNATURE MATCHA`

Heading:

`The ritual begins here.`

Body:

`Single-origin matcha crafted for slow mornings, focused afternoons, and quiet rituals.`

---

# 8. Photography Direction

Foto adalah bagian penting dari branding.

## Style

Gunakan foto:

- natural light
- soft shadows
- macro texture
- ceramic bowl
- bamboo whisk
- stone
- wood
- tea leaves
- matcha powder
- preparation ritual
- Japanese-inspired environment

## Hero Photography

Hero harus menampilkan:

- Product package
- Matcha bowl
- Soft shadow
- natural surface
- atmospheric background

Komposisi:

**40% product + 60% negative space**

Negative space digunakan untuk typography.

## Product Photos

Setiap produk minimal:

1. Main product image
2. Packaging close-up
3. Matcha texture
4. Preparation
5. Lifestyle image

### IMPORTANT

Jangan menggunakan placeholder seperti:

`product-image.jpg`

sebagai gambar final.

Semua asset final harus memiliki nama yang jelas.

Contoh:

`mori-ceremonial-01.webp`

---

# 9. UX Philosophy

Website harus terasa seperti editorial website yang kebetulan memiliki e-commerce.

Flow:

`Discover → Explore → Understand → Desire → Purchase`

Bukan:

`Open → See Product Grid → Buy`

---

# 10. Website Information Architecture

## Public Pages

### `/`

Home

### `/shop`

Product listing

### `/shop/:slug`

Product detail

### `/about`

Brand story

### `/journal`

Articles / recipes / guides

### `/journal/:slug`

Article detail

### `/cart`

Shopping cart

### `/checkout`

Checkout

### `/order/success`

Order confirmation

### `/contact`

Contact page

---

# 11. Homepage Structure

## Section 01 — Cinematic Hero

Full viewport.

Visual:
- premium matcha photography
- large typography
- subtle grain
- floating product

Copy example:

**Eyebrow**

`CEREMONIAL MATCHA`

**Heading**

`A quieter way to feel alive.`

**CTA**

`Shop Matcha`

Secondary:

`Discover our ritual`

### Animation

On page load:

1. background image reveal
2. typography clip reveal
3. product scale from 0.94 → 1
4. subtle opacity
5. cursor interaction

Do not animate everything simultaneously.

---

# 12. Section 02 — Brand Introduction

Large editorial statement.

Example:

`We believe matcha is not a moment to rush.`

Scroll behavior:

- text enters progressively
- words reveal in sequence
- subtle horizontal movement

---

# 13. Section 03 — Featured Product

Large product showcase.

Layout:

Left:
- Product image

Right:
- Product name
- Origin
- Grade
- Flavor notes
- Price
- CTA

On desktop:

Image can move slightly based on scroll.

---

# 14. Section 04 — Product Story

Use horizontal scrolling / pinned storytelling.

Example timeline:

`ORIGIN → SHADE → HARVEST → STONE → CUP`

Each stage changes imagery.

GSAP ScrollTrigger should be used for complex pinned sequences.

---

# 15. Section 05 — Matcha Ritual

Show the preparation process.

Steps:

1. Scoop
2. Sift
3. Whisk
4. Pour

Interaction:

As user scrolls:
- macro image changes
- number changes
- text transitions

---

# 16. Section 06 — Product Collection

Show 3–6 featured products.

Card design:

- Large product photo
- Minimal text
- Price
- Variant
- Add to cart

Hover:

- Image zoom
- Secondary image reveal
- CTA transition

Do not use giant shadows.

---

# 17. Section 07 — Lifestyle Editorial

Asymmetric grid.

Possible content:
- Matcha latte
- Morning ritual
- Bamboo whisk
- Tea room
- Powder texture

Use oversized images.

---

# 18. Section 08 — Social Proof

Customer reviews.

Avoid generic testimonial cards.

Use:

Large quote.

Example:

`"The first matcha that made my morning feel intentional."`

Then:
- name
- location
- product

Optional:
- rating

---

# 19. Section 09 — Journal

Articles:

- How to prepare ceremonial matcha
- Ceremonial vs culinary matcha
- Best water temperature
- How to store matcha

Design as editorial cards.

---

# 20. Section 10 — Newsletter

Minimal section.

Headline:

`Stay close to the ritual.`

Input:

Email

CTA:

`Join the list`

---

# 21. Footer

Include:

- Shop
- About
- Journal
- Contact
- Instagram
- TikTok
- Terms
- Privacy

---

# 22. Product Catalog

## Product Fields

Each product contains:

```json
{
  "id": "uuid",
  "name": "Mori Ceremonial No.01",
  "slug": "mori-ceremonial-no-01",
  "description": "Single-origin ceremonial matcha.",
  "origin": "Uji, Kyoto",
  "grade": "Ceremonial",
  "flavorNotes": [
    "umami",
    "soft sweetness",
    "young greens"
  ],
  "price": 189000,
  "compareAtPrice": 219000,
  "stock": 42,
  "weight": "30g",
  "images": [],
  "isFeatured": true,
  "isActive": true
}
```

---

# 23. Product Detail Experience

Product page must include:

### Above Fold

- Image gallery
- Product title
- Origin
- Grade
- Price
- Quantity
- Add to cart

### Below

- Product story
- Tasting notes
- Brewing guide
- Origin information
- Ingredients
- Shipping
- Reviews

### Interaction

Image transitions should be smooth.

Use Motion layout animations where appropriate.

---

# 24. Cart

Features:

- Add product
- Remove product
- Increase quantity
- Decrease quantity
- Subtotal
- Shipping estimate
- Grand total

Persist cart using localStorage for guest users.

For authenticated users, sync cart with backend where practical.

---

# 25. Checkout

Fields:

- Full name
- Email
- Phone
- Address
- City
- Province
- Postal code

Payment:

For local demo, implement:

- QRIS placeholder/demo
- Bank transfer demo
- Cash on delivery demo option

Payment processing must be clearly marked as **DEMO / LOCAL ONLY** unless a real payment gateway is intentionally added later.

---

# 26. Authentication

Support:

### Customer

- Register
- Login
- Logout
- Profile
- Order history

### Admin

- Admin login
- Product management
- Inventory management
- Order management
- Customer overview

---

# 27. Admin Panel

Route:

`/admin`

## Dashboard

Show:

- Total sales
- Orders
- Products
- Low stock
- Recent orders

## Product Management

CRUD:

- Create
- Read
- Update
- Delete

Fields:

- Name
- Description
- Price
- Stock
- Origin
- Grade
- Images
- Status

## Order Management

Statuses:

- Pending
- Paid
- Processing
- Shipped
- Completed
- Cancelled

---

# 28. Full-Stack Architecture

## Frontend

Use:

- React
- Vite
- TypeScript
- React Router
- Motion for React
- GSAP
- GSAP ScrollTrigger
- modern CSS or Tailwind CSS

Preferred animation split:

### Motion

Use for:
- component entrance
- hover
- tap
- layout animation
- modal
- product UI transitions
- small UI interactions
- shared element transitions

Motion for React currently uses the `motion/react` package/import path and supports scroll-triggered and scroll-linked animation APIs.

### GSAP

Use for:
- complex timelines
- pinned sections
- horizontal scroll storytelling
- parallax
- scrubbed scrolling
- cinematic hero sequence

Do not use GSAP for every animation.

Use each library where it provides the best result.

---

# 29. Backend

Recommended stack:

- Node.js
- Express
- TypeScript
- REST API
- PostgreSQL
- Prisma ORM

Alternative acceptable backend:

- Laravel API

However, the primary implementation should use Node.js + Express to keep the JavaScript/TypeScript stack consistent.

---

# 30. Database

PostgreSQL.

## Tables

### users

```text
id
name
email
passwordHash
role
createdAt
updatedAt
```

### products

```text
id
name
slug
description
origin
grade
price
compareAtPrice
stock
weight
isFeatured
isActive
createdAt
updatedAt
```

### product_images

```text
id
productId
url
alt
sortOrder
```

### carts

```text
id
userId
createdAt
updatedAt
```

### cart_items

```text
id
cartId
productId
quantity
```

### orders

```text
id
userId
status
subtotal
shipping
total
paymentMethod
paymentStatus
shippingAddress
createdAt
updatedAt
```

### order_items

```text
id
orderId
productId
productName
price
quantity
```

### reviews

```text
id
userId
productId
rating
comment
createdAt
```

### articles

```text
id
title
slug
excerpt
content
coverImage
published
createdAt
updatedAt
```

---

# 31. API Design

Base:

`/api`

## Auth

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

## Products

```text
GET    /api/products
GET    /api/products/:slug
POST   /api/products
PATCH  /api/products/:id
DELETE /api/products/:id
```

## Cart

```text
GET    /api/cart
POST   /api/cart/items
PATCH  /api/cart/items/:id
DELETE /api/cart/items/:id
```

## Orders

```text
POST /api/orders
GET  /api/orders
GET  /api/orders/:id
PATCH /api/orders/:id/status
```

## Reviews

```text
GET  /api/products/:id/reviews
POST /api/products/:id/reviews
```

## Articles

```text
GET /api/articles
GET /api/articles/:slug
POST /api/articles
PATCH /api/articles/:id
DELETE /api/articles/:id
```

---

# 32. Recommended Folder Structure

```text
mori-matcha/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── product/
│   │   │   ├── navigation/
│   │   │   └── animation/
│   │   │
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Shop/
│   │   │   ├── Product/
│   │   │   ├── About/
│   │   │   ├── Journal/
│   │   │   ├── Cart/
│   │   │   ├── Checkout/
│   │   │   └── Admin/
│   │   │
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── utils.ts
│   │   │   └── animations.ts
│   │   │
│   │   ├── store/
│   │   ├── types/
│   │   ├── routes/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   └── server.ts
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   └── package.json
│
├── shared/
│   └── types/
│
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

---

# 33. Animation System

Create a centralized animation strategy.

## Global Principles

- 60fps target
- Prefer transform and opacity
- Avoid layout thrashing
- Avoid unnecessary animation on mobile
- Use `prefers-reduced-motion`
- Kill GSAP contexts on component unmount
- Avoid permanent scroll listeners when an animation library can handle them

## Motion Animations

Use:

- `initial`
- `animate`
- `whileInView`
- `whileHover`
- `whileTap`
- `layout`
- `AnimatePresence`

Example:

```tsx
import { motion } from "motion/react";

<motion.div
  initial={{ opacity: 0, y: 32 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-10% 0px" }}
  transition={{ duration: 0.8, ease: "easeOut" }}
/>
```

## GSAP ScrollTrigger

Use for cinematic sequences.

Example architecture:

```tsx
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true
      }
    });
  }, sectionRef);

  return () => ctx.revert();
}, []);
```

Do not put huge timelines into a single global file.

Create reusable hooks:

```text
useHeroAnimation()
usePinnedStory()
useParallaxImage()
useTextReveal()
useHorizontalScroll()
```

---

# 34. Smooth Scroll

Use native browser scrolling first.

Do not automatically install multiple smooth-scroll libraries.

For premium feel:

- Lenis may be added only if necessary.
- GSAP ScrollTrigger must stay synchronized correctly when used with Lenis.

Keep scrolling responsive and accessible.

---

# 35. Cursor Interaction

Desktop only.

Potential interactions:

### Product hover

Cursor morphs slightly.

### CTA

Cursor expands.

### Image

Cursor can display:

`VIEW`

### Rule

Disable custom cursor on:
- mobile
- touch devices
- reduced-motion mode

---

# 36. Micro-interactions

Buttons:

Normal:
- subtle opacity / transform

Hover:
- text shift
- background transition
- icon movement

Cart:
- product image animates toward cart indicator where practical

Navigation:
- underline reveal

Images:
- subtle scale 1.02–1.05

Do not over-animate.

---

# 37. Loading Experience

Initial loading screen should be short.

Possible:

```text
MORI
MATCHA
```

Then:

- typography fade
- page reveal
- loading overlay exits

Never make the user wait several seconds just for animation.

---

# 38. Responsive Design

## Mobile priorities

Mobile must not simply be desktop scaled down.

Design explicitly for:

- 390px
- 430px
- 768px
- 1024px
- 1440px+

### Mobile changes

- Simplified hero
- Reduced animation density
- Stacked product sections
- Horizontal swipe gallery
- Larger tap areas
- No custom cursor
- Reduced pinned storytelling

---

# 39. Accessibility

Required:

- semantic HTML
- keyboard navigation
- visible focus state
- alt text
- proper labels
- reduced-motion support
- sufficient contrast
- buttons must have meaningful labels

Use:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
  }
}
```

Also disable or simplify GSAP timelines when reduced motion is requested.

---

# 40. Performance

Target:

- Lighthouse Performance >= 85
- Lighthouse Accessibility >= 90
- no severe layout shift
- lazy loading for below-fold images
- WebP/AVIF preferred
- responsive image sizes
- code splitting where appropriate

Animation budget:

- Do not animate hundreds of DOM nodes simultaneously.
- Avoid expensive blur animations across large surfaces.
- Avoid unnecessary `filter`, `box-shadow`, and huge backdrop-filter effects.

---

# 41. Image Handling

All large images should be optimized.

Preferred:

```text
.webp
.avif
```

Naming:

```text
hero-matcha.webp
ceremonial-01.webp
ceremonial-detail.webp
ritual-whisk.webp
ritual-sift.webp
ritual-pour.webp
```

Use responsive `<picture>` where beneficial.

---

# 42. SEO

Each page should have:

- title
- description
- Open Graph data
- canonical
- meaningful heading hierarchy

Product pages should include structured data where appropriate.

---

# 43. Security

Backend requirements:

- password hashing
- validation
- rate limiting
- CORS configuration
- secure HTTP headers
- environment variables
- no secret keys inside frontend
- server-side authorization for admin routes
- input sanitization/validation

Use a validation library such as Zod.

---

# 44. Environment Variables

Example:

```env
PORT=4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/mori_matcha
JWT_SECRET=change_this
CLIENT_URL=http://localhost:5173
```

Never commit real secrets.

Provide:

```text
.env.example
```

---

# 45. Local Development

## Requirements

Install:

- Node.js LTS
- npm
- Git
- PostgreSQL or Docker Desktop

Optional:

- VS Code
- pgAdmin

---

# 46. Local Database

Recommended with Docker.

Example:

```yaml
services:
  postgres:
    image: postgres:16
    container_name: mori-matcha-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: mori_matcha
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

# 47. First Run

From project root:

```bash
npm install
```

Then:

```bash
docker compose up -d
```

Server:

```bash
cd server
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Client:

```bash
cd client
npm install
npm run dev
```

---

# 48. LAN Demo

The website should be accessible from other devices connected to the same Wi-Fi/router.

## Frontend

Configure Vite:

```ts
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 5173
  }
});
```

Or run:

```bash
npm run dev -- --host 0.0.0.0
```

Then identify local IPv4:

### Windows

```powershell
ipconfig
```

Find:

```text
IPv4 Address
```

Example:

```text
192.168.1.20
```

Open from another device:

```text
http://192.168.1.20:5173
```

## Backend

Backend should listen on:

```text
0.0.0.0
```

Example:

```ts
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API running on port ${PORT}`);
});
```

Example:

```text
http://192.168.1.20:4000
```

Frontend environment:

```env
VITE_API_URL=http://192.168.1.20:4000/api
```

### Important

The computer running the application and the phone/laptop used for testing must be on the same LAN.

If Windows Firewall blocks the ports, allow Node.js/Vite on the Private network or create an inbound rule for:

```text
5173
4000
5432 (only when truly needed from another machine)
```

Do not expose PostgreSQL publicly on the LAN unless needed.

---

# 49. Recommended npm Scripts

## Root

```json
{
  "scripts": {
    "dev": "concurrently \"npm:dev:client\" \"npm:dev:server\"",
    "dev:client": "npm --prefix client run dev",
    "dev:server": "npm --prefix server run dev"
  }
}
```

## Client

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

## Server

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "db:migrate": "prisma migrate dev",
    "db:seed": "tsx prisma/seed.ts"
  }
}
```

---

# 50. Data Seeding

Create realistic demo products.

Minimum:

1. Mori Ceremonial No.01
2. Uji Reserve
3. Daily Matcha
4. Matcha Latte Blend
5. Starter Ritual Kit
6. Bamboo Whisk

Use realistic prices, stock, origin and tasting notes.

Do not use generic placeholder copy such as:

`Lorem ipsum`.

---

# 51. Admin Demo Credentials

Create seed-only demo account:

```text
Email:
admin@mori.local

Password:
Admin123!
```

Clearly document that these credentials are for local demonstration only and must be changed for production.

---

# 52. Error & Empty States

Every major page needs:

### Loading

Elegant skeleton / subtle placeholder.

### Error

Human-readable message.

### Empty

Examples:

`Your ritual bag is empty.`

CTA:

`Explore Matcha`

Avoid technical messages such as:

`500 INTERNAL SERVER ERROR`.

---

# 53. Toast / Feedback System

Show feedback after:

- Add to cart
- Remove item
- Login
- Logout
- Checkout
- Product update
- Order update

Animations should be subtle.

---

# 54. Architecture Rules

## Components

Use small reusable components.

Avoid 1000-line React files.

## Naming

Use PascalCase for components:

```text
ProductCard.tsx
HeroSection.tsx
RitualStory.tsx
```

Hooks:

```text
useCart.ts
useHeroAnimation.ts
```

Utilities:

```text
formatCurrency.ts
apiClient.ts
```

---

# 55. Coding Standards

Use:

- TypeScript strict mode
- ESLint
- Prettier
- clear naming
- reusable components
- no duplicated logic
- no unnecessary state
- no hardcoded secret keys

Avoid:

```tsx
any
```

unless genuinely unavoidable.

---

# 56. UI Component Requirements

Build reusable:

```text
Button
Container
SectionHeading
ProductCard
Price
QuantityControl
ImageReveal
Modal
Drawer
Toast
Input
Select
Badge
Navbar
Footer
```

---

# 57. Navigation

Desktop:

- logo
- Shop
- Journal
- About
- Search
- Account
- Cart

Mobile:

- menu
- logo
- cart

Navbar starts transparent over hero, then transforms when scrolling.

Suggested behavior:

```text
Hero:
transparent

After scroll:
ivory/cream background
slight blur
small shadow
```

Keep this transition elegant.

---

# 58. Search

Search should support:

- product name
- origin
- grade
- flavor notes

UX:

Search overlay with keyboard-friendly interaction.

---

# 59. Filtering

Shop page filters:

- Grade
- Origin
- Price
- Weight
- Availability

Sorting:

- Featured
- Price low → high
- Price high → low
- Newest

---

# 60. Currency

Default:

`IDR / Rupiah`

Formatting:

```text
Rp189.000
```

Never:

```text
189000 IDR
```

---

# 61. Content Tone

Copy must feel human.

Use:

- short sentences
- sensory description
- specific details
- confident but calm tone

Avoid:

- AI buzzwords
- "revolutionary"
- "next-generation"
- excessive exclamation marks
- generic marketing claims

Example good copy:

`Stone-ground slowly in Uji, with a soft umami finish and a clean sweetness.`

---

# 62. Anti-AI Design Rules

This section is mandatory.

Do not create:

- identical cards everywhere
- excessive pills
- oversized gradient text
- random floating shapes
- excessive blobs
- meaningless decorative 3D objects
- generic dashboard UI
- excessive glass effect
- overly rounded everything
- random animation

Use asymmetry and intentional whitespace.

Each section must have a reason to exist.

---

# 63. Animation Quality Rules

Animation should communicate:

- hierarchy
- transition
- depth
- storytelling

Animation should NOT communicate:

- "look how much animation we can add"

Before shipping, inspect every section and ask:

1. Does the animation help understanding?
2. Does it improve perception of quality?
3. Does it slow the user down?
4. Does it work on mobile?
5. Does reduced-motion work?
6. Does it cause jank?

If answer is no, remove it.

---

# 64. Performance Testing

Test on:

### Desktop

- Chrome
- Edge

### Mobile

- Chrome Android
- Safari iPhone

Test:

- first load
- product browsing
- cart
- checkout
- scroll animations
- mobile menu
- image loading

---

# 65. Local Network Acceptance Test

From the host PC:

```text
http://localhost:5173
```

From another laptop:

```text
http://HOST-IP:5173
```

From phone:

```text
http://HOST-IP:5173
```

Check:

- Home loads
- Shop loads
- Product page loads
- API requests work
- Cart works
- Checkout works
- Admin works

Do not use `localhost` inside frontend API URLs for LAN testing because `localhost` on a phone points to the phone itself.

---

# 66. Definition of Done

Project is considered complete when:

## Visual

- premium visual design
- cohesive color system
- professional typography
- high-quality photography
- polished responsive layout
- no obvious template look

## UX

- intuitive navigation
- product browsing works
- cart works
- checkout flow works
- feedback states work

## Animation

- Motion used for UI/micro interactions
- GSAP ScrollTrigger used for at least one complex storytelling section
- smooth page transitions
- no noticeable animation jank
- reduced-motion mode implemented

## Backend

- API works
- database works
- authentication works
- CRUD product works
- order creation works

## Admin

- login
- dashboard
- product CRUD
- stock management
- order status

## LAN

- client accessible from same Wi-Fi
- backend accessible by LAN IP
- CORS configured correctly
- no localhost-only API references in LAN mode

---

# 67. Suggested Implementation Order

## Phase 1 — Foundation

1. Initialize monorepo
2. Setup React + Vite + TypeScript
3. Setup Express + TypeScript
4. Setup PostgreSQL
5. Setup Prisma
6. Environment variables
7. API base
8. Routing

## Phase 2 — Design System

1. Fonts
2. Colors
3. Spacing
4. Buttons
5. Inputs
6. Product card
7. Navbar
8. Footer

## Phase 3 — Homepage

1. Hero
2. Intro
3. Featured product
4. Story section
5. Ritual section
6. Collection
7. Social proof
8. Journal
9. Footer

## Phase 4 — Animation

1. Motion component animations
2. Hero timeline
3. Scroll reveal
4. Pinned storytelling
5. Parallax
6. Product hover
7. Navbar scroll state

## Phase 5 — E-Commerce

1. Product listing
2. Product detail
3. Cart
4. Checkout
5. Order

## Phase 6 — Authentication

1. Register
2. Login
3. Profile
4. Order history

## Phase 7 — Admin

1. Dashboard
2. Product CRUD
3. Stock
4. Orders

## Phase 8 — Polish

1. Responsive
2. Accessibility
3. SEO
4. Performance
5. Loading states
6. Error states
7. Empty states

## Phase 9 — LAN Demo

1. Configure Vite host
2. Configure API host
3. Configure CORS
4. Configure Windows Firewall
5. Test phone
6. Test laptop
7. Create README run instructions

---

# 68. Expected Final Experience

Opening the site should feel like:

> entering a premium matcha editorial campaign.

The user should immediately understand:

- what the brand sells
- why the matcha is special
- which product to choose
- how to buy it

The website must feel:

**expensive, calm, detailed, authentic, modern, and intentional.**

---

# 69. Required Deliverables

The implementation agent must produce:

```text
README.md
PRD.md
.env.example
docker-compose.yml
```

and working:

```text
client/
server/
```

The README must contain:

1. Requirements
2. Installation
3. Environment setup
4. Database setup
5. Seed demo data
6. Start development server
7. LAN access instructions
8. Demo admin credentials
9. Troubleshooting
10. Production notes

---

# 70. Important Agent Instruction

Do not merely generate a static mockup.

Build a genuinely working full-stack application.

Do not stop after creating the homepage.

The final implementation must:

- install successfully
- run locally
- connect to database
- load products from API
- allow cart interactions
- create demo orders
- support admin product management
- work on LAN
- be responsive
- contain the requested premium animation system

Before claiming completion, run a complete smoke test.

At minimum verify:

```text
GET /
GET /shop
GET /shop/:slug
POST /api/auth/login
GET /api/products
POST /api/orders
GET /api/orders
```

Also manually test:

```text
Add to cart
Remove from cart
Checkout
Admin login
Create product
Edit product
Update stock
Update order status
LAN access from another device
```

---

# 71. Official Technical References

Use official documentation as the source of truth for library APIs.

- Motion for React: https://motion.dev/docs/react
- Motion React animation: https://motion.dev/docs/react-animation
- Motion scroll animations: https://motion.dev/docs/react-scroll-animations
- Motion layout animation: https://motion.dev/docs/react-layout-animations
- Vite server options / LAN host: https://vite.dev/config/server-options
- GSAP: https://gsap.com/docs/v3/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/

When an API has changed, follow the current official documentation rather than copying an old example from the internet.

---

# 72. Final Creative Direction

The finished website should look closer to:

**high-end beverage / fashion / architecture editorial websites**

than:

**ordinary e-commerce templates.**

Think:

- large cinematic photography
- typography-led layout
- quiet color palette
- strong whitespace
- tactile product presentation
- elegant transitions
- asymmetric composition
- editorial storytelling
- subtle motion

The website should make a user think:

> "This looks like a real premium matcha company."

Not:

> "This looks like an AI-generated website."

---

# 73. Final Command for the Implementation Agent

Build this project from the PRD above.

Prioritize:

1. Visual quality
2. Real usability
3. Animation quality
4. Performance
5. Responsive behavior
6. Full-stack functionality
7. Local-network reliability

Do not leave TODO placeholders in core functionality.

Use realistic demo content instead of lorem ipsum.

Keep the implementation modular and production-oriented even though the first deployment target is a local network.
