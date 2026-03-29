import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Django Auth App',
  description: 'Next.js app with Django authentication',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-surface font-sans text-white antialiased">
        {children}
      </body>
    </html>
  )
}
