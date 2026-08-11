import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'

export const metadata: Metadata = {
  title: 'Nutri Admin',
  description: 'Admin panel for Nutri Premium',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6 max-w-7xl mx-auto w-full">{children}</main>
        </div>
      </body>
    </html>
  )
}