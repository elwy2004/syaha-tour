import 'server-only'

export type GoogleRating = { rating: string; reviews: number }

type PlaceQuery = {
  /** Text search, e.g. "Mango Guesthouse Elephantine Island Aswan" */
  query: string
  /** Lower-case fragment the matched place name must contain */
  nameMustInclude: string
  coords: { lat: number; lng: number }
  /** Last known values, shown when the API is not configured or fails */
  fallback: GoogleRating
}

const SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText'
const SEARCH_RADIUS_METRES = 300
const TIMEOUT_MS = 8_000

type PlacesResponse = {
  places?: { displayName?: { text?: string }; rating?: number; userRatingCount?: number }[]
}

/**
 * Live Google rating via the Places API (New). Needs GOOGLE_PLACES_API_KEY on the
 * server; without it, or on any error, the stored fallback is returned so the
 * badge never breaks. Pages using this should set `revalidate` so Google is
 * called at most once per period.
 */
export async function getGoogleRating({ query, nameMustInclude, coords, fallback }: PlaceQuery): Promise<GoogleRating> {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return fallback

  try {
    const res = await fetch(SEARCH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'places.displayName,places.rating,places.userRatingCount',
      },
      body: JSON.stringify({
        textQuery: query,
        maxResultCount: 3,
        locationBias: {
          circle: { center: { latitude: coords.lat, longitude: coords.lng }, radius: SEARCH_RADIUS_METRES },
        },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!res.ok) throw new Error(`Places API responded ${res.status}`)

    const data = (await res.json()) as PlacesResponse
    const place = data.places?.find((p) => p.displayName?.text?.toLowerCase().includes(nameMustInclude))
    if (typeof place?.rating !== 'number' || typeof place.userRatingCount !== 'number') {
      throw new Error(`No rated place matching "${nameMustInclude}" in Places results`)
    }
    return { rating: place.rating.toFixed(1), reviews: place.userRatingCount }
  } catch (err) {
    console.error('[google-rating] falling back to stored rating', err)
    return fallback
  }
}
