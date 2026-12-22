'use client'

import { useState , useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CartDrawer } from './cart-drawer'
import { SignInButton, Show, UserButton } from '@clerk/nextjs'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

const syncCartCount = () => {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const total = cart.reduce((sum: number, item: any) => sum + item.quantity, 0)
  setCartCount(total)
}
useEffect(() => {
  syncCartCount()

  const onCartUpdated = () => syncCartCount()
  const onStorage = () => syncCartCount()

  window.addEventListener('cart-updated', onCartUpdated)
  window.addEventListener('storage', onStorage)

  return () => {
    window.removeEventListener('cart-updated', onCartUpdated)
    window.removeEventListener('storage', onStorage)
  }
}, [])

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-bold text-sm">N</span>
              </div>
              <span className="font-serif text-base sm:text-xl font-bold text-foreground whitespace-nowrap">
                Nutri Premium
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8 items-center">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link href="/products/gift-hampers" className="relative text-foreground hover:text-primary transition-colors font-medium">
                Gift Hampers
                <span className="absolute -top-2.5 -right-5 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  New
                </span>
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-1 sm:gap-4">
              <Link href="/products" className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors">
                <Search size={18} className="text-foreground sm:w-5 sm:h-5" />
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors relative"
              >
                <ShoppingCart size={18} className="text-foreground sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] sm:text-xs rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center font-bold">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>

              {/* Auth    */}
              <Show when="signed-out">
                <SignInButton mode="redirect"> 
                  <Button variant="outline" size="sm" className="h-8 text-xs sm:text-sm px-2.5 sm:px-3">Login</Button>
                </SignInButton>
              </Show>

              <Show when="signed-in">
                <UserButton />
              </Show>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors"
              >
                {isMenuOpen ? (
                  <X size={20} className="text-foreground" />
                ) : (
                  <Menu size={20} className="text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <div className="flex flex-col gap-2 pt-4">
                <Link
                  href="/"
                  className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/products"
                  className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Products
                </Link>
                <Link
                  href="/products/gift-hampers"
                  className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors font-medium flex items-center justify-between"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>Gift Hampers</span>
                  <span className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-full font-bold">
                    New
                  </span>
                </Link>
                <Link
                  href="/about"
                  className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartCount={cartCount} setCartCount={setCartCount} />
    </>
  )
}
