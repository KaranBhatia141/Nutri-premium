'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { XCircle, RefreshCw, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

function OrderFailedContent() {
  const searchParams = useSearchParams()
  const reason = searchParams.get('reason') || 'Your payment could not be processed'

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={48} className="text-destructive" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
          Payment Failed
        </h1>
        <p className="text-muted-foreground">
          Don't worry — your cart is still saved. No money was charged.
        </p>
      </div>

      {/* Reason */}
      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 mb-6">
        <h2 className="font-semibold text-foreground mb-2">What went wrong</h2>
        <p className="text-sm text-muted-foreground">{reason}</p>
      </div>

      {/* Suggestions */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-8">
        <h2 className="font-semibold text-foreground mb-4">What you can do</h2>
        <div className="flex flex-col gap-3">
          {[
            'Check your card number, expiry date, and CVV are correct',
            'Make sure your card has sufficient funds',
            'Try a different card or payment method',
            'Contact your bank if the problem persists',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                {i + 1}
              </div>
              <p className="text-sm text-muted-foreground">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center">
        <Link href="/checkout">
          <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <RefreshCw size={16} />
            Try Again
          </Button>
        </Link>
        <Link href="/cart">
          <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/5">
            <ShoppingCart size={16} />
            Back to Cart
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default function OrderFailedPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading...</div>}>
        <OrderFailedContent />
      </Suspense>
      <Footer />
    </div>
  )
}