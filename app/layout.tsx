import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ASIF KP - Flutter Developer',
  description: 'Portfolio of ASIF KP - Flutter Developer specializing in cross-platform mobile applications',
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

