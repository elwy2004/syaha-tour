import { NextResponse } from 'next/server'
import { visitorLocation } from '@/lib/geo'

export const dynamic = 'force-dynamic'

/** The visitor's approximate location, so browser-side form submissions can include it. */
export function GET(request: Request) {
  return NextResponse.json(visitorLocation(request.headers), { headers: { 'Cache-Control': 'no-store' } })
}
