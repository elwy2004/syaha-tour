/**
 * How an inquiry is laid out in the email the business receives.
 * Shared by every delivery channel (Web3Forms from the browser, Resend/webhook from the server).
 */
import { budgetOptions, contactMethods, interestOptions, labelFor, type InquiryInput } from './inquiry'

/** Approximate location from the visitor's IP, as reported by the host (Vercel). */
export type VisitorLocation = { country?: string; region?: string; city?: string }

export type InquiryRecord = Omit<InquiryInput, 'company' | 'consent'> & {
  id: string
  receivedAt: string
  location: VisitorLocation
}

/** "Italy (IT) · Milan" from Vercel's geo headers; "Unknown" when not available (e.g. locally). */
export function formatLocation({ country, region, city }: VisitorLocation): string {
  if (!country) return 'Unknown'
  let name = country
  try {
    name = `${new Intl.DisplayNames(['en'], { type: 'region' }).of(country) ?? country} (${country})`
  } catch {
    /* invalid code: keep it as given */
  }
  return [name, city, region && region !== city ? region : undefined].filter(Boolean).join(' · ')
}

function formatDates(q: InquiryRecord): string {
  if (!q.dateFrom) return 'Flexible'
  return `${q.dateFrom}${q.dateTo ? ` to ${q.dateTo}` : ''}${q.flexibleDates ? ' (flexible)' : ''}`
}

/** Ordered label/value pairs, as they appear in the inquiry email. */
export function inquiryFields(q: InquiryRecord): [label: string, value: string][] {
  return [
    ['Reference', q.id],
    ['Name', q.fullName],
    ['Email', q.email],
    ['Country of residence', q.country],
    ['Travellers', q.travelers],
    ['Dates', formatDates(q)],
    ['Interests', q.interests.map((i) => labelFor(interestOptions, i)).join(', ') || '-'],
    ['Budget', q.budget ? labelFor(budgetOptions, q.budget) : 'Not shared'],
    ['Preferred contact', labelFor(contactMethods, q.contactMethod)],
    ['Phone / WhatsApp', q.phone || '-'],
    ['Message', q.message || '-'],
    ['Visitor location', formatLocation(q.location)],
    ['Received', q.receivedAt],
  ]
}

export function inquirySubject(q: Pick<InquiryRecord, 'fullName' | 'travelers'>): string {
  const n = Number(q.travelers)
  return `Trip inquiry: ${q.fullName} (${q.travelers} ${n === 1 ? 'traveller' : 'travellers'})`
}

export function newInquiryId(): string {
  return `SY-${Date.now().toString(36).toUpperCase()}`
}

const WHATSAPP_SKIP = new Set(['Visitor location', 'Received'])

/** The WhatsApp message a visitor sends after submitting the form: every field they filled in. */
export function whatsappInquiryText(q: InquiryRecord): string {
  const lines = inquiryFields(q)
    .filter(([label]) => !WHATSAPP_SKIP.has(label))
    .map(([label, value]) => `*${label}:* ${value}`)
  return ['Hello Syaha Tour, I would like to plan a trip to Egypt.', '', ...lines].join('\n')
}
