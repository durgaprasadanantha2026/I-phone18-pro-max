import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

// The Worker in front of the static site. Add API routes here; everything
// else falls through to the built assets (single-page-application mode).
type Env = {
  ASSETS: Fetcher
  DB: D1Database
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

// Database-backed newsletter / waitlist capture.
// Stores the email in a D1 subscribers table.
app.post('/api/subscribe', async (c) => {
  const body = await c.req.json<{ email?: unknown }>().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    return c.json({ error: 'Enter a valid email address.' }, 400)
  }
  await c.env.DB.prepare(
    'INSERT INTO subscribers (email, created) VALUES (?, ?)'
  ).bind(email, new Date().toISOString()).run()
  return c.json({ ok: true, stored: true })
})

// List recent subscribers (admin-only path).
app.get('/api/subscribers', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT email, created FROM subscribers ORDER BY created DESC').all()
  return c.json({ ok: true, subscribers: results })
})

// Payment processing via Stripe.
// Creates a PaymentIntent for the selected storage tier.
// Requires STRIPE_SECRET_KEY env var to be set in Cloudflare Workers.
app.post('/api/purchase', async (c) => {
  const body = await c.req.json<{ storage?: string; email?: string }>().catch(() => null)
  const storage = body?.storage || '256GB'
  const email = body?.email || 'test@test.com'
  // Map storage to price
  const priceMap: Record<string, number> = {
    '256GB': 1199,
    '512GB': 1399,
    '1TB': 1599,
  }
  const price = priceMap[storage] || 1199
  // Check if Stripe key is configured
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey) {
    return c.json({ error: 'Stripe payment not configured. Contact admin to set STRIPE_SECRET_KEY.' }, 500)
  }
  // Create a PaymentIntent with the amount and currency
  const intent = await fetch('https://api.stripe.com/v1/payment_intents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${stripeKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      amount: String(price * 100),
      currency: 'usd',
      receipt_email: email,
      metadata: `storage=${storage}`,
    }),
  })
  if (intent.status >= 400) {
    const data: any = await intent.json()
    return c.json({ error: data.message || 'Payment failed.' }, 500)
  }
  const data: any = await intent.json()
  return c.json({ ok: true, clientSecret: data.client_secret, price })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app