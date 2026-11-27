import { NextResponse } from 'next/server'
import { normalizeInquiry, validateInquiry } from '@/lib/inquiry'
import { deliverInquiry } from '@/lib/deliver-inquiry'
import { visitorLocation } from '@/lib/geo'
import { newInquiryId } from '@/lib/inquiry-format'

const INQUIRY_ID_RE = /^SY-[A-Z0-9]{6,14}$/
const MAX_PER_WINDOW = 10

/** Simple per-instance rate limit: 10 submissions per IP every 10 minutes. */
const hits = new Map<string, number[]>()
const WINDOW = 10 * 60 * 1000
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_body' }, { status: 400 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'rate_limited', message: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 },
    )
  }

  const inquiry = normalizeInquiry(raw)

  // Honeypot: pretend success to bots without delivering anything.
  if (inquiry.company) return NextResponse.json({ ok: true, id: 'ok' })

  const errors = validateInquiry(inquiry)
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'validation', errors }, { status: 422 })
  }

  const { company: _honeypot, consent: _consent, ...fields } = inquiry
  void _honeypot
  void _consent
  // Reuse the reference the visitor saw on screen, so the email and the confirmation match.
  const id = typeof raw.id === 'string' && INQUIRY_ID_RE.test(raw.id) ? raw.id : newInquiryId()
  const result = await deliverInquiry({
    ...fields,
    id,
    receivedAt: new Date().toISOString(),
    location: visitorLocation(request.headers),
  })

  if (!result.configured) {
    return NextResponse.json(
      {
        ok: false,
        error: 'not_configured',
        message: 'Online inquiries are not connected yet. Please email us directly and we will reply.',
      },
      { status: 503 },
    )
  }
  if (result.delivered.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'delivery_failed', message: 'We could not send your inquiry just now. Please try again, or email us directly.' },
      { status: 502 },
    )
  }
  return NextResponse.json({ ok: true, id })
}
