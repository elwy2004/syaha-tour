'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { nav, planCta, site } from '@/content/site'
import { Brand } from './Brand'
import { track } from '@/lib/analytics'

export function Header() {
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Transparent over the hero, solid once the visitor scrolls; tucks away on scroll down.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > 640 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 640) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll, close on Escape and keep focus inside the menu while it is open.
  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    document.body.style.overflow = 'hidden'
    menu?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && menu) {
        const items = [...menu.querySelectorAll<HTMLElement>('a, button')]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        className={`site-header${solid ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}
      >
        <div className="container header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href={planCta.href}
            className="btn header-cta"
            onClick={() => track('cta_click', { cta: 'header_plan' })}
          >
            {planCta.label}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu <span className="bars" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu on-dark${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu-top">
          <Brand onClick={() => setOpen(false)} />
          <button
            type="button"
            className="menu-toggle"
            style={{ display: 'inline-flex' }}
            onClick={() => {
              setOpen(false)
              toggleRef.current?.focus()
            }}
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/" onClick={() => setOpen(false)}>
            Home <span className="numeral">00</span>
          </Link>
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label} <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}
          <Link href={planCta.href} onClick={() => setOpen(false)}>
            {planCta.label} <span className="numeral">→</span>
          </Link>
        </nav>
        <div className="mobile-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>
    </>
  )
}
