'use client'

import Link from 'next/link'
import { LayoutDashboard } from 'lucide-react'
import { UserButton, useUser } from '@clerk/nextjs'

export function Navbar() {
  const { user, isLoaded } = useUser()

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">N</span>
            </div>
            <span className="font-serif text-xl font-bold text-foreground">
              Nutri Admin
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {isLoaded && user && (
              <div className="hidden sm:flex items-center gap-2">
                <LayoutDashboard size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {user.firstName ||
                    user.emailAddresses[0]?.emailAddress?.split('@')[0]}
                </span>
              </div>
            )}

            {/* UserButton — shows avatar + dropdown with sign out */}
            <UserButton
              appearance={{
                elements: {
                  avatarBox: 'w-8 h-8',
                },
              }}
            />
          </div>
        </div>
      </div>
    </nav>
  )
}     