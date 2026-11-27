import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { CtaLink } from '@/components/Tracked'
import { whatsappHref } from '@/lib/whatsapp'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About Syaha Tour',
  description:
    'Syaha Tour arranges trips and tours in Egypt, from Cairo and the Pyramids of Giza to Aswan, Nubia and the Nile, with personal planning and flexible arrangements.',
  alternates: { canonical: '/about' },
}

const offer = [
  {
    title: 'Private touring in Cairo',
    text: 'The Pyramids of Giza, the Sphinx, Memphis and Saqqara, with lunch and camels included.',
    href: '/experiences/cairo-private-giza-memphis-saqqara',
  },
  {
    title: 'Aswan tours & excursions',
    text: 'Philae, Abu Simbel, Edfu and Kom Ombo, and the Aswan High Dam, led by experienced local guides.',
    href: '/destinations/aswan',
  },
  {
    title: 'Nubian culture',
    text: 'Village visits, traditional cuisine and customs, and time on the river aboard a felucca.',
    href: '/experiences/nubian-village',
  },
  {
    title: 'Distinctive stays',
    text: 'Anakob, the floating boutique hotel, and Mango Guesthouse, both on Elephantine Island.',
    href: '/stay/anakob',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="aswan-shore"
        eyebrow="About Syaha"
        title={
          <>
            Egypt, <em>arranged with care.</em>
          </>
        }
        lede="Syaha Tour arranges trips and tours in Egypt: personal, flexible and built around the traveller."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        short
      />

      <section className="section bg-ivory">
        <div className="container split">
          <div className="split-a stack sticky">
            <p className="eyebrow reveal">Our approach</p>
            <h2 className="h-1 reveal">
              Your time is <em>valuable.</em>
            </h2>
            <p className="display reveal" style={{ fontSize: '1.4rem', fontStyle: 'italic', color: 'var(--muted)' }}>
              <span lang="ar">سياحة</span>, <em>siyaha</em>: the Arabic word for tourism and travel.
            </p>
          </div>
          <div className="split-b body-copy reveal">
            <p className="lede">
              At Syaha Tour we are passionate about good experiences, exceptional service and positive team spirit.
              We understand how valuable your time is, which is why we leave no stone unturned to find the right
              solution for you.
            </p>
            <p className="lede">
              We work hard to offer smart, flexible and affordable services. Whatever you are looking for, we go out of
              our way to tailor the journey to you, and to make sure every detail is simple, seamless and handled in
              good time.
            </p>
            <p className="lede">
              Every trip starts with a personal conversation. You are welcome to contact us at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-paper" aria-labelledby="offer-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">What we arrange</p>
              <h2 id="offer-title" className="h-2 reveal">
                From the pyramids <em>to Nubia.</em>
              </h2>
            </div>
          </div>
          <div className="split split--rev split--center">
            <div className="split-b">
              <Photo name="aswan-west-bank" frame="ratio-portrait reveal-media" sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <ul className="split-a feature-list">
              {offer.map((o) => (
                <li key={o.title} className="reveal">
                  <strong>
                    <Link href={o.href}>{o.title}</Link>
                  </strong>
                  <span>{o.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-nile on-dark" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <div className="stack-sm">
              <p className="eyebrow reveal">How it works</p>
              <h2 id="how-title" className="h-2 reveal">
                Planning, <em>together.</em>
              </h2>
            </div>
          </div>
          <div className="principles">
            {[
              ['Tell us about your trip', 'Share your dates, who is travelling and what inspires you, through the inquiry form, by email or by phone.'],
              ['A personal conversation', 'We talk through the possibilities with you and suggest experiences that suit your pace and interests.'],
              ['A tailored plan', 'Together we shape the details, timings and costs around your dates and interests.'],
              ['Enjoy Egypt', 'Travel with experienced local guides, and with us a message away.'],
            ].map(([t, d], i) => (
              <div key={t} className="principle reveal">
                <span className="numeral">{['I', 'II', 'III', 'IV'][i]}</span>
                <h3 className="h-4">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight bg-sand">
        <div className="container split split--center">
          <div className="split-a stack">
            <h2 className="h-2">
              Let’s talk about <em>your journey.</em>
            </h2>
          </div>
          <div className="split-b stack">
            <p className="lede">
              Write to us at <a href={`mailto:${site.email}`}>{site.email}</a>, call{' '}
              <a href={site.phoneHref}>{site.phone}</a>, message us on{' '}
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                WhatsApp ({site.whatsapp.display})
              </a>
              , or send a trip inquiry.
            </p>
            <div className="btn-row">
              <CtaLink href="/plan" cta="about_contact" className="btn">
                Contact Syaha <span className="arrow" aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
