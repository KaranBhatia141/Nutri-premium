import { useState, useEffect, useMemo } from 'react'
import { getAllProducts, Product } from '@/lib/api/products'
import { useSearchParams } from 'next/navigation'
import { priceRanges } from '@/lib/constants/filters'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured')
  const [showFilters, setShowFilters] = useState(false)
  const searchParams = useSearchParams()

  useEffect(() => {
    const category = searchParams.get('category')
    if (category) setSelectedCategory(category)
  }, [searchParams])

  useEffect(() => {
    getAllProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filteredProducts = useMemo(() => {
    let result = [...products]
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    if (selectedCategory) result = result.filter(p => p.category === selectedCategory)
    const priceRange = priceRanges.find(r => r.id === selectedPrice)
    if (priceRange && selectedPrice !== 'all') {
      result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max)
    }
    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break
      case 'price-high': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
    }
    return result
  }, [products, searchQuery, selectedCategory, selectedPrice, sortBy])

  return {
    products, loading, filteredProducts,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    selectedPrice, setSelectedPrice,
    sortBy, setSortBy,
    showFilters, setShowFilters,
  }
}