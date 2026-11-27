'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Photo } from './Photo'
import type { PhotoKey } from '@/content/photos'

export type StoryItem = { title: string; text: string; photo: PhotoKey; href: string; label: string }

/** A horizontal, scroll-snapped storytelling strip with keyboard-accessible controls. */
export function AswanStory({ items }: { items: StoryItem[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const p = max > 0 ? el.scrollLeft / max : 1
    setProgress(p)
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft > max - 8)
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    el?.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el?.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.story-card')
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <ul className="story-track" ref={track} aria-label="Aswan experiences">
        {items.map((it, i) => (
          <li key={it.title} className="story-card">
            <Link href={it.href} className="story-link">
              <Photo name={it.photo} frame="media--hover" sizes="(max-width: 900px) 80vw, 30vw" />
              <div className="story-body">
                <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h-4">{it.title}</h3>
                <p>{it.text}</p>
                <span className="link-line" style={{ justifySelf: 'start', marginTop: 6 }}>
                  {it.label} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="container story-controls">
        <div className="story-progress" aria-hidden="true">
          <span style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <div className="story-buttons">
          <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={atStart} aria-label="Previous">
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
              <path d="M17 6H1m5-5L1 6l5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} disabled={atEnd} aria-label="Next">
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
              <path d="M1 6h16m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
