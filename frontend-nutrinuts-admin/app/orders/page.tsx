'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { api } from '@/lib/axios'
import { DataTable } from '@/components/data-table'
import { Eye } from 'lucide-react'

interface Order {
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

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get<Order[]>('/orders')
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground mt-1">
          {orders.length} order{orders.length !== 1 ? 's' : ''} total
        </p>
      </div>

      {loading ? (
        <div className="bg-background border border-border rounded-lg p-10 text-center">
          <p className="text-muted-foreground">Loading orders...</p>
        </div>
      ) : (
        <DataTable<Order>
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
              render: (_: string, row: Order) => (
                <div>
                  <p className="font-medium text-foreground text-sm">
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
                    year: 'numeric',
                  })}
                </span>
              ),
            },
            {
              key: 'id',
              header: 'Actions',
              render: (id: string) => (
                <Link href={`/orders/${id}`}>
                  <button className="p-1.5 hover:bg-muted rounded-md transition-colors" aria-label="View order">
                    <Eye size={16} className="text-foreground" />
                  </button>
                </Link>
              ),
            },
          ]}
          data={orders}
          emptyMessage="No orders yet"
        />
      )}
    </div>
  )
}