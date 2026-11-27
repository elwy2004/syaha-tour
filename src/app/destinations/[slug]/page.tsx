import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { ExperienceCard } from '@/components/ExperienceCard'
import { CtaLink, TrackView } from '@/components/Tracked'
import { destinations, getDestination } from '@/content/destinations'
import { experiencesFor } from '@/content/experiences'
import { photos } from '@/content/photos'
import { guides } from '@/content/guides'
import { FieldGuide, PlanningNotes, ByTraveller } from '@/components/FieldGuide'

export const dynamicParams = false

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: PageProps<'/destinations/[slug]'>): Promise<Metadata> {
  const d = getDestination((await params).slug)
  if (!d) return {}
  return {
    title: d.seo.title,
    description: d.seo.description,
    alternates: { canonical: `/destinations/${d.slug}` },
    openGraph: { images: [{ url: photos[d.hero].src.src, alt: photos[d.hero].alt }] },
  }
}

export default async function DestinationPage({ params }: PageProps<'/destinations/[slug]'>) {
  const d = getDestination((await params).slug)
  if (!d) notFound()
  const related = experiencesFor(d.experiences)
  const others = destinations.filter((o) => o.slug !== d.slug)
  const interest = d.slug
  const guide = guides[d.slug]

  return (
    <>
      <TrackView event="destination_view" params={{ destination: d.slug }} />
      <PageHero
        photo={d.hero}
        eyebrow={`${d.index} · ${d.region}`}
        title={d.name}
        lede={d.summary}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Destinations', href: '/destinations' }, { label: d.name }]}
      >
        <div className="btn-row">
          <CtaLink href={`/plan?interest=${interest}`} cta={`dest_${d.slug}_hero_plan`} className="btn btn--light">
            Plan a trip to {d.name} <span className="arrow" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </PageHero>

      <section className="section bg-ivory">
        <div className="container split">
          <div className="split-a stack sticky">
            <p className="eyebrow reveal">{d.kicker}</p>
            <h2 className="h-1 reveal">
              {d.slug === 'aswan' ? (
                <>
                  Slow down. <em>You’re in Aswan.</em>
                </>
              ) : d.slug === 'luxor' ? (
                <>
                  The world’s greatest <em>open-air museum.</em>
                </>
              ) : (
                <>
                  Where Egypt’s <em>story begins.</em>
                </>
              )}
            </h2>
          </div>
          <div className="split-b body-copy reveal">
            {d.intro.map((p) => (
              <p key={p.slice(0, 24)} className="lede" style={{ marginBottom: '1.2em' }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="highlights-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">Highlights</p>
              <h2 id="highlights-title" className="h-2 reveal">
                What to see in <em>{d.name}</em>
              </h2>
            </div>
          </div>
          <div className="highlight-list">
            {d.highlights.map((h, i) => (
              <article key={h.title} className="highlight">
                <div className="highlight-media">
                  <Photo name={h.photo} frame="ratio-landscape reveal-media" sizes="(max-width: 900px) 100vw, 58vw" />
                </div>
                <div className="highlight-text stack-sm">
                  <span className="numeral reveal">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h-3 reveal">{h.title}</h3>
                  <p className="lede reveal">{h.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FieldGuide guide={guide} name={d.name} />
      {guide.byTraveller && <ByTraveller items={guide.byTraveller} name={d.name} />}
      <PlanningNotes guide={guide} name={d.name} />

      {related.length > 0 && (
        <section className="section bg-ivory" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head">
              <div className="stack-sm">
                <p className="eyebrow reveal">Experiences</p>
                <h2 id="related-title" className="h-2 reveal">
                  Programmes &amp; ways to experience <em>{d.name}</em>
                </h2>
              </div>
              {d.slug === 'luxor' ? (
                <p className="lede reveal">
                  A suggested three-day programme, or a Luxor visit arranged around your own dates and interests.
                </p>
              ) : (
                <p className="lede reveal">Each experience can be arranged around your dates and your group.</p>
              )}
            </div>
            <div className="card-grid">
              {related.map((e) => (
                <ExperienceCard key={e.slug} e={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      {d.slug === 'aswan' && (
        <section className="section bg-sand" aria-labelledby="stay-title">
          <div className="container">
            <div className="section-head">
              <div className="stack-sm">
                <p className="eyebrow reveal">Where to stay</p>
                <h2 id="stay-title" className="h-2 reveal">
                  Two places to stay <em>on Elephantine Island</em>
                </h2>
              </div>
            </div>
            <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))' }}>
              <Link href="/stay/anakob" className="tile reveal">
                <Photo name="anakob-dusk" frame="ratio-landscape media--hover" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="tile-body">
                  <div className="tile-top">
                    <h3 className="h-3">Anakob</h3>
                    <span className="caption">Floating boutique hotel</span>
                  </div>
                  <p>Aswan’s first floating boutique hotel, with a Nile view from every bedroom.</p>
                </div>
              </Link>
              <Link href="/stay/mango-guesthouse" className="tile reveal reveal-d1">
                <Photo name="mango-rooftop-view" frame="ratio-landscape media--hover" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="tile-body">
                  <div className="tile-top">
                    <h3 className="h-3">Mango Guesthouse</h3>
                    <span className="caption">Island guesthouse</span>
                  </div>
                  <p>Local hospitality and traditional Nubian food among the gardens of Elephantine.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section section--tight bg-nile on-dark">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 48 }}>
            <div className="stack-sm">
              <p className="eyebrow">Continue the journey</p>
              <h2 className="h-2">
                More of <em>the Nile</em>
              </h2>
            </div>
          </div>
          <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))' }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/destinations/${o.slug}`} className="tile">
                <Photo name={o.cardPhoto} frame="ratio-wide media--hover" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="tile-body">
                  <div className="tile-top">
                    <h3 className="h-3">{o.name}</h3>
                    <span className="caption" style={{ color: 'rgba(247,242,232,.6)' }}>
                      {o.region}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
