import type { Metadata } from 'next'
import './globals.css'
import { ClerkProvider } from '@clerk/nextjs'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'

export const metadata: Metadata = {
  title: 'Nutri Admin',
  description: 'Admin panel for Nutri Premium',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥜</text></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-background text-foreground">
          <Navbar />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
              {children}
            </main>
          </div>
        </body>
      </html>
    </ClerkProvider>
  )
}