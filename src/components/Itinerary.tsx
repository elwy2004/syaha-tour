import type { ItineraryDay } from '@/content/experiences'

export function Itinerary({ days, notes }: { days: ItineraryDay[]; notes?: string[] }) {
  return (
    <div className="stack">
      <p className="eyebrow reveal">Suggested programme</p>
      <ol className="itinerary">
        {days.map((d) => (
          <li key={d.label} className="itinerary-day reveal">
            <span className="itinerary-label">{d.label}</span>
            <div className="stack-sm">
              <h3 className="h-4">{d.title}</h3>
              <ul className="itinerary-stops">
                {d.stops.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {notes && notes.length > 0 && (
        <ul className="note itinerary-notes">
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
