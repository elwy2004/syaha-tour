import Link from 'next/link'
import { Photo } from './Photo'
import type { PhotoKey } from '@/content/photos'

type Crumb = { label: string; href?: string }

export function PageHero({
  photo,
  eyebrow,
  title,
  lede,
  crumbs,
  short,
  children,
}: {
  photo: PhotoKey
  eyebrow: string
  title: React.ReactNode
  lede?: string
  crumbs?: Crumb[]
  short?: boolean
  children?: React.ReactNode
}) {
  return (
    <section className={`hero page-hero on-dark${short ? ' page-hero--short' : ''}`}>
      <Photo name={photo} sizes="100vw" frame="hero-media" preload />
      <div className="hero-content">
        <div className="container stack">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="breadcrumb hero-in">
              {crumbs.map((c, i) => (
                <span key={c.label} style={{ display: 'inline-flex', gap: 10 }}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </span>
              ))}
            </nav>
          )}
          <p className="eyebrow hero-in hero-in-1">{eyebrow}</p>
          <h1 className="h-hero hero-title hero-in hero-in-2">{title}</h1>
          {lede && <p className="lede hero-copy hero-in hero-in-3">{lede}</p>}
          {children && <div className="hero-in hero-in-4">{children}</div>}
        </div>
      </div>
    </section>
  )
}
