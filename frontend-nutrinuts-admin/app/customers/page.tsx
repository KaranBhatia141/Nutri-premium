'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/axios'
import { DataTable } from '@/components/data-table'
import { Users } from 'lucide-react'

interface Customer {
  userId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  orderCount: number
  totalSpent: number
  lastOrderDate: string
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get<Customer[]>('/orders/customers/all')
      .then(({ data }) => setCustomers(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Customers</h1>
          <p className="text-muted-foreground mt-1">
            {customers.length} customer{customers.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
          <Users size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Derived from order history
          </span>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        <DataTable<Customer & { id: string }>
          columns={[
            {
              key: 'firstName',
              header: 'Customer',
              render: (_: string, row: Customer) => (
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {row.firstName} {row.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">{row.email}</p>
                </div>
              ),
            },
            {
              key: 'phone',
              header: 'Phone',
              render: (value: string) => (
                <span className="text-sm text-foreground">{value || '—'}</span>
              ),
            },
            {
              key: 'orderCount',
              header: 'Orders',
              render: (value: number) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  value >= 5
                    ? 'bg-green-100 text-green-700'
                    : value >= 2
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {value} order{value !== 1 ? 's' : ''}
                </span>
              ),
            },
            {
              key: 'totalSpent',
              header: 'Total spent',
              render: (value: number) => (
                <span className="font-semibold text-foreground">
                  ₹{value.toFixed(2)}
                </span>
              ),
            },
            {
              key: 'lastOrderDate',
              header: 'Last order',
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
          ]}
          data={customers.map(c => ({ ...c, id: c.userId }))}
          emptyMessage="No customers yet — orders will appear here once placed"
        />
      )}
    </div>
  )
}