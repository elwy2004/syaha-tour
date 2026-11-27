import { Photo } from './Photo'
import type { Guide } from '@/content/guides'

/** Sites grouped by area, from Syaha's planning guides. */
export function FieldGuide({ guide, name }: { guide: Guide; name: string }) {
  return (
    <section className="section bg-ivory" aria-labelledby="guide-title">
      <div className="container">
        <div className="section-head">
          <div className="stack-sm">
            <p className="eyebrow reveal">The {name} guide</p>
            <h2 id="guide-title" className="h-2 reveal">
              {guide.title.split(',')[0]},<em>{guide.title.split(',').slice(1).join(',')}</em>
            </h2>
          </div>
          <p className="lede reveal">{guide.lede}</p>
        </div>

        <div className="guide-areas">
          {guide.areas.map((area, i) => (
            <article key={area.name} className="guide-area" aria-labelledby={`area-${i}`}>
              <header className="guide-area-head">
                <div className="guide-area-sticky stack-sm">
                  <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
                  <p className="caption">{area.kicker}</p>
                  <h3 id={`area-${i}`} className="h-3">
                    {area.name}
                  </h3>
                  <Photo
                    name={area.photo}
                    frame="ratio-landscape reveal-media guide-area-photo"
                    sizes="(max-width: 900px) 100vw, 34vw"
                  />
                </div>
              </header>
              <ul className="guide-sites">
                {area.sites.map((s) => (
                  <li key={s.name} className="guide-site reveal">
                    <div className="guide-site-top">
                      <h4 className="h-4">{s.name}</h4>
                      {s.time && <span className="guide-time">{s.time}</span>}
                    </div>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="note guide-foot">
          Suggested visit times are estimates. Opening hours, tickets and access change, so every visit is confirmed
          before it is booked.
        </p>
      </div>
    </section>
  )
}

export function PlanningNotes({ guide, name }: { guide: Guide; name: string }) {
  return (
    <section className="section section--tight bg-nile on-dark" aria-labelledby="notes-title">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 48 }}>
          <div className="stack-sm">
            <p className="eyebrow">Planning {name}</p>
            <h2 id="notes-title" className="h-2">
              Good to <em>know</em>
            </h2>
          </div>
        </div>
        <div className="principles">
          {guide.practical.map((p, i) => (
            <div key={p.title} className="principle">
              <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h-4">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ByTraveller({ items, name }: { items: NonNullable<Guide['byTraveller']>; name: string }) {
  return (
    <section className="section section--tight bg-sand" aria-labelledby="traveller-title">
      <div className="container split">
        <div className="split-a stack-sm">
          <p className="eyebrow reveal">Your way</p>
          <h2 id="traveller-title" className="h-2 reveal">
            {name}, <em>shaped around you</em>
          </h2>
        </div>
        <dl className="traveller-list split-b">
          {items.map((t) => (
            <div key={t.who} className="reveal">
              <dt>{t.who}</dt>
              <dd>{t.plan}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
