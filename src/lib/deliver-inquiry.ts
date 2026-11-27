import 'server-only'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { inquiryFields, inquirySubject, type InquiryRecord } from './inquiry-format'
import { site } from '@/content/site'

export type StoredInquiry = InquiryRecord

/**
 * Delivery channels, tried in order. Each one is enabled only by server-side
 * environment variables, so no secret ever reaches the browser.
 *
 *  1. Email via Resend    RESEND_API_KEY (+ optional INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL).
 *                          Inquiries go to site.email unless INQUIRY_TO_EMAIL overrides it.
 *  2. Webhook / CRM       INQUIRY_WEBHOOK_URL (Zapier, Make, HubSpot, n8n, Google Apps Script…)
 *  3. Local file          on by default in development; INQUIRY_STORE=file to force it.
 *                          Writes to data/inquiries.jsonl. Not for serverless hosts.
 *
 * An inquiry counts as delivered only if at least one channel succeeds.
 */
export async function deliverInquiry(inquiry: StoredInquiry) {
  const delivered: string[] = []
  const failed: string[] = []

  const attempt = async (name: string, fn: () => Promise<void>) => {
    try {
      await fn()
      delivered.push(name)
    } catch (err) {
      failed.push(name)
      console.error(`[inquiry] ${name} delivery failed`, err)
    }
  }

  if (process.env.RESEND_API_KEY) {
    await attempt('email', () => sendEmail(inquiry))
  }
  if (process.env.INQUIRY_WEBHOOK_URL) {
    await attempt('webhook', () => postWebhook(inquiry))
  }
  const fileStore =
    process.env.INQUIRY_STORE === 'file' ||
    (process.env.NODE_ENV !== 'production' && process.env.INQUIRY_STORE !== 'off')
  if (fileStore) {
    await attempt('file', () => storeLocally(inquiry))
  }

  return { delivered, failed, configured: delivered.length + failed.length > 0 }
}

function summaryText(q: StoredInquiry) {
  return [`New trip inquiry ${q.id}`, '', ...inquiryFields(q).map(([label, value]) => `${label}: ${value}`)].join('\n')
}

/** Where inquiry emails go: the business inbox by default. */
export function inquiryRecipients(): string[] {
  const configured = process.env.INQUIRY_TO_EMAIL?.split(',').map((s) => s.trim()).filter(Boolean)
  return configured?.length ? configured : [site.email]
}

async function sendEmail(q: StoredInquiry) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? `${site.name} website <inquiries@syahatours.com>`,
      to: inquiryRecipients(),
      reply_to: q.email,
      subject: inquirySubject(q),
      text: summaryText(q),
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
}

async function postWebhook(q: StoredInquiry) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (process.env.INQUIRY_WEBHOOK_SECRET) headers['X-Webhook-Secret'] = process.env.INQUIRY_WEBHOOK_SECRET
  const res = await fetch(process.env.INQUIRY_WEBHOOK_URL!, {
    method: 'POST',
    headers,
    body: JSON.stringify({ ...q, summary: summaryText(q), source: 'website' }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
}

async function storeLocally(q: StoredInquiry) {
  const dir = path.join(process.cwd(), 'data')
  await mkdir(dir, { recursive: true })
  await appendFile(path.join(dir, 'inquiries.jsonl'), JSON.stringify(q) + '\n', 'utf8')
}
