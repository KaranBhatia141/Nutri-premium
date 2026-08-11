import { Search } from 'lucide-react'
import { categories, priceRanges } from '@/lib/constants/filters'

interface ProductsFiltersProps {
  searchQuery: string
  selectedCategory: string | null
  selectedPrice: string
  sortBy: string
  onSearch: (v: string) => void
  onCategory: (v: string | null) => void
  onPrice: (v: string) => void
  onSort: (v: any) => void
  onClose: () => void
}

export function ProductsFilters({
  searchQuery, selectedCategory, selectedPrice, sortBy,
  onSearch, onCategory, onPrice, onSort, onClose
}: ProductsFiltersProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border sticky top-20">
      <div className="flex justify-between items-center mb-6 lg:hidden">
        <h2 className="font-semibold text-foreground">Filters</h2>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">✕</button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="text-sm font-medium text-foreground block mb-3">Search</label>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground text-sm"
          />
        </div>
      </div>

      {/* Category */}
      <div className="mb-6 pb-6 border-b border-border">
        <label className="text-sm font-medium text-foreground block mb-3">Category</label>
        <div className="space-y-2">
          <button
            onClick={() => onCategory(null)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${selectedCategory === null ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-foreground'}`}
          >
            All Products
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => onCategory(category.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${selectedCategory === category.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-foreground'}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mb-6 pb-6 border-b border-border">
        <label className="text-sm font-medium text-foreground block mb-3">Price Range</label>
        <div className="space-y-2">
          {priceRanges.map(range => (
            <button
              key={range.id}
              onClick={() => onPrice(range.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${selectedPrice === range.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-foreground'}`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="text-sm font-medium text-foreground block mb-3">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => onSort(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    </div>
  )
}