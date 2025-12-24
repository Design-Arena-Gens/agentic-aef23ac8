import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TradingBot Pro - 150x Pump Signal Detector',
  description: 'Advanced trading signal dashboard for funded account competitions with pump detection',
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
