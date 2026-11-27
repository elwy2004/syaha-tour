/** Shared between the inquiry form (client) and /api/inquiry (server). */

export const interestOptions = [
  { value: 'cairo', label: 'Cairo & the Pyramids' },
  { value: 'luxor', label: 'Luxor' },
  { value: 'aswan', label: 'Aswan' },
  { value: 'abu-simbel', label: 'Abu Simbel' },
  { value: 'philae-temple', label: 'Philae Temple' },
  { value: 'nubian-village', label: 'Nubian villages' },
  { value: 'felucca-sailing', label: 'Felucca sailing' },
  { value: 'edfu-kom-ombo', label: 'Edfu & Kom Ombo' },
  { value: 'aswan-desert-safari', label: 'Desert safari' },
  { value: 'aswan-sandboarding', label: 'Sandboarding' },
  { value: 'anakob', label: 'A stay aboard Anakob' },
  { value: 'mango-guesthouse', label: 'Mango Guesthouse' },
  { value: 'cairo-private-giza-memphis-saqqara', label: 'Private Giza, Memphis & Saqqara tour' },
  { value: 'cairo-pyramids-gem', label: 'Pyramids & the Grand Egyptian Museum' },
  { value: 'historic-cairo', label: 'Historic Cairo' },
  { value: 'old-cairo-museums', label: 'Old Cairo & the museums' },
  { value: 'saqqara-memphis-dahshur', label: 'Saqqara, Memphis & Dahshur' },
  { value: 'coptic-cairo-half-day', label: 'Coptic Cairo half day' },
  { value: 'cairo-nile-evening', label: 'Nile evening & local market' },
  { value: 'luxor-three-days', label: 'Luxor in three days' },
  { value: 'aswan-nubia-seven-days', label: 'Aswan & Nubia in seven days' },
] as const

export const budgetOptions = [
  { value: '', label: 'Prefer not to say' },
  { value: 'under-1000', label: 'Under €1,000 per person' },
  { value: '1000-2500', label: '€1,000 – €2,500 per person' },
  { value: '2500-5000', label: '€2,500 – €5,000 per person' },
  { value: '5000-plus', label: '€5,000+ per person' },
] as const

export const contactMethods = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'whatsapp', label: 'WhatsApp' },
] as const

export type InquiryInput = {
  fullName: string
  email: string
  country: string
  travelers: string
  dateFrom: string
  dateTo: string
  flexibleDates: boolean
  interests: string[]
  budget: string
  message: string
  contactMethod: string
  phone: string
  consent: boolean
  /** Honeypot. Real visitors never fill this in. */
  company?: string
}

export type InquiryErrors = Partial<Record<keyof InquiryInput, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const interestValues = new Set<string>(interestOptions.map((o) => o.value))
const budgetValues = new Set<string>(budgetOptions.map((o) => o.value))
const contactValues = new Set<string>(contactMethods.map((o) => o.value))

const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export function normalizeInquiry(raw: Record<string, unknown>): InquiryInput {
  return {
    fullName: str(raw.fullName, 120),
    email: str(raw.email, 160).toLowerCase(),
    country: str(raw.country, 80),
    travelers: str(raw.travelers, 4),
    dateFrom: str(raw.dateFrom, 10),
    dateTo: str(raw.dateTo, 10),
    flexibleDates: raw.flexibleDates === true || raw.flexibleDates === 'on',
    interests: Array.isArray(raw.interests)
      ? raw.interests.filter((i): i is string => typeof i === 'string' && interestValues.has(i))
      : [],
    budget: budgetValues.has(str(raw.budget)) ? str(raw.budget) : '',
    message: str(raw.message, 3000),
    contactMethod: str(raw.contactMethod, 20),
    phone: str(raw.phone, 40),
    consent: raw.consent === true || raw.consent === 'on',
    company: str(raw.company, 100),
  }
}

export function validateInquiry(v: InquiryInput): InquiryErrors {
  const e: InquiryErrors = {}
  if (v.fullName.length < 2) e.fullName = 'Please tell us your name.'
  if (!EMAIL_RE.test(v.email)) e.email = 'Please enter a valid email address, so we can reply.'
  if (!v.country) e.country = 'Please tell us where you are travelling from.'
  const n = Number(v.travelers)
  if (!v.travelers || !Number.isInteger(n) || n < 1 || n > 99)
    e.travelers = 'Please enter the number of travellers (1–99).'
  const isDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d))
  if (!v.dateFrom && !v.flexibleDates) e.dateFrom = 'Choose a start date, or tick “My dates are flexible”.'
  else if (v.dateFrom && !isDate(v.dateFrom)) e.dateFrom = 'Please choose a valid date.'
  else if (v.dateFrom) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (new Date(v.dateFrom) < today) e.dateFrom = 'Your start date is in the past.'
  }
  if (v.dateTo) {
    if (!isDate(v.dateTo)) e.dateTo = 'Please choose a valid date.'
    else if (v.dateFrom && v.dateTo < v.dateFrom) e.dateTo = 'Your end date is before your start date.'
  }
  if (!contactValues.has(v.contactMethod)) e.contactMethod = 'How would you like us to contact you?'
  if ((v.contactMethod === 'phone' || v.contactMethod === 'whatsapp') && !/^\+?[\d\s()-]{7,}$/.test(v.phone))
    e.phone = 'Please add a phone number, including the country code.'
  if (!v.consent) e.consent = 'Please confirm we may use these details to reply to you.'
  return e
}

export const labelFor = (
  list: readonly { value: string; label: string }[],
  value: string,
) => list.find((o) => o.value === value)?.label ?? value
