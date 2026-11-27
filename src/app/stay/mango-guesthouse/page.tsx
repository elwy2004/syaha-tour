import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { ContactLink, CtaLink, TrackView } from '@/components/Tracked'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { whatsappAbout } from '@/lib/whatsapp'
import { mango } from '@/content/stays'
import { getGoogleRating } from '@/lib/google-rating'
import mangoLogo from '../../../../public/brand/mango-logo.png'

export const metadata: Metadata = {
  title: 'Mango Guesthouse, Elephantine Island, Aswan',
  description:
    'Mango Guesthouse on Elephantine Island, Aswan: local hospitality, traditional Nubian food and the slow rhythm of island life on the Nile.',
  alternates: { canonical: '/stay/mango-guesthouse' },
  openGraph: { images: [{ url: '/images/mango-facade.jpg', alt: 'Mango Guesthouse on Elephantine Island' }] },
}

/** Refresh the Google rating at most once a day. */
export const revalidate = 86400

const island = [
  {
    title: 'An island in the Nile',
    text: 'Elephantine sits in the middle of the river opposite Aswan, a green island of gardens, palm trees and quiet lanes, reached by a short boat ride.',
  },
  {
    title: 'Nubian villages',
    text: 'The island is home to Nubian villages, where painted houses and everyday life carry on at their own unhurried pace.',
  },
  {
    title: 'Ancient Abu',
    text: 'At its southern tip lie the ruins of ancient Abu, one of the oldest settlements in Egypt, and one of the river’s historic Nilometers.',
  },
]

