import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { ExperienceCard } from '@/components/ExperienceCard'
import { experiences } from '@/content/experiences'
import { destinations } from '@/content/destinations'

export const metadata: Metadata = {
  title: 'Experiences & Tours in Egypt',
  description:
    'Private tours of Giza, Memphis and Saqqara, excursions to Abu Simbel, Philae, Edfu and Kom Ombo, Nubian village visits, felucca sailing and Nubian cuisine.',
  alternates: { canonical: '/experiences' },
}

const filters = [{ slug: 'all', name: 'All' }, ...destinations.map((d) => ({ slug: d.slug, name: d.name }))]

export default async function ExperiencesPage({ searchParams }: PageProps<'/experiences'>) {
  const sp = await searchParams
  const raw = typeof sp.destination === 'string' ? sp.destination : 'all'
  const active = filters.some((f) => f.slug === raw) ? raw : 'all'
  const list = active === 'all' ? experiences : experiences.filter((e) => e.destination === active)

  return (
    <>
      <PageHero
        photo="philae"
        eyebrow="Experiences & tours"
        title={
          <>
            Experiences <em>worth travelling for.</em>
          </>
        }
        lede="Ancient temples, guided excursions with experienced local guides, Nubian culture and slow days on the river."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Experiences' }]}
        short
      />

      <section className="section bg-ivory" aria-labelledby="list-title">
        <div className="container">
          <h2 id="list-title" className="sr-only">
            {active === 'all' ? 'All experiences' : `Experiences in ${filters.find((f) => f.slug === active)?.name}`}
          </h2>
          <nav className="filter-bar" aria-label="Filter by destination">
            {filters.map((f) => (
              <Link
                key={f.slug}
                href={f.slug === 'all' ? '/experiences' : `/experiences?destination=${f.slug}`}
                aria-current={active === f.slug ? 'true' : undefined}
                scroll={false}
              >
                {f.name}
                <span className="sr-only">
                  {' '}
                  ({f.slug === 'all' ? experiences.length : experiences.filter((e) => e.destination === f.slug).length})
                </span>
              </Link>
            ))}
          </nav>

          {list.length ? (
            <div className="card-grid">
              {list.map((e) => (
                <ExperienceCard key={e.slug} e={e} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="h-3">Nothing listed here yet.</p>
              <p>
                Tell us what you have in mind and we will help you plan it.{' '}
                <Link href="/plan" className="link-line">
                  Plan your trip
                </Link>
              </p>
            </div>
          )}

          <p className="note" style={{ marginTop: 'clamp(56px, 7vw, 96px)', maxWidth: '42em' }}>
            Prices and timings depend on your dates, group size and how you would like to travel, so every experience
            is confirmed personally. Send us an inquiry and we will reply with the details.
          </p>
        </div>
      </section>
    </>
  )
}
