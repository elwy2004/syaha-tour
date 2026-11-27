import type { Metadata } from 'next'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description: 'How Syaha Tour uses the information you share through the trip inquiry form.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <section className="section bg-paper" style={{ paddingTop: 'calc(var(--header-h) + 80px)' }}>
      <div className="container container--narrow prose">
        <p className="eyebrow">Legal</p>
        <h1 className="h-1" style={{ marginTop: 20 }}>
          Privacy notice
        </h1>
        <p className="lede" style={{ marginTop: 28 }}>
          This notice explains what happens to the information you share with {site.name} through this website.
        </p>

        <h2>What we collect</h2>
        <p>
          When you send a trip inquiry, we receive the details you enter: your name, email address, country of
          residence, number of travellers, preferred dates, the destinations and experiences you are interested in,
          your budget if you choose to share it, your message, your preferred contact method and, if you choose phone
          or WhatsApp, your phone number. With each inquiry we also receive the approximate location (country and
          city) that your internet connection reports, which helps us reply in the right time zone and language.
        </p>
        <p>
          If you contact us on WhatsApp, your messages are handled through WhatsApp under its own privacy terms.
        </p>

        <h2>How we use it</h2>
        <p>
          We use these details only to reply to your inquiry and to help plan your trip. We do not sell your
          information, and we do not add you to marketing lists without your permission.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep inquiry details for as long as we need them to respond to you and to arrange any trip you decide to
          take with us. You can ask us to delete them at any time.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask to see, correct or delete the information we hold about you. Write to us at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Analytics</h2>
        <p>
          We use Vercel Web Analytics to understand how the website is used, for example which pages are visited and
          from which countries. It does not use cookies, does not identify you personally, and only reports totals
          across all visitors.
        </p>

        <p className="note" style={{ marginTop: 48 }}>
          Last updated: November 2026.
        </p>
      </div>
    </section>
  )
}
