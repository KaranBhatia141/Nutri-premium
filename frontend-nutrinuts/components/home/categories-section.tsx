import Link from 'next/link'

const categories = [
  { name: 'Almonds', color: 'bg-gradient-to-br from-primary to-primary/50' },
  { name: 'Cashews', color: 'bg-gradient-to-br from-accent to-accent/50' },
  { name: 'Pistachios', color: 'bg-gradient-to-br from-green-500 to-green-600' },
  { name: 'Walnuts', color: 'bg-gradient-to-br from-amber-700 to-amber-800' },
  { name: 'Mixes', color: 'bg-gradient-to-br from-orange-500 to-orange-600' },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Explore Our Collections</h2>
          <p className="text-muted-foreground">Discover what works best for your lifestyle</p>
        </div>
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