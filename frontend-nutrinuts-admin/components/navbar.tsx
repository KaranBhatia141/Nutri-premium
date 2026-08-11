'use client'

import Link from 'next/link'
import { LayoutDashboard } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">N</span>
            </div>
            <span className="font-serif text-xl font-bold text-foreground">
              Nutri Admin
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
            <LayoutDashboard size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Admin panel</span>
          </div>
        </div>
      </div>
    </nav>
  )
}