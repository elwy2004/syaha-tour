import Link from 'next/link'
import { Photo } from './Photo'
import type { Experience } from '@/content/experiences'
import { getDestination } from '@/content/destinations'

export function ExperienceCard({ e, sizes }: { e: Experience; sizes?: string }) {
  const dest = getDestination(e.destination)
  return (
    <article className="tour-card reveal">
      <Link href={`/experiences/${e.slug}`} aria-label={`${e.shortTitle}: view details`} tabIndex={-1}>
        <Photo
          name={e.photo}
          frame="media--hover"
          sizes={sizes ?? '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw'}
        />
      </Link>
      <div className="tour-info">
        <ul className="tour-meta">
          <li>{dest?.name}</li>
          <li>{e.category}</li>
        </ul>
        <h3 className="h-4">
          <Link href={`/experiences/${e.slug}`}>{e.shortTitle}</Link>
        </h3>
        <p>{e.summary}</p>
        <Link href={`/experiences/${e.slug}`} className="link-line">
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
