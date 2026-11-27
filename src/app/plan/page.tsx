import type { Metadata } from 'next'
import { PageHero } from '@/components/PageHero'
import { InquiryForm } from '@/components/InquiryForm'
import { ContactLink } from '@/components/Tracked'
import { interestOptions } from '@/lib/inquiry'
import { whatsappHref } from '@/lib/whatsapp'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Plan Your Trip',
  description:
    'Tell Syaha Tour about your dates, travellers and interests, and we will help you plan your journey through Egypt.',
  alternates: { canonical: '/plan' },
}

/** Map destination slugs and related pages onto the form's interest options. */
const interestAlias: Record<string, string> = {
  'nubian-lunch-mango': 'mango-guesthouse',
  'luxor-temples-on-request': 'luxor',
}

export default async function PlanPage({ searchParams }: PageProps<'/plan'>) {
  const sp = await searchParams
  const raw = typeof sp.interest === 'string' ? sp.interest : ''
  const mapped = interestAlias[raw] ?? raw
  const initial = interestOptions.some((o) => o.value === mapped) ? [mapped] : []

  return (
    <>
      <PageHero
        photo="felucca-sunset"
        eyebrow="Plan your journey"
        title={
          <>
            Your Egyptian story <em>starts here.</em>
          </>
        }
        lede="Tell us what inspires you, and let us help you explore the possibilities for your next journey through Egypt."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Plan your trip' }]}
        short
      />

      <section className="section bg-paper" aria-labelledby="form-title">
        <div className="container split">
          <aside className="split-a stack-lg sticky" aria-label="Contact details">
            <div className="stack">
              <p className="eyebrow">Trip inquiry</p>
              <h2 id="form-title" className="h-2">
                Tell us about <em>your trip.</em>
              </h2>
              <p className="lede">
                A few details are all we need to start. There is no commitment: this is simply the beginning of a
                conversation.
              </p>
            </div>

            <ol className="steps" aria-label="What happens next">
              <li>Send your inquiry using the form.</li>
              <li>We reply personally, by your preferred contact method, to talk through ideas and dates.</li>
              <li>Together we shape a plan around your dates, interests and pace.</li>
            </ol>

            <div>
              <p className="caption">Prefer to write or call?</p>
              <div className="contact-card">
                <span className="caption">Email</span>
                <ContactLink href={`mailto:${site.email}`} channel="email">
                  {site.email}
                </ContactLink>
              </div>
              <div className="contact-card">
                <span className="caption">Phone</span>
                <ContactLink href={site.phoneHref} channel="phone">
                  {site.phone}
                </ContactLink>
              </div>
              <div className="contact-card">
                <span className="caption">WhatsApp</span>
                <ContactLink href={whatsappHref()} channel="whatsapp" target="_blank" rel="noopener noreferrer">
                  {site.whatsapp.display}
                </ContactLink>
              </div>
            </div>
          </aside>

          <div className="split-b">
            <InquiryForm initialInterests={initial} />
          </div>
        </div>
      </section>
    </>
  )
}
