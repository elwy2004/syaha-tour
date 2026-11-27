import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { Analytics } from '@/components/Analytics'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { site } from '@/content/site'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Syaha Tour | Journeys Through Egypt: Cairo, Luxor & Aswan',
    template: '%s | Syaha Tour',
  },
  description:
    'Discover Egypt beyond the ordinary with Syaha Tour: the Pyramids of Giza, the temples of Luxor and Aswan, Nubian villages, felucca sailing and boutique stays on the Nile.',
  applicationName: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_GB',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'A felucca sailing on the Nile at golden hour' }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  robots: process.env.SITE_NOINDEX === '1' ? { index: false, follow: false } : undefined,
}

export const viewport: Viewport = {
  themeColor: '#0e2a35',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  )
}
