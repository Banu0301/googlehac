import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artisan Marketplace (MVP)',
  description: 'GenAI-powered marketplace and storytelling platform for local artisans',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Inter, system-ui, Arial', margin: 0 }}>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px' }}>
          <header style={{ marginBottom: 16 }}>
            <h1>Artisan Marketplace (MVP)</h1>
            <p style={{ color: '#666' }}>Generate stories, listings, and outreach with AI</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
