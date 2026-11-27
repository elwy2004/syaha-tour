import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { destinations } from '@/content/destinations'

export const metadata: Metadata = {
  title: 'Destinations: Cairo, Luxor & Aswan',
  description:
    'Follow the Nile from the Pyramids of Giza to the temples of Luxor and the Nubian villages of Aswan. Explore Syaha Tour’s destinations in Egypt.',
  alternates: { canonical: '/destinations' },
}

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        photo="aswan-west-bank"
        eyebrow="Destinations"
        title={
          <>
            Follow <em>the Nile.</em>
          </>
        }
        lede="Three destinations along one river, from the pyramids of the north to the temples and islands of the south."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Destinations' }]}
      />

      <section className="section bg-ivory">
        <div className="container highlight-list">
          {destinations.map((d) => (
            <article key={d.slug} className="highlight">
              <Link href={`/destinations/${d.slug}`} className="highlight-media" tabIndex={-1} aria-hidden="true">
                <Photo name={d.cardPhoto} frame="ratio-landscape media--hover reveal-media" sizes="(max-width: 900px) 100vw, 58vw" />
              </Link>
              <div className="highlight-text stack">
                <span className="numeral reveal">{d.index}</span>
                <p className="eyebrow reveal">{d.region}</p>
                <h2 className="dest-big reveal">
                  <Link href={`/destinations/${d.slug}`}>{d.name}</Link>
                </h2>
                <p className="lede reveal">{d.summary}</p>
                <div className="reveal">
                  <Link href={`/destinations/${d.slug}`} className="link-line">
                    Explore {d.name} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tight bg-sand">
        <div className="container split split--center">
          <div className="split-a stack">
            <p className="eyebrow">Not sure where to begin?</p>
            <h2 className="h-2">
              Tell us what inspires you, <em>we’ll shape the route.</em>
            </h2>
          </div>
          <div className="split-b stack">
            <p className="lede">
              Many travellers combine the pyramids of Cairo with the temples and Nubian culture of the south. Share
              your dates and interests and we will help you plan a journey that fits.
            </p>
            <div className="btn-row">
              <Link href="/plan" className="btn">
                Plan Your Trip <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
