'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import {
  budgetOptions,
  contactMethods,
  interestOptions,
  normalizeInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryInput,
} from '@/lib/inquiry'
import { site } from '@/content/site'
import { track } from '@/lib/analytics'
import { newInquiryId, whatsappInquiryText, type InquiryRecord, type VisitorLocation } from '@/lib/inquiry-format'
import { whatsappHref } from '@/lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'
import { MailIcon } from './MailIcon'

/** Which button the visitor pressed. */
type Channel = 'whatsapp' | 'email'

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting'; channel: Channel }
  | {
      kind: 'success'
      channel: Channel
      id: string
      firstName: string
      whatsappUrl: string
      whatsappOpened: boolean
      emailed: boolean
    }
  | { kind: 'error'; message: string; fallback?: boolean }

const fieldOrder: (keyof InquiryInput)[] = [
  'fullName',
  'email',
  'country',
  'travelers',
  'dateFrom',
  'dateTo',
  'contactMethod',
  'phone',
  'consent',
]

/**
 * Email copy of the inquiry, sent by the site's own API (Resend → info@).
 * `keepalive` lets the request finish even when opening WhatsApp backgrounds or
 * unloads the page, which is common on phones.
 */
async function emailInquiry(data: InquiryInput, id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, id }),
      keepalive: true,
    })
    const json = await res.json().catch(() => ({}))
    return res.ok && Boolean(json.ok)
  } catch {
    return false
  }
}

