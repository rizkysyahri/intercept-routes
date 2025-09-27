import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PDF Modal Magic - Next.js Intercept Routes Demo',
  description: 'Experience the power of Next.js 13.5.4 Intercept Routes with beautiful PDF modals!',
}

export default function RootLayout({ children, modal }) {
  return (
    <html lang="en" suppressHydrationWarning >
      <body className={inter.className}>
        {children}
        {/* Modal slot for intercept routes - where the magic happens! ✨ */}
        {modal}
      </body>
    </html>
  )
}
