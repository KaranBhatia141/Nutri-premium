'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/axios'

interface Order {
  id: string
  firstName: string
  lastName: string
  total: number
  status: string
  createdAt: string
  items: {
    id: string
    productName: string
    weight: string
    price: number
    quantity: number
    image: string
  }[]
}

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('id')
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (orderId) {
      api.get(`/orders/${orderId}`)
        .then(({ data }) => setOrder(data))
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [orderId])

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="flex flex-col gap-4">
          <div className="h-16 w-16 bg-muted rounded-full mx-auto animate-pulse" />
          <div className="h-8 w-48 bg-muted rounded mx-auto animate-pulse" />
          <div className="h-48 bg-muted rounded-2xl animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-green-500" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
          Order Confirmed!
        </h1>
        <p className="text-muted-foreground">
          Thank you{order ? `, ${order.firstName}` : ''}! Your order has been
          placed successfully and is being prepared.
        </p>
        {orderId && (
          <div className="mt-4 inline-block px-4 py-2 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground">
              Order ID:{' '}
              <span className="font-mono font-medium text-foreground">
                {orderId}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Order Items */}
      {order && (
        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="font-semibold text-foreground mb-4">Order Items</h2>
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
                    <p className="text-sm font-medium text-foreground">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.weight} · Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-4 pt-4 flex justify-between font-bold text-foreground text-lg">
            <span>Total Paid</span>
            <span className="text-primary">₹{order.total.toFixed(2)}</span>
          </div>
        </div>
      )}

      {/* Delivery info */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Status', value: 'Confirmed' },
            { label: 'Delivery', value: '3-5 days' },
            { label: 'Payment', value: 'Paid via Stripe' },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-xs text-green-600 uppercase mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-green-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center">
        <Link href="/products">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Continue Shopping
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading...</div>}>
        <OrderSuccessContent />
      </Suspense>
      <Footer />
    </div>
  )
}