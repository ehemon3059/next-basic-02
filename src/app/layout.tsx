import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './navbar'
import Footer from './Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: { 
    default: 'Next.js Dashboard App',
    template: '%s | Next.js Dashboard App',
  },
  description: 'Sales dashboard with file colocation and data visualization',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html data-darkreader-proxy-injected="true">
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen`}>
        <Navbar />
        {children}
         <Footer />
      </body>
    </html>
  )
}