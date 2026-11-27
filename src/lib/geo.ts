import 'server-only'
import type { VisitorLocation } from './inquiry-format'

const decode = (v: string | null): string | undefined => {
  if (!v) return undefined
  try {
    return decodeURIComponent(v)
  } catch {
    return v
  }
}

/** Vercel geo headers (city is URI-encoded). Empty in local development. */
export function visitorLocation(headers: Headers): VisitorLocation {
  return {
    country: headers.get('x-vercel-ip-country') ?? undefined,
    region: decode(headers.get('x-vercel-ip-country-region')),
    city: decode(headers.get('x-vercel-ip-city')),
  }
}
