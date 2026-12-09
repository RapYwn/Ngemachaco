const WORDS = ['Matcha', 'Cokelat', 'Matcha × Cokelat', 'Latte mix', 'Truffle', 'Hampers', 'Batang putih', 'Set kocok']

function Dot() {
  return (
    <svg viewBox="0 0 24 24" className="mx-8 h-7 w-7 shrink-0 text-matcha-300" fill="currentColor" aria-hidden="true">
      <path d="M12.5 1.5C5.5 4.5 2.5 11 4 21.5c9-.8 16.5-6.8 17-17.5-3.2-1.4-6.3-2.6-8.5-2.5Z" />
    </svg>
  )
}

export function Marquee() {
  const row = WORDS.map((w) => (
    <span key={w} className="flex shrink-0 items-center">
      <span className="font-display text-4xl font-medium italic md:text-6xl">{w}</span>
      <Dot />
    </span>
  ))

  return (
    <div className="relative z-10 -my-4 -rotate-1 overflow-hidden bg-cocoa-900 py-6 text-matcha-100 md:-my-6 md:py-8" aria-label="Kategori produk">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
