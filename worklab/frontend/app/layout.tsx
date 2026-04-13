import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WorkLab - AI Learning Platform',
  description: 'AI-powered learning platform for students and teachers',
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
