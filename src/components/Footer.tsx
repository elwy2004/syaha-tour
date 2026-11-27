import Link from 'next/link'
import { whatsappHref } from '@/lib/whatsapp'
import { site } from '@/content/site'
import { destinations } from '@/content/destinations'
import { Brand } from './Brand'
import { ContactLink } from './Tracked'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>
              Personal, carefully arranged journeys through Egypt, from the Pyramids of Giza to the temples and
              Nubian villages of Aswan.
            </p>
            <div>
              <Link href="/plan" className="btn btn--light">
                Start Planning <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <h2>Destinations</h2>
            <ul>
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/destinations">All destinations</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Experiences</h2>
            <ul>
              <li>
                <Link href="/experiences/cairo-private-giza-memphis-saqqara">Giza &amp; Saqqara</Link>
              </li>
              <li>
                <Link href="/experiences/abu-simbel">Abu Simbel</Link>
              </li>
              <li>
                <Link href="/experiences/philae-temple">Philae Temple</Link>
              </li>
              <li>
                <Link href="/experiences/nubian-village">Nubian villages</Link>
              </li>
              <li>
                <Link href="/experiences">All experiences</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Stay</h2>
            <ul>
              <li>
                <Link href="/stay/anakob">Anakob</Link>
              </li>
              <li>
                <Link href="/stay/mango-guesthouse">Mango Guesthouse</Link>
              </li>
              <li>
                <Link href="/about">About Syaha</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h2>Contact</h2>
            <ul>
              <li>
                <ContactLink href={`mailto:${site.email}`} channel="email">
                  {site.email}
                </ContactLink>
              </li>
              <li>
                <ContactLink href={site.phoneHref} channel="phone">
                  {site.phone}
                </ContactLink>
              </li>
              <li>
                <ContactLink href={whatsappHref()} channel="whatsapp" target="_blank" rel="noopener noreferrer">
                  WhatsApp {site.whatsapp.display}
                </ContactLink>
              </li>
              <li>
                <Link href="/plan">Trip inquiry form</Link>
              </li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {site.legalName}
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/credits">Image credits</Link>
          </nav>
        </div>
        <p className="footer-word" aria-hidden="true">
          Syaha Tour
        </p>
      </div>
    </footer>
  )
}
