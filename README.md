# Syaha Tour: website proposal

A premium, multi-page redesign of [syahatourtrips.com](https://www.syahatourtrips.com/), built with Next.js 16,
TypeScript and a hand-written CSS design system. All business facts come from the current website and the
Anakob site it links to. Nothing has been invented (no prices, durations, reviews or credentials).

## Run it

```bash
npm install
npm run dev -- -p 3180      # http://localhost:3180
npm run build && npm start  # production build
```

Node 20+ is required. Copy `.env.example` to `.env.local` to configure integrations (all optional in development).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Cinematic homepage: hero, Discover Egypt, destinations, experiences, Aswan, Anakob, Mango, tours, principles, invitation |
| `/destinations` | Overview of Cairo, Luxor and Aswan |
| `/destinations/[cairo\|luxor\|aswan]` | Destination stories, highlights, related experiences |
| `/experiences` | Browsable collection, filterable by destination (`?destination=aswan`) |
| `/experiences/[slug]` | Tour/experience detail with an "At a glance" panel and an inquiry CTA |
| `/stay/anakob` | Floating boutique hotel: design, gallery, amenities, location |
| `/stay/mango-guesthouse` | Guesthouse on Elephantine Island |
| `/about` | Brand story, built only from the business's own stated values |
| `/plan` | Trip inquiry form (`?interest=<slug>` pre-selects an interest) |
| `/privacy`, `/credits` | Privacy notice (draft for the client to review) and image credits |

## Where things live

```
src/content/      site.ts (contact details), destinations.ts, experiences.ts, stays.ts, photos.ts (image registry)
src/components/   Header, Footer, PageHero, Photo, ExperienceCard, AswanStory, InquiryForm, Tracked, Analytics
src/lib/          inquiry.ts (shared validation), deliver-inquiry.ts (server delivery), analytics.ts
src/app/          routes, API route (api/inquiry), sitemap.ts, robots.ts
public/images/    optimized photography (≤2400px). public/brand/ logos
```

Content is plain typed data, separate from layout, so adding languages later means adding translated
content files and a `[locale]` route segment. No component rewrites are needed.

## Trip inquiry form

The form validates on the client and again on the server (`src/lib/inquiry.ts`), has a spam honeypot and a
basic rate limit, and shows a success state **only** after the server confirms delivery.

`POST /api/inquiry` delivers through whichever channels are configured (server-side env vars only):

1. **Email (Resend):** `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` (verify the domain in Resend first).
2. **Webhook / CRM:** `INQUIRY_WEBHOOK_URL` (+ optional `INQUIRY_WEBHOOK_SECRET`, sent as `X-Webhook-Secret`).
   Works with Zapier, Make, HubSpot, n8n or a Google Apps Script that appends to a Sheet.
3. **Local file:** `data/inquiries.jsonl`. On automatically in development, and `INQUIRY_STORE=file` enables it on a
   persistent server. Do not rely on it on serverless hosts such as Vercel.

If no channel is configured in production, the API returns `503` and the form tells the visitor to email or
call directly. It never shows a false success.

## Analytics

`src/lib/analytics.ts` exposes `track(event, params)`. Events: `cta_click`, `destination_view`,
`experience_view`, `stay_view`, `inquiry_start`, `inquiry_submit`, `inquiry_success`, `inquiry_error`,
`contact_click`. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to load GA4, or plug in GTM or Plausible. No personal
data is ever sent in event parameters.

## Before going live

- Confirm image rights: Anakob and Mango photography is taken from their own sites. Destination photos are
  Unsplash-licensed (credited at `/credits`).
- The existing logo reads "Seyaha Tours" while the site uses "Syaha Tour". Confirm the preferred spelling.
- Confirm a WhatsApp number and real social profiles (the current site only shows Wix's placeholder icons).
- Review the privacy notice and add a cookie banner if analytics is enabled.
- Add verified prices or durations to `src/content/experiences.ts` when the business wants them shown.
