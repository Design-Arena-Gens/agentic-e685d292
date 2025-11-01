import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LTX-2 AI Video Prompt Generator',
  description: 'Professional prompt generator for LTX-2 AI video generation with advanced features',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