export default async function MangoPage() {
  const rating = await getGoogleRating({
    query: mango.google.query,
    nameMustInclude: 'mango',
    coords: mango.coords,
    fallback: { rating: mango.google.rating, reviews: mango.google.reviews },
  })

  return (
    <>
      <TrackView event="stay_view" params={{ stay: 'mango-guesthouse' }} />
      <PageHero
        photo="mango-facade"
        eyebrow={`Mango Guesthouse · ${mango.location}`}
        title={
          <>
            An island welcome, <em>Nubian style.</em>
          </>
        }
        lede="Local hospitality, traditional food and the gentle rhythm of island life, in the middle of the Nile at Aswan."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Stay' }, { label: 'Mango Guesthouse' }]}
      >
        <div className="btn-row">
          <CtaLink href="/plan?interest=mango-guesthouse" cta="mango_hero_inquire" className="btn btn--light">
            Ask about Mango Guesthouse <span className="arrow" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </PageHero>

      <section className="section bg-paper mango" aria-labelledby="table-title">
        <div className="container split split--center">
          <div className="split-a stack">
            <Image src={mangoLogo} alt="The Mango Guesthouse" className="mango-logo" sizes="240px" />
            <p className="eyebrow">{mango.descriptor}</p>
            <a
              href={mango.google.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rating-badge"
              aria-label={`Rated ${rating.rating} out of 5 on Google from ${rating.reviews} reviews (opens Google Maps)`}
            >
              <span className="rating-score">{rating.rating}</span>
              <span className="rating-stars" aria-hidden="true">★★★★★</span>
              <span className="rating-meta">on Google · {rating.reviews} reviews</span>
            </a>
            <p className="lede">{mango.intro}</p>
            <h2 id="table-title" className="h-3 reveal">
              Traditional Nubian food, <em>shared.</em>
            </h2>
            <blockquote className="mango-quote reveal">
              <p style={{ margin: 0 }}>Local, traditional Nubian food at Mango Guesthouse, on Elephantine Island.</p>
            </blockquote>
            <p className="lede reveal">
              Meals are served in a shaded courtyard where guests sit down together: one of the simplest and warmest
              ways to experience Nubian hospitality.
            </p>
            <div className="reveal">
              <Link href="/experiences/nubian-lunch-mango" className="link-line" style={{ color: 'var(--rose)' }}>
                The Nubian food experience <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="split-b">
            <div className="mango-food">
              <Photo name="mango-lunch" frame="ratio-portrait reveal-media" sizes="(max-width: 900px) 100vw, 50vw" />
              <Photo name="mango-dessert" frame="ratio-square reveal-media mango-food-inset" sizes="(max-width: 900px) 45vw, 20vw" />
            </div>
            <div className="figure-cap">
              <span>Lunch in the courtyard, and something sweet to finish</span>
              <span>Mango Guesthouse</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ivory mango" aria-labelledby="roof-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">The rooftop terrace</p>
              <h2 id="roof-title" className="h-2 reveal">
                The Nile, <em>from the roof.</em>
              </h2>
            </div>
            <p className="lede reveal">
              The rooftop terrace looks out over the palms to the Nile and the golden dunes of the west bank: a place
              for breakfast in the morning sun, and for long evenings as the light fades over the river.
            </p>
          </div>
          <Photo name="mango-rooftop-view" frame="ratio-cinema reveal-media" sizes="100vw" />
          <div className="figure-cap">
            <span>The view from the roof, across the Nile to the west bank</span>
            <span>Mango Guesthouse</span>
          </div>
          <div className="mango-gallery mango-gallery--pair">
            <Photo name="mango-rooftop" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
            <Photo name="mango-rooftop-above" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section section--tight bg-paper mango" aria-labelledby="house-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">The house</p>
              <h2 id="house-title" className="h-2 reveal">
                Gardens, courtyards <em>&amp; Nubian colour.</em>
              </h2>
            </div>
            <p className="lede reveal">
              A garden of palms and flowers, shaded courtyards hung with tentmaker fabric, and walls painted with
              portraits and scenes of Nubian life.
            </p>
          </div>
          <div className="mango-gallery">
            <Photo name="mango-garden-evening" frame="mg-a ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 58vw" />
            <Photo name="mango-path" frame="mg-b ratio-portrait reveal-media" sizes="(max-width: 760px) 100vw, 40vw" />
            <Photo name="mango-mural-lounge" frame="mg-c ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="mango-hall" frame="mg-d ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="mango-courtyard" frame="mg-e ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 33vw" />
          </div>
        </div>
      </section>

      <section className="section section--tight bg-ivory mango" aria-labelledby="rooms-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">The rooms</p>
              <h2 id="rooms-title" className="h-2 reveal">
                Bright, simple <em>&amp; restful.</em>
              </h2>
            </div>
            <p className="lede reveal">
              Clean, light-filled rooms with Nubian touches, from vaulted ceilings and handmade textiles to paintings
              of the desert.
            </p>
          </div>
          <div className="mango-rooms">
            <Photo name="mango-room-vaulted" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
            <Photo name="mango-room-striped" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
            <Photo name="mango-room-sitting" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
            <Photo name="mango-room-double" frame="ratio-landscape reveal-media" sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section bg-nile on-dark" aria-labelledby="island-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Elephantine Island</p>
              <h2 id="island-title" className="h-1 reveal">
                Life on <em>the island.</em>
              </h2>
            </div>
            <p className="lede reveal">
              Staying on Elephantine means stepping away from the bustle of Aswan while staying right in the middle of
              it.
            </p>
          </div>
          <div className="principles">
            {island.map((p, i) => (
              <div key={p.title} className="principle reveal">
                <span className="numeral">{['I', 'II', 'III'][i]}</span>
                <h3 className="h-4">{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
            <div className="principle reveal">
              <span className="numeral">IV</span>
              <h3 className="h-4">Close to everything</h3>
              <p>
                From the island, Philae, the Nubian villages of the west bank and a felucca on the river are all within
                easy reach.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 'clamp(48px, 6vw, 88px)' }}>
            <Photo name="aswan-aerial" frame="ratio-cinema parallax" sizes="100vw" />
            <div className="figure-cap">
              <span>Aswan and its islands from above</span>
              <span>Photography: Anakob</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand mango" aria-labelledby="getting-title">
        <div className="container split split--center">
          <div className="split-a stack">
            <p className="eyebrow reveal">Getting there</p>
            <h2 id="getting-title" className="h-2 reveal">
              A short boat ride <em>across the Nile.</em>
            </h2>
            <p className="lede reveal">
              Elephantine Island lies in the middle of the river, directly opposite Aswan’s Corniche. A short boat
              ride brings you from the city to the island, and from there to the guesthouse among its gardens.
            </p>
            <p className="lede reveal">
              Tell us how you are arriving, by air, rail or river, and we will help you plan the last stretch.
            </p>
            <div className="reveal">
              <a href={mango.google.url} target="_blank" rel="noopener noreferrer" className="link-line" style={{ color: 'var(--rose)' }}>
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="split-b">
            <div className="map-frame reveal">
              <iframe
                title="Map showing Mango Guesthouse on Elephantine Island, Aswan"
                src={`https://www.google.com/maps?q=${mango.coords.lat},${mango.coords.lng}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight bg-paper">
        <div className="container split split--center">
          <div className="split-a stack">
            <h2 className="h-2">
              Stay at <em>Mango Guesthouse.</em>
            </h2>
          </div>
          <div className="split-b stack">
            <p className="lede">
              Share your dates and plans, and we will get back to you about staying at Mango Guesthouse as part of your
              journey through Aswan.
            </p>
            <div className="btn-row">
              <CtaLink href="/plan?interest=mango-guesthouse" cta="mango_footer_inquire" className="btn">
                Ask about a stay <span className="arrow" aria-hidden="true">→</span>
              </CtaLink>
              <ContactLink
                href={whatsappAbout('Mango Guesthouse')}
                channel="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <WhatsAppIcon /> WhatsApp
              </ContactLink>
              <Link href="/destinations/aswan" className="link-line">
                Explore Aswan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
