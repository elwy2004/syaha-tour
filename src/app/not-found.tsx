import Link from 'next/link'
import { Photo } from '@/components/Photo'

export default function NotFound() {
  return (
    <section className="hero not-found on-dark">
      <Photo name="aswan-shore" sizes="100vw" frame="hero-media" />
      <div className="hero-content">
        <div className="container stack">
          <p className="eyebrow">Page not found</p>
          <h1 className="h-hero hero-title">
            Lost on <em>the Nile?</em>
          </h1>
          <p className="lede hero-copy">The page you were looking for has drifted downstream. Let us point you home.</p>
          <div className="btn-row">
            <Link href="/" className="btn btn--light">
              Back to home <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/destinations" className="btn btn--ghost-light">
              Explore destinations
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
