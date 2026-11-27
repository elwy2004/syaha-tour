'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { track, type AnalyticsEvent } from '@/lib/analytics'

type LinkProps = React.ComponentProps<typeof Link> & { cta: string }

/** An internal link that reports a `cta_click` event. */
export function CtaLink({ cta, onClick, ...props }: LinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track('cta_click', { cta, href: String(props.href) })
        onClick?.(e)
      }}
    />
  )
}

/** mailto: / tel: links that report which channel was used (never the address itself). */
export function ContactLink({
  channel,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { channel: 'email' | 'phone' | 'whatsapp' }) {
  return <a {...props} onClick={() => track('contact_click', { channel })} />
}

/** Fires a page-level view event once, e.g. destination_view. */
export function TrackView({ event, params }: { event: AnalyticsEvent; params: Record<string, string> }) {
  const key = JSON.stringify(params)
  useEffect(() => {
    track(event, JSON.parse(key))
  }, [event, key])
  return null
}
