'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Loader2, Lock } from 'lucide-react'
import { api } from '@/lib/axios'

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  weight: string
  image: string
}

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm'

function CheckoutForm() {
  const router = useRouter()
  const { user } = useUser()
  const stripe = useStripe()
  const elements = useElements()

  const [cart, setCart] = useState<CartItem[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  })

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'))
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.1 * 100) / 100
  const total = subtotal + tax

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!stripe || !elements) return
    if (cart.length === 0) return setError('Your cart is empty')
    if (!user) return setError('Please sign in to place an order')

    setIsProcessing(true)
    setError('')

    try {
      // Step 1 — create order on backend, get clientSecret
      const { data } = await api.post('/orders', {
        userId: user.id,
        ...formData,
        subtotal,
        tax,
        total,
        items: cart.map(item => ({
          productId: item.productId || item.id.split('-')[0],
          productName: item.name,
          weight: item.weight || '1kg',
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
      })

      // Step 2 — confirm card payment with Stripe
      const cardElement = elements.getElement(CardElement)
      const { error: stripeError, paymentIntent } =
        await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: {
            card: cardElement!,
            billing_details: {
              name: `${formData.firstName} ${formData.lastName}`,
              email: formData.email,
              phone: formData.phone,
            },
          },
        })

      if (stripeError) {
        setError(stripeError.message || 'Payment failed — please try again')
        setIsProcessing(false)
        return
      }

      // Step 3 — confirm payment on backend
      await api.post('/orders/confirm', {
        orderId: data.orderId,
        stripePaymentIntentId: paymentIntent!.id,
      })

      // Step 4 — clear cart + redirect to success
      localStorage.removeItem('cart')
      window.dispatchEvent(new Event('cart-updated'))
      router.push(`/order-success?id=${data.orderId}`)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong')
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Stack on mobile, side-by-side on lg */}
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">

        {/* Left — Shipping + Payment */}
        <div className="flex flex-col gap-6 sm:gap-8">

          {/* Shipping */}
          <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">
              Shipping Address
            </h2>
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* First + Last name — stack on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input required name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className={inputClass} />
                <input required name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className={inputClass} />
              </div>
              <input required name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className={inputClass} />
              <input required name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className={inputClass} />
              <input required name="address" value={formData.address} onChange={handleChange} placeholder="Street Address" className={inputClass} />
              {/* City/State/ZIP — stack on mobile, 3-col on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <input required name="city" value={formData.city} onChange={handleChange} placeholder="City" className={inputClass} />
                <input required name="state" value={formData.state} onChange={handleChange} placeholder="State" className={inputClass} />
                <input required name="zip" value={formData.zip} onChange={handleChange} placeholder="ZIP Code" className={inputClass} />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
            <h2 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Lock size={18} />
              Payment Method
            </h2>
            <div className="p-4 border border-border rounded-xl bg-background">
              <CardElement
                options={{
                  hidePostalCode: true, 
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#424770',
                      '::placeholder': { color: '#aab7c4' },
                    },
                  },
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Test card: <span className="font-mono">4242 4242 4242 4242</span> · Any future date · Any CVV
            </p>
          </div>
        </div>

        {/* Right — Order Summary (shows first on mobile via order-first) */}
        <div className="order-first lg:order-last">
          <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl font-bold text-foreground mb-6">
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <p className="text-muted-foreground text-sm">Your cart is empty</p>
            ) : (
              <div className="flex flex-col gap-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover bg-muted"
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.weight && `${item.weight} · `}Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-border pt-4 flex flex-col gap-3">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Tax (10%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-foreground text-lg border-t border-border pt-3">
                <span>Total</span>
                <span className="text-primary">₹{total.toFixed(2)}</span>
              </div>
            </div>

            {error && (
              <div className="mt-4 px-4 py-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing || !stripe || cart.length === 0}
              className={`w-full mt-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                isProcessing || !stripe || cart.length === 0
                  ? 'bg-muted text-muted-foreground cursor-not-allowed'
                  : 'bg-primary hover:bg-primary/90 text-primary-foreground'
              }`}
            >
              {isProcessing && <Loader2 size={18} className="animate-spin" />}
              {isProcessing ? 'Processing...' : `Pay ₹${total.toFixed(2)}`}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock size={12} />
              Powered by Stripe — secure and encrypted
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-8">Checkout</h1>
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
      <Footer />
    </div>
  )
}