'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/data-table'
import { api } from '@/lib/axios'
import { Product } from '@/lib/types/products'
import { formatCategoryLabel } from '@/lib/constants/categories'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data } = await api.get<Product[]>('/product')
        setProducts(data)
      } catch (err) {
        console.error('Failed to fetch products', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  async function handleDelete(id: string) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    try {
      await api.delete(`/product/${id}`)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      console.error('Failed to delete product', err)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground mt-1">
            {products.length} product{products.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link href="/products/add">
          <Button className="gap-2">
            <Plus size={16} />
            Add product
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="bg-background border border-border rounded-lg p-10 text-center">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      ) : (
        <DataTable<Product>
          columns={[
            {
              key: 'image',
              header: 'Image',
              render: (image: string) => (
                <div className="w-12 h-12 rounded-md overflow-hidden bg-muted flex items-center justify-center">
                  {image ? (
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs text-muted-foreground">No img</span>
                  )}
                </div>
              ),
            },
            { key: 'name', header: 'Name' },
            {
              key: 'category',
              header: 'Category',
              render: (value: string) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    value === 'gift-hampers'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  {formatCategoryLabel(value)}
                </span>
              ),
            },
            {
              key: 'purchasePrice',
              header: 'Purchase price',
              render: (value: number) => `₹${value.toFixed(2)}`,
            },
            {
              key: 'sellingPrice',
              header: 'Selling price',
              render: (value: number) => `₹${value.toFixed(2)}`,
            },
            {
              key: 'originalPrice',
              header: 'Original price',
              render: (value: number | undefined) =>
                value ? (
                  <span className="text-muted-foreground line-through">₹{value.toFixed(2)}</span>
                ) : (
                  <span className="text-xs text-muted-foreground">—</span>
                ),
            },
            {
              key: 'stock',
              header: 'Stock',
              render: (value: number) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    value === 0
                      ? 'bg-destructive/10 text-destructive'
                      : value < 10
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {value === 0 ? 'Out of stock' : `${value} units`}
                </span>
              ),
            },
            {
              key: 'id',
              header: 'Actions',
              render: (id: string) => (
                <div className="flex items-center gap-2">
                  <Link href={`/products/edit/${id}`}>
                    <button className="p-1.5 hover:bg-muted rounded-md transition-colors" aria-label="Edit product">
                      <Pencil size={16} className="text-foreground" />
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(id)}
                    className="p-1.5 hover:bg-destructive/10 rounded-md transition-colors"
                    aria-label="Delete product"
                  >
                    <Trash2 size={16} className="text-destructive" />
                  </button>
                </div>
              ),
            },
          ]}
          data={products}
          emptyMessage="No products yet — add your first one to get started"
        />
      )}
    </div>
  )
}