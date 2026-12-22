import Link from 'next/link'

const categories = [
  { name: 'Gift Hampers', href: '/products/gift-hampers', color: 'bg-gradient-to-br from-purple-600 to-pink-600', isSpecial: true },
  { name: 'Almonds', href: '/products?category=almonds', color: 'bg-gradient-to-br from-primary to-primary/50' },
  { name: 'Cashews', href: '/products?category=cashews', color: 'bg-gradient-to-br from-accent to-accent/50' },
  { name: 'Pistachios', href: '/products?category=pistachios', color: 'bg-gradient-to-br from-green-500 to-green-600' },
  { name: 'Walnuts', href: '/products?category=walnuts', color: 'bg-gradient-to-br from-amber-700 to-amber-800' },
  { name: 'Mixes', href: '/products?category=mixes', color: 'bg-gradient-to-br from-orange-500 to-orange-600' },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Explore Our Collections</h2>
          <p className="text-muted-foreground">Discover what works best for your lifestyle</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, i) => (
            <Link key={i} href={category.href}>
              <div className={`${category.color} h-40 rounded-xl flex flex-col items-center justify-center p-3 text-center cursor-pointer hover:shadow-lg hover:scale-105 transition-all relative overflow-hidden`}>
                {category.isSpecial && (
                  <span className="absolute top-2 right-2 bg-white text-purple-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                    Popular
                  </span>
                )}
                <h3 className="text-white font-semibold text-base md:text-lg">{category.name}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((category, i) => (
            <Link key={i} href={`/products?category=${category.name.toLowerCase()}`}>
              <div className={`${category.color} h-28 sm:h-36 md:h-40 rounded-xl flex items-center justify-center cursor-pointer hover:shadow-lg transition-all`}>
                <h3 className="text-white font-semibold text-lg">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}