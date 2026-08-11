'use client'

import { useEffect, useState } from 'react'
import { Package, ShoppingBag, Users } from 'lucide-react'
import { StatCard } from '@/components/stat-card'
import { DataTable } from '@/components/data-table'
import { api } from '@/lib/axios'
import Link from 'next/link'
import { Eye } from 'lucide-react'

interface RecentOrder {
  id: string
  firstName: string
  lastName: string
  email: string
  total: number
  status: string
  createdAt: string
  items: { id: string }[]
}

const statusColors: Record<string, string> = {
  PENDING:   'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  SHIPPED:   'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-destructive/10 text-destructive',
}

export default function DashboardPage() {
  const [productCount, setProductCount] = useState<number | null>(null)
  const [orderCount, setOrderCount] = useState<number | null>(null)
  const [customerCount, setCustomerCount] = useState<number | null>(null)
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAll() {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          api.get('/product'),
          api.get('/orders'),
        ])

        setProductCount(productsRes.data.length)

        const orders: RecentOrder[] = ordersRes.data
        setOrderCount(orders.length)

        // unique customers — count unique userIds
        const uniqueCustomers = new Set(orders.map((o: any) => o.userId))
        setCustomerCount(uniqueCustomers.size)

        // recent orders — last 5
        setRecentOrders(orders.slice(0, 5))
      } catch (err) {
        console.error('Dashboard fetch failed', err)
        setProductCount(0)
        setOrderCount(0)
        setCustomerCount(0)
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your store</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total products"
          value={productCount ?? '...'}
          icon={Package}
        />
        <StatCard
          label="Total orders"
          value={orderCount ?? '...'}
          icon={ShoppingBag}
        />
        <StatCard
          label="Customers"
          value={customerCount ?? '...'}
          icon={Users}
        />
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Recent orders</h2>
          <Link
            href="/orders"
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <div className="flex flex-col gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-14 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="bg-background border border-border rounded-lg p-10 text-center">
            <p className="text-muted-foreground">No orders yet</p>
          </div>
        ) : (
          <DataTable<RecentOrder>
            columns={[
              {
                key: 'id',
                header: 'Order ID',
                render: (id: string) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    #{id.slice(0, 8)}
                  </span>
                ),
              },
              {
                key: 'firstName',
                header: 'Customer',
                render: (_: string, row: RecentOrder) => (
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {row.firstName} {row.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">{row.email}</p>
                  </div>
                ),
              },
              {
                key: 'items',
                header: 'Items',
                render: (items: { id: string }[]) => (
                  <span className="text-sm text-foreground">
                    {items.length} item{items.length !== 1 ? 's' : ''}
                  </span>
                ),
              },
              {
                key: 'total',
                header: 'Amount',
                render: (value: number) => (
                  <span className="font-semibold text-foreground">
                    ₹{value.toFixed(2)}
                  </span>
                ),
              },
              {
                key: 'status',
                header: 'Status',
                render: (value: string) => (
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[value] ?? 'bg-muted text-muted-foreground'}`}>
                    {value}
                  </span>
                ),
              },
              {
                key: 'createdAt',
                header: 'Date',
                render: (value: string) => (
                  <span className="text-xs text-muted-foreground">
                    {new Date(value).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </span>
                ),
              },
              {
                key: 'id',
                header: '',
                render: (id: string) => (
                  <Link href={`/orders/${id}`}>
                    <button className="p-1.5 hover:bg-muted rounded-md transition-colors">
                      <Eye size={15} className="text-muted-foreground" />
                    </button>
                  </Link>
                ),
              },
            ]}
            data={recentOrders}
            emptyMessage="No orders yet"
          />
        )}
      </div>
    </div>
  )
}