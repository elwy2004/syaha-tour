import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { ContactLink, CtaLink, TrackView } from '@/components/Tracked'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { whatsappAbout } from '@/lib/whatsapp'
import { anakob } from '@/content/stays'
import { site } from '@/content/site'
import anakobLogo from '../../../../public/brand/anakob-logo.png'

export const metadata: Metadata = {
  title: 'Anakob: Aswan’s First Floating Boutique Hotel',
  description:
    'Stay aboard Anakob on the Nile at Elephantine Island, Aswan: Nubian art and culture, a Nile view from every bedroom and a sundeck shaped like a felucca sail.',
  alternates: { canonical: '/stay/anakob' },
  openGraph: { images: [{ url: '/images/anakob-bluehour.jpg', alt: 'Anakob on the Nile at blue hour' }] },
}

export default function AnakobPage() {
  return (
    <>
      <TrackView event="stay_view" params={{ stay: 'anakob' }} />
      <PageHero
        photo="anakob-bluehour"
        eyebrow={`Anakob · ${anakob.location}`}
        title={
          <>
            The magic of Nubia, <em>from the Nile.</em>
          </>
        }
        lede="Aswan’s first floating boutique hotel, designed around the river, the light and the art of Nubia."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Stay' }, { label: 'Anakob' }]}
      >
        <div className="btn-row">
          <CtaLink href="/plan?interest=anakob" cta="anakob_hero_inquire" className="btn btn--light">
            Ask about a stay <span className="arrow" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </PageHero>

      <section className="section bg-sand">
        <div className="container split split--center">
          <div className="split-a stack">
            <div className="nubian-band" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <Image src={anakobLogo} alt="Anakob" className="anakob-logo" sizes="210px" />
            <p className="lede reveal">{anakob.intro}</p>
          </div>
          <div className="split-b">
            <Photo name="anakob-exterior" frame="ratio-portrait reveal-media" sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="figure-cap">
              <span>Anakob on the Nile, Aswan</span>
              <span>Photography: Anakob</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="design-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Designed for the river</p>
              <h2 id="design-title" className="h-1 reveal">
                Every detail <em>faces the Nile.</em>
              </h2>
            </div>
          </div>
          <div className="highlight-list">
            {anakob.design.map((d, i) => (
              <article key={d.title} className="highlight">
                <div className="highlight-media">
                  <Photo
                    name={(['anakob-aerial', 'anakob-sundeck-day', 'anakob-room-3', 'anakob-breakfast'] as const)[i]}
                    frame="ratio-landscape reveal-media"
                    sizes="(max-width: 900px) 100vw, 58vw"
                  />
                </div>
                <div className="highlight-text stack-sm">
                  <span className="numeral reveal">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h-3 reveal">{d.title}</h3>
                  <p className="lede reveal">{d.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Houseboat rooms &amp; shared spaces</p>
              <h2 id="gallery-title" className="h-2 reveal">
                Calm rooms, <em>open views.</em>
              </h2>
            </div>
          </div>
          <div className="gallery">
            <Photo name="anakob-room" frame="g1 reveal-media" sizes="(max-width: 760px) 100vw, 66vw" />
            <Photo name="anakob-bath" frame="g2 reveal" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="anakob-room-2" frame="g3 reveal" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="anakob-lounge" frame="g4 reveal reveal-d1" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="anakob-sundeck" frame="g5 reveal reveal-d2" sizes="(max-width: 760px) 100vw, 33vw" />
            <Photo name="anakob-moored" frame="g6 reveal" sizes="(max-width: 760px) 100vw, 40vw" />
            <Photo name="anakob-dusk" frame="g7 reveal reveal-d1" sizes="(max-width: 760px) 100vw, 60vw" />
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="amenities-title">
        <div className="container split">
          <div className="split-a stack">
            <p className="eyebrow">Amenities</p>
            <h2 id="amenities-title" className="h-2">
              Comfort, <em>Nubian style.</em>
            </h2>
            <p className="lede">
              Shared spaces made for slow mornings and long afternoons, and private rooms finished with handmade
              kilims and Nubian artwork.
            </p>
          </div>
          <div className="split-b stack-lg">
            <div className="stack-sm">
              <p className="caption">In every room</p>
              <ul className="amenities">
                {anakob.privateAmenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <div className="stack-sm">
              <p className="caption">Shared</p>
              <ul className="amenities">
                {anakob.sharedAmenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-nile on-dark" aria-labelledby="location-title">
        <div className="container split split--center">
          <div className="split-a stack">
            <p className="eyebrow">Location</p>
            <h2 id="location-title" className="h-2">
              Moored at <em>Elephantine Island.</em>
            </h2>
            <p className="lede">
              In the heart of Aswan, a short distance from the island’s Nubian villages and the river’s most
              beautiful landmarks.
            </p>
            <ul className="distances" aria-label="Distances from Anakob">
              {anakob.nearby.map((n) => (
                <li key={n.place}>
                  <span>{n.place}</span>
                  <span>{n.distance}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="split-b">
            <Photo name="aswan-aerial" frame="ratio-portrait" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section section--tight bg-sand">
        <div className="container split split--center">
          <div className="split-a stack">
            <h2 className="h-2">
              Stay aboard <em>Anakob.</em>
            </h2>
          </div>
          <div className="split-b stack">
            <p className="lede">
              Tell us your dates and who is travelling, and we will come back to you about staying aboard Anakob as
              part of your time in Aswan.
            </p>
            <div className="btn-row">
              <CtaLink href="/plan?interest=anakob" cta="anakob_footer_inquire" className="btn">
                Ask about a stay <span className="arrow" aria-hidden="true">→</span>
              </CtaLink>
              <ContactLink
                href={whatsappAbout('a stay aboard Anakob')}
                channel="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <WhatsAppIcon /> WhatsApp
              </ContactLink>
              <a href={site.anakobUrl} className="link-line" target="_blank" rel="noopener noreferrer">
                Visit anakob.com <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
