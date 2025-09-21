"use client";
import React, { useState } from 'react'

type StoryInput = { artisan: string; region: string; craft: string }
type ProductInput = { title: string; description: string; locale: string; id?: string }

type ApiResult = unknown

const DEFAULT_API_BASE = 'http://localhost:8080'
const API_BASE: string = (process.env.NEXT_PUBLIC_API_BASE as string | undefined) ?? DEFAULT_API_BASE

export default function Page(): JSX.Element {
  const [storyInput, setStoryInput] = useState<StoryInput>({ artisan: 'Asha', region: 'Kanchipuram', craft: 'handloom saree' })
  const [productInput, setProductInput] = useState<ProductInput>({ title: 'Silk Saree', description: 'Handwoven traditional silk saree', locale: 'en-US' })
  const [result, setResult] = useState<ApiResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function callAPI(path: string, body: any) {
    try {
      setLoading(true)
      setError(null)
      setResult(null)
      const res = await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(`API error ${res.status}${text ? `: ${text}` : ''}`)
      }
      const data = await res.json()
      setResult(data)
    } catch (e: any) {
      setError(e?.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <section style={{ display: 'grid', gap: 12 }}>
        <h2>Generate Story</h2>
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 1fr 1fr' }}>
          <input aria-label="Artisan" placeholder="Artisan" value={storyInput.artisan} onChange={e => setStoryInput(v => ({ ...v, artisan: e.target.value }))} />
          <input aria-label="Region" placeholder="Region" value={storyInput.region} onChange={e => setStoryInput(v => ({ ...v, region: e.target.value }))} />
          <input aria-label="Craft" placeholder="Craft" value={storyInput.craft} onChange={e => setStoryInput(v => ({ ...v, craft: e.target.value }))} />
        </div>
        <button type="button" onClick={() => callAPI('/ai/story', { storyInput })} disabled={loading}>Generate Story</button>
      </section>

      <hr style={{ margin: '24px 0' }} />

      <section style={{ display: 'grid', gap: 12 }}>
        <h2>Generate Product Copy</h2>
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 1fr 1fr' }}>
          <input aria-label="Title" placeholder="Title" value={productInput.title} onChange={e => setProductInput(v => ({ ...v, title: e.target.value }))} />
          <input aria-label="Description" placeholder="Description" value={productInput.description} onChange={e => setProductInput(v => ({ ...v, description: e.target.value }))} />
          <input aria-label="Locale" placeholder="Locale (en-US)" value={productInput.locale} onChange={e => setProductInput(v => ({ ...v, locale: e.target.value }))} />
        </div>
        <button type="button" onClick={() => callAPI('/ai/copy', { product: productInput })} disabled={loading}>Generate Copy</button>
      </section>

      <hr style={{ margin: '24px 0' }} />

      <section style={{ display: 'grid', gap: 12 }}>
        <h2>Generate Outreach Pack</h2>
        <button type="button" onClick={() => callAPI('/outreach/generate', { product: productInput, audience: 'local buyers' })} disabled={loading}>Generate Outreach</button>
      </section>

      <div style={{ marginTop: 24 }}>
        <p style={{ color: '#666' }}>API: {API_BASE}</p>
        {loading && <p>Working...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {result && (
          <pre style={{ background: '#f4f4f4', padding: 12, borderRadius: 8, overflow: 'auto' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    </main>
  )
}
