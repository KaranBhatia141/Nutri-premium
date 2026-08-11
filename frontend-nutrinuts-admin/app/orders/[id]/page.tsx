'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/axios'

interface OrderItem {
  id: string
  productName: string
  weight: string
  price: number
  quantity: number
  image: string
}

interface Order {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  subtotal: number
  tax: number
  total: number
  status: string
  stripePaymentIntentId: string | null
  stripePaymentId: string | null
  paidAt: string | null
  createdAt: string
  items: OrderItem[]
}

const statusColors: Record<string, string> = {
  PENDING:   'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  SHIPPED:   'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-destructive/10 text-destructive',
}

const statusFlow = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED']

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState('')

  useEffect(() => {
    api.get<Order>(`/orders/${id}`)
      .then(({ data }) => {
        setOrder(data)
        setSelectedStatus(data.status)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  async function handleStatusUpdate() {
    if (!order || selectedStatus === order.status) return
    setUpdating(true)
    try {
      const { data } = await api.patch(`/orders/${id}/status`, {
        status: selectedStatus,
      })
      setOrder(data)
    } catch {
      console.error('Failed to update status')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-6 max-w-3xl">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-foreground font-medium">Order not found</p>
        <Link href="/orders">
          <Button variant="outline" className="mt-4">Back to Orders</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/orders">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">
            Order #{order.id.slice(0, 8)}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          </p>
        </div>
        <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
          {order.status}
        </span>
      </div>

      {/* Status Update */}
      <div className="bg-background border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-4">Update Status</h2>

        {/* Status progress bar */}
        <div className="flex items-center gap-2 mb-4">
          {statusFlow.map((status, i) => (
            <div key={status} className="flex items-center gap-2 flex-1">
              <div className={`flex-1 h-2 rounded-full ${
                statusFlow.indexOf(order.status) >= i
                  ? 'bg-primary'
                  : 'bg-muted'
              }`} />
              <span className="text-xs text-muted-foreground whitespace-nowrap hidden sm:block">
                {status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {statusFlow.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
            <option value="CANCELLED">CANCELLED</option>
          </select>
          <Button
            onClick={handleStatusUpdate}
            disabled={updating || selectedStatus === order.status}
            className="gap-2"
          >
            {updating && <Loader2 size={14} className="animate-spin" />}
            {updating ? 'Updating...' : 'Update'}
          </Button>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-background border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-4">
          Items ({order.items.length})
        </h2>
        <div className="flex flex-col gap-4">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-14 h-14 rounded-lg object-cover bg-muted"
                />
                <div>
                  <p className="font-medium text-foreground text-sm">{item.productName}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.weight} · Qty: {item.quantity}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ₹{item.price.toFixed(2)} each
                  </p>
                </div>
              </div>
              <p className="font-semibold text-foreground">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-4 pt-4 flex flex-col gap-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>₹{order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Tax</span>
            <span>₹{order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-foreground text-base pt-2 border-t border-border">
            <span>Total</span>
            <span className="text-primary">₹{order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Customer + Shipping */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-background border border-border rounded-lg p-5">
          <h2 className="font-semibold text-foreground mb-3">Customer</h2>
          <p className="text-sm font-medium text-foreground">
            {order.firstName} {order.lastName}
          </p>
          <p className="text-sm text-muted-foreground mt-1">{order.email}</p>
          <p className="text-sm text-muted-foreground">{order.phone}</p>
        </div>

        <div className="bg-background border border-border rounded-lg p-5">
          <h2 className="font-semibold text-foreground mb-3">Shipping Address</h2>
          <p className="text-sm text-muted-foreground">{order.address}</p>
          <p className="text-sm text-muted-foreground">
            {order.city}, {order.state} {order.zip}
          </p>
        </div>
      </div>

      {/* Payment Info */}
      <div className="bg-background border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-3">Payment</h2>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Method</span>
            <span className="text-foreground font-medium">Stripe</span>
          </div>
          {order.stripePaymentIntentId && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Payment Intent</span>
              <span className="font-mono text-xs text-foreground">
                {order.stripePaymentIntentId.slice(0, 20)}...
              </span>
            </div>
          )}
          {order.paidAt && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Paid at</span>
              <span className="text-foreground">
                {new Date(order.paidAt).toLocaleString('en-IN')}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Status</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              order.paidAt ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {order.paidAt ? 'Paid' : 'Unpaid'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}