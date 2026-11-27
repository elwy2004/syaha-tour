/**
 * Business facts. Everything here was verified against the live site
 * (syahatourtrips.com, Oct 2026). Do not add details that are not on record.
 */
export const site = {
  name: 'Syaha Tour',
  legalName: 'Syaha tour / trips',
  tagline: 'Journeys through Egypt',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://syahatours.com',
  /** Zoho Mail inbox on the site's own domain (set up Nov 2026); receives all inquiries. */
  email: 'info@syahatours.com',
  phone: '+45 60 48 42 47',
  phoneHref: 'tel:+4560484247',
  /** The current site links to anakob.com from its Anakob features. */
  anakobUrl: 'https://anakob.com/',
  /**
   * Social profiles: the current site only shows Wix's default placeholder icons
   * (they link to Wix's own pages), so none are listed until the real ones are confirmed.
   */
  social: [] as { label: string; href: string }[],
  /** WhatsApp for all trip requests, confirmed by the business (Nov 2026). Digits only for wa.me links. */
  whatsapp: { number: '201014126275', display: '+20 101 412 6275' },
} as const

export const nav = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Anakob', href: '/stay/anakob' },
  { label: 'Mango Guesthouse', href: '/stay/mango-guesthouse' },
  { label: 'About', href: '/about' },
] as const

export const planCta = { label: 'Plan Your Journey', href: '/plan' } as const
