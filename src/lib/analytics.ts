/**
 * Analytics integration point. Nothing is sent anywhere until a provider is configured.
 *
 * Events go to GA4 via `gtag` when it is loaded, otherwise to `window.dataLayer`
 * (Google Tag Manager), and to `window.plausible` if present. Set NEXT_PUBLIC_GA_MEASUREMENT_ID to load GA4
 * (see components/Analytics.tsx), or add another provider's script and read from dataLayer.
 *
 * Never put personal data (names, emails, phone numbers, free text) into event params.
 */
export type AnalyticsEvent =
  | 'cta_click'
  | 'destination_view'
  | 'experience_view'
  | 'stay_view'
  | 'inquiry_start'
  | 'inquiry_submit'
  | 'inquiry_success'
  | 'inquiry_error'
  | 'contact_click'

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (event: string, opts?: { props?: Params }) => void
  }
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === 'undefined') return
  try {
    if (window.gtag) window.gtag('event', event, params)
    else window.dataLayer?.push({ event, ...params })
    window.plausible?.(event, { props: params })
    if (process.env.NODE_ENV === 'development') console.debug('[analytics]', event, params)
  } catch {
    /* analytics must never break the page */
  }
}
