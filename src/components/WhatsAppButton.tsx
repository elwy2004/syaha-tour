'use client'

import { track } from '@/lib/analytics'
import { whatsappHref } from '@/lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Floating "Chat on WhatsApp" button, shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with Syaha Tour on WhatsApp (opens WhatsApp)"
      onClick={() => track('contact_click', { channel: 'whatsapp', placement: 'floating' })}
    >
      <WhatsAppIcon className="wa-float-icon" />
      <span className="wa-float-label">WhatsApp</span>
    </a>
  )
}
