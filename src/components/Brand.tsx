import Link from 'next/link'
import { site } from '@/content/site'

/**
 * Wordmark: the sail from the existing Seyaha Tours logo, set beside the
 * business name in the display serif.
 */
export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={onClick}>
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-word">
        <span className="brand-name">{site.name}</span>
        <span className="brand-sub">Trips in Egypt</span>
      </span>
    </Link>
  )
}
