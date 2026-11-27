import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { ExperienceCard } from '@/components/ExperienceCard'
import { ContactLink, CtaLink, TrackView } from '@/components/Tracked'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { whatsappAbout } from '@/lib/whatsapp'
import { experiences, getExperience } from '@/content/experiences'
import { getDestination } from '@/content/destinations'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import { Itinerary } from '@/components/Itinerary'

export const dynamicParams = false

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: PageProps<'/experiences/[slug]'>): Promise<Metadata> {
  const e = getExperience((await params).slug)
  if (!e) return {}
  const dest = getDestination(e.destination)
  return {
    title: `${e.shortTitle}, ${dest?.name}`,
    description: e.summary,
    alternates: { canonical: `/experiences/${e.slug}` },
    openGraph: { images: [{ url: photos[e.photo].src.src, alt: photos[e.photo].alt }] },
  }
}

export default async function ExperiencePage({ params }: PageProps<'/experiences/[slug]'>) {
  const e = getExperience((await params).slug)
  if (!e) notFound()
  const dest = getDestination(e.destination)!
  const more = experiences.filter((x) => x.slug !== e.slug && x.destination === e.destination).slice(0, 3)
  const fallback = more.length ? more : experiences.filter((x) => x.slug !== e.slug).slice(0, 3)
  const gallery = e.gallery.filter((g) => g !== e.photo)

  return (
    <>
      <TrackView event="experience_view" params={{ experience: e.slug, destination: e.destination }} />
      <PageHero
        photo={e.photo}
        eyebrow={`${dest.name} · ${e.category}`}
        title={e.shortTitle}
        lede={e.summary}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Experiences', href: '/experiences' },
          { label: e.shortTitle },
        ]}
        short
      />

      <section className="section bg-ivory">
        <div className="container split split--detail">
          <div className="split-main stack-lg">
            <div className="stack">
              <p className="eyebrow reveal">The experience</p>
              <h2 className="h-2 reveal">{e.title}</h2>
              <div className="body-copy reveal">
                {e.body.map((p) => (
                  <p key={p.slice(0, 24)} className="lede">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="stack-sm reveal">
              <p className="caption">Covers</p>
              <ul className="chips">
                {e.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>

            {e.itinerary && <Itinerary days={e.itinerary} notes={e.notes} />}

            {gallery.length > 0 && (
              <div className="gallery">
                {gallery.slice(0, 2).map((g, i) => (
                  <Photo
                    key={g}
                    name={g}
                    frame={`reveal-media ${i === 0 ? 'ratio-landscape' : 'ratio-portrait'}`}
                    style={{ gridColumn: gallery.length === 1 ? '1 / -1' : i === 0 ? '1 / span 7' : '8 / span 5' }}
                    sizes="(max-width: 760px) 100vw, 40vw"
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="split-side" aria-label="At a glance">
            <div className="sticky stack">
              <p className="eyebrow">At a glance</p>
              <dl className="facts">
                <div>
                  <dt>Destination</dt>
                  <dd>
                    <Link href={`/destinations/${dest.slug}`}>{dest.name}</Link>
                  </dd>
                </div>
                {e.facts
                  .filter((f) => f.label !== 'Destination')
                  .map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                <div>
                  <dt>Price &amp; timing</dt>
                  <dd>On inquiry</dd>
                </div>
              </dl>
              <p className="note">
                Rates and timings depend on your dates and group size. Send us an inquiry and we will come back to
                you with the details.
              </p>
              <div className="stack-sm">
                <CtaLink href={`/plan?interest=${e.slug}`} cta={`exp_${e.slug}_inquire`} className="btn" style={{ width: '100%' }}>
                  Inquire about this tour <span className="arrow" aria-hidden="true">→</span>
                </CtaLink>
                <ContactLink
                  href={whatsappAbout(e.title)}
                  channel="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                  style={{ width: '100%' }}
                >
                  <WhatsAppIcon /> Ask on WhatsApp
                </ContactLink>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Inquiry: ${e.shortTitle}`)}`} className="btn btn--ghost" style={{ width: '100%' }}>
                  Email Syaha
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="more-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow">Keep exploring</p>
              <h2 id="more-title" className="h-2">
                More experiences
              </h2>
            </div>
            <Link href="/experiences" className="link-line">
              All experiences <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="card-grid">
            {fallback.map((x) => (
              <ExperienceCard key={x.slug} e={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