export function InquiryForm({ initialInterests = [] }: { initialInterests?: string[] }) {
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const location = useRef<VisitorLocation>({})
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [contactMethod, setContactMethod] = useState('email')
  const [flexible, setFlexible] = useState(false)
  const [touched, setTouched] = useState(false)

  const read = (): InquiryInput => {
    const fd = new FormData(formRef.current!)
    return normalizeInquiry({
      ...Object.fromEntries(fd.entries()),
      interests: fd.getAll('interests'),
      flexibleDates: fd.get('flexibleDates') === 'on',
      consent: fd.get('consent') === 'on',
    })
  }

  const onFirstInput = () => {
    if (started.current) return
    started.current = true
    track('inquiry_start')
    // Look up the visitor's country now, so it is ready (without delaying WhatsApp) on submit.
    fetch('/api/geo')
      .then((r) => (r.ok ? r.json() : {}))
      .then((l: VisitorLocation) => {
        location.current = l
      })
      .catch(() => {})
  }

  const revalidate = () => {
    if (touched) setErrors(validateInquiry(read()))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status.kind === 'submitting') return
    setTouched(true)
    const data = read()
    const errs = validateInquiry(data)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = fieldOrder.find((k) => errs[k])
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      track('inquiry_error', { reason: 'validation' })
      return
    }

    const submitter = (e.nativeEvent as SubmitEvent).submitter
    const channel: Channel = submitter?.getAttribute('value') === 'email' ? 'email' : 'whatsapp'
    const { company, consent: _consent, ...fields } = data
    void _consent
    const id = newInquiryId()
    const firstName = data.fullName.split(' ')[0]
    const record: InquiryRecord = { ...fields, id, receivedAt: new Date().toISOString(), location: location.current }
    const whatsappUrl = whatsappHref(whatsappInquiryText(record))

    // Bots fill the hidden field: show success without opening or sending anything.
    if (company) {
      setStatus({ kind: 'success', channel, id, firstName, whatsappUrl, whatsappOpened: false, emailed: false })
      return
    }

    if (channel === 'email') {
      setStatus({ kind: 'submitting', channel })
      track('inquiry_submit', { interests: data.interests.length, travelers: Number(data.travelers), channel })
      const emailed = await emailInquiry(data, id)
      if (emailed) {
        track('inquiry_success', { channel })
        setStatus({ kind: 'success', channel, id, firstName, whatsappUrl, whatsappOpened: false, emailed })
      } else {
        track('inquiry_error', { reason: 'email', channel })
        setStatus({
          kind: 'error',
          message: 'We could not send your inquiry by email just now. Please try again, or use WhatsApp instead.',
          fallback: true,
        })
      }
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    // Start the email first so it is already on its way before WhatsApp takes over the screen.
    const emailing = emailInquiry(data, id)
    // Must open synchronously inside the click, or browsers treat it as a pop-up.
    const whatsappOpened = window.open(whatsappUrl, '_blank') !== null
    setStatus({ kind: 'submitting', channel })
    track('inquiry_submit', { interests: data.interests.length, travelers: Number(data.travelers), channel, whatsappOpened })

    const emailed = await emailing
    track(emailed ? 'inquiry_success' : 'inquiry_error', emailed ? {} : { reason: 'email' })
    setStatus({ kind: 'success', channel, id, firstName, whatsappUrl, whatsappOpened, emailed })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status.kind === 'success') {
    const byEmail = status.channel === 'email'
    return (
      <div className="form-success on-dark" ref={statusRef} tabIndex={-1} role="status">
        <p className="eyebrow">{byEmail ? 'Inquiry sent' : 'Almost there'}</p>
        <h2 className="h-2">Thank you, {status.firstName}.</h2>
        {byEmail ? (
          <p>
            Your inquiry has been emailed to our team at {site.email}. We will reply using your preferred contact
            method to talk through ideas, dates and possibilities.
          </p>
        ) : (
          <>
            <p>
              {status.whatsappOpened
                ? 'WhatsApp has opened with your inquiry already written. Just tap Send to deliver it to our team.'
                : 'One last step: tap the button below to send your inquiry to our team on WhatsApp. Your details are already written in.'}
            </p>
            {status.emailed && <p>A copy of your inquiry has also reached our team by email.</p>}
          </>
        )}
        <p className="caption" style={{ color: 'rgba(247,242,232,.6)' }}>
          Reference {status.id}
        </p>
        <div className="btn-row">
          <a
            href={status.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={byEmail ? 'btn btn--ghost-light' : 'btn btn--whatsapp'}
            onClick={() => track('contact_click', { channel: 'whatsapp', placement: 'inquiry_success' })}
          >
            <WhatsAppIcon />{' '}
            {byEmail ? 'Also message us on WhatsApp' : status.whatsappOpened ? 'Open WhatsApp again' : 'Send on WhatsApp'}
          </a>
          <Link href="/experiences" className="btn btn--ghost-light">
            Keep exploring <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    )
  }

  const err = (k: keyof InquiryInput) =>
    errors[k] ? (
      <p className="field-error" id={`${k}-error`}>
        {errors[k]}
      </p>
    ) : null
  const a11y = (k: keyof InquiryInput) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
  })
  const today = new Date().toISOString().slice(0, 10)
  const errorCount = Object.keys(errors).length

  return (
    <form
      ref={formRef}
      className="form"
      noValidate
      onSubmit={onSubmit}
      onInput={onFirstInput}
      onChange={revalidate}
      aria-describedby="form-intro"
    >
      <p id="form-intro" className="field-hint">
        Fields marked <span className="optional">optional</span> can be left blank. Everything else helps us
        reply with useful ideas.
      </p>

      {touched && errorCount > 0 && (
        <div className="form-status form-status--error" role="alert">
          <p>
            Please check {errorCount === 1 ? 'one field' : `${errorCount} fields`} below before sending.
          </p>
        </div>
      )}

      <div className="form-row">
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" name="fullName" className="input" autoComplete="name" required {...a11y('fullName')} />
          {err('fullName')}
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
            inputMode="email"
            required
            {...a11y('email')}
          />
          {err('email')}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="country">Country of residence</label>
          <input
            id="country"
            name="country"
            className="input"
            autoComplete="country-name"
            required
            {...a11y('country')}
          />
          {err('country')}
        </div>
        <div className="field">
          <label htmlFor="travelers">Number of travellers</label>
          <input
            id="travelers"
            name="travelers"
            type="number"
            min={1}
            max={99}
            defaultValue={2}
            className="input"
            inputMode="numeric"
            required
            {...a11y('travelers')}
          />
          {err('travelers')}
        </div>
      </div>

      <fieldset className="field">
        <legend>Preferred travel dates</legend>
        <div className="form-row">
          <div className="field">
            <label htmlFor="dateFrom" className="caption" style={{ letterSpacing: '.14em' }}>
              From
            </label>
            <input
              id="dateFrom"
              name="dateFrom"
              type="date"
              min={today}
              className="input"
              required={!flexible}
              {...a11y('dateFrom')}
            />
            {err('dateFrom')}
          </div>
          <div className="field">
            <label htmlFor="dateTo" className="caption" style={{ letterSpacing: '.14em' }}>
              Until <span className="optional">optional</span>
            </label>
            <input id="dateTo" name="dateTo" type="date" min={today} className="input" {...a11y('dateTo')} />
            {err('dateTo')}
          </div>
        </div>
        <label className="check" style={{ marginTop: 16 }}>
          <input
            type="checkbox"
            name="flexibleDates"
            checked={flexible}
            onChange={(e) => setFlexible(e.target.checked)}
          />
          My dates are flexible
        </label>
      </fieldset>

      <fieldset className="field">
        <legend>
          Destinations &amp; experiences of interest <span className="optional">optional</span>
        </legend>
        <div className="choice-grid">
          {interestOptions.map((o) => (
            <label key={o.value} className="choice">
              <input
                type="checkbox"
                name="interests"
                value={o.value}
                defaultChecked={initialInterests.includes(o.value)}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="budget">
          Estimated budget <span className="optional">optional</span>
        </label>
        <select id="budget" name="budget" className="select" defaultValue="">
          {budgetOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <p className="field-hint">Excluding international flights. This simply helps us suggest the right options.</p>
      </div>

      <div className="field">
        <label htmlFor="message">
          Preferences or questions <span className="optional">optional</span>
        </label>
        <textarea
          id="message"
          name="message"
          className="textarea"
          maxLength={3000}
          placeholder="Travelling with children? Celebrating something? Interested in a particular temple or a slower pace? Tell us."
        />
      </div>

      <fieldset className="field">
        <legend>Preferred contact method</legend>
        <div className="choice-grid" role="radiogroup" {...a11y('contactMethod')}>
          {contactMethods.map((o) => (
            <label key={o.value} className="choice">
              <input
                type="radio"
                name="contactMethod"
                value={o.value}
                checked={contactMethod === o.value}
                onChange={() => setContactMethod(o.value)}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        {err('contactMethod')}
      </fieldset>

      {contactMethod !== 'email' && (
        <div className="field">
          <label htmlFor="phone">Phone number, with country code</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="input"
            autoComplete="tel"
            placeholder="+45 …"
            required
            {...a11y('phone')}
          />
          {err('phone')}
        </div>
      )}

      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="consent" required {...a11y('consent')} />
          <span>
            I agree that Syaha Tour may use these details to respond to my inquiry, as described in the{' '}
            <Link href="/privacy">privacy notice</Link>.
          </span>
        </label>
        {err('consent')}
      </div>

      {status.kind === 'error' && (
        <div className="form-status form-status--error" role="alert" ref={statusRef} tabIndex={-1}>
          <p>
            <strong>Your inquiry was not sent.</strong> {status.message}
          </p>
          {status.fallback && (
            <p>
              You can reach us directly at <a href={`mailto:${site.email}`}>{site.email}</a>, on{' '}
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                WhatsApp ({site.whatsapp.display})
              </a>{' '}
              or by phone at <a href={site.phoneHref}>{site.phone}</a>.
            </p>
          )}
        </div>
      )}

      <div className="btn-row">
        <button
          type="submit"
          name="channel"
          value="whatsapp"
          className="btn btn--whatsapp"
          disabled={status.kind === 'submitting'}
        >
          {status.kind === 'submitting' && status.channel === 'whatsapp' ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <WhatsAppIcon /> Send on WhatsApp
            </>
          )}
        </button>
        <button
          type="submit"
          name="channel"
          value="email"
          className="btn btn--ghost"
          disabled={status.kind === 'submitting'}
        >
          {status.kind === 'submitting' && status.channel === 'email' ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <MailIcon /> Send by email
            </>
          )}
        </button>
        <span className="sr-only" aria-live="polite">
          {status.kind === 'submitting' ? 'Sending your inquiry' : ''}
        </span>
      </div>
      <p className="field-hint">
        <strong>WhatsApp</strong> opens with your details filled in, ready to send to {site.whatsapp.display}, and a
        copy goes to our team by email. Prefer email only? Choose <strong>Send by email</strong> and it goes straight to{' '}
        {site.email}.
      </p>
    </form>
  )
}
