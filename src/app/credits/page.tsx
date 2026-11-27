import type { Metadata } from 'next'
import { photos } from '@/content/photos'

export const metadata: Metadata = {
  title: 'Image Credits',
  description: 'Photography credits for the Syaha Tour website.',
  alternates: { canonical: '/credits' },
  robots: { index: false },
}

export default function CreditsPage() {
  const rows = Object.entries(photos)
  return (
    <section className="section bg-paper" style={{ paddingTop: 'calc(var(--header-h) + 80px)' }}>
      <div className="container container--narrow">
        <div className="prose">
          <p className="eyebrow">Credits</p>
          <h1 className="h-1" style={{ marginTop: 20 }}>
            Image credits
          </h1>
          <p className="lede" style={{ marginTop: 28 }}>
            Photography of Anakob and Mango Guesthouse is their own. Destination photography is by the photographers
            below, published on Unsplash under the Unsplash License or on Wikimedia Commons under the Creative Commons
            licence shown.
          </p>
        </div>
        <table className="credits-table" style={{ marginTop: 48 }}>
          <thead>
            <tr>
              <th scope="col">Image</th>
              <th scope="col">Photographer / source</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, p]) => (
              <tr key={key}>
                <td>{p.alt}</td>
                <td>
                  {'href' in p && p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="link-line">
                      {p.credit}
                    </a>
                  ) : (
                    p.credit
                  )}
                  {'source' in p && p.source ? `, ${p.source}` : ''}
                  {'license' in p && p.license ? ` (${p.license})` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
