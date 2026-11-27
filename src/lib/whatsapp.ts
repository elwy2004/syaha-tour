import { site } from '@/content/site'

const DEFAULT_MESSAGE = 'Hello Syaha Tour, I would like to ask about a trip to Egypt.'

/** A wa.me link to the business number, optionally with a pre-filled message. */
export function whatsappHref(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

/** Pre-filled message for a specific tour, stay or destination. */
export function whatsappAbout(subject: string): string {
  return whatsappHref(`Hello Syaha Tour, I would like to ask about: ${subject}.`)
}
