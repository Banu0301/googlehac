import express from 'express'
import cors from 'cors'
import type { Request, Response, NextFunction } from 'express'

const app = express()
const PORT = process.env.PORT || 8080

// CORS: allow configurable origins in production via ALLOWED_ORIGINS (comma-separated)
const allowedOriginsEnv = process.env.ALLOWED_ORIGINS
const corsOptions = allowedOriginsEnv
  ? { origin: (origin: string | undefined, cb: (err: Error | null, ok?: boolean) => void) => {
      const allowed = allowedOriginsEnv.split(',').map(s => s.trim())
      if (!origin) return cb(null, true) // non-browser or same-origin
      cb(null, allowed.includes(origin))
    }, credentials: true }
  : { origin: true, credentials: true } // dev/default

app.use(cors(corsOptions))
app.use(express.json({ limit: '2mb' }))

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'artisan-market-api', time: new Date().toISOString() })
})

app.post('/ai/story', (req, res) => {
  const { storyInput } = req.body || {}
  const { artisan = 'Unknown', region = 'Unknown', craft = 'craft' } = storyInput || {}

  // Stubbed response (replace with Vertex Gemini call later)
  const narrative = `Meet ${artisan} from ${region}, a dedicated artisan keeping the tradition of ${craft} alive. Each piece is crafted with care, reflecting years of practice and cultural heritage.`
  res.json({
    narrative,
    highlights: [
      'Handcrafted with traditional techniques',
      'Supports local artisan community',
      'Sustainably sourced materials',
    ],
    hashtags: ['#Handmade', '#LocalArtisans', '#Sustainable'],
    tone: 'warm',
    reading_level: 'general',
    _stub: true,
  })
})

app.post('/ai/copy', (req, res) => {
  const { product } = req.body || {}
  const { title = 'Product', description = 'Beautiful handcrafted item', locale = 'en-US' } = product || {}

  // Stubbed response
  const seoTitle = (`${title} | Authentic Handcrafted`).slice(0, 60)
  const bullets = [
    'Artisan-made with care',
    'Premium materials and finish',
    'Perfect for gifting and daily use',
    'Supports heritage crafts',
    'Limited, small-batch production',
  ]
  const longDescription = `${description}. Meticulously crafted by local artisans, this piece blends tradition and contemporary style.`
  const social = {
    instagram: `Discover ${title} — a celebration of heritage and craft. #Handmade #Artisan #SupportLocal`,
    facebook: `Experience the charm of ${title}. Made by artisans with passion and purpose.`,
    whatsapp: `Hi! Check out this ${title}. Authentic, handcrafted, and timeless.`,
  }
  res.json({
    locale,
    seoTitle,
    bullets,
    description: longDescription,
    hashtags: ['#Handmade', '#Artisan', '#SupportLocal', '#Sustainable'],
    social,
    _stub: true,
  })
})

app.post('/outreach/generate', (req, res) => {
  const { product, audience = 'local buyers' } = req.body || {}
  const name = product?.title || 'your handcrafted item'
  const productId = product?.id || 'demo'

  const utm = `?utm_source=${encodeURIComponent(audience)}&utm_medium=social&utm_campaign=${encodeURIComponent(productId)}`

  res.json({
    audience,
    email: {
      subject: `Introducing ${name} — crafted with heritage`,
      body: `Hello,\n\nWe're excited to share ${name}, made by local artisans with time-honored techniques. Every piece supports sustainable livelihoods and cultural heritage.\n\nExplore now: https://example.com/product/${productId}${utm}\n\nWarm regards,\nArtisan Marketplace`,
    },
    instagram: `Celebrate heritage with ${name}. Each piece supports local artisans and sustainable craft.\n\nShop: https://example.com/product/${productId}${utm} #Handmade #SupportLocal`,
    whatsapp: `Hi! Check out ${name} — authentic and handcrafted. Shop: https://example.com/product/${productId}${utm}`,
    _stub: true,
  })
})

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`[api] listening on http://localhost:${PORT}`)
})
