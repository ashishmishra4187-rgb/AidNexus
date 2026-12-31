import { instruction, type RoadRoute } from '../lib/navigation'
import { prefs } from '../display'
import './RouteDirections.css'

export function RouteDirections({ route, selected, select, live }: {
  live?: boolean
  route: RoadRoute
  selected: number | null
  select: (index: number | null) => void
}) {
  const hi = prefs(s => s.hindi)
  const steps = route.legs?.flatMap(leg => leg.steps ?? []) ?? []
  const distance = (m: number) => m >= 1000 ? (m / 1000).toFixed(1) + (hi ? ' किमी' : ' km')
    : Math.round(m) + (hi ? ' मीटर' : ' m')
  return (
    <section className="trip-directions">
      <div className="trip-summary">
        <h3>{live ? (hi ? 'जीपीएस मार्ग' : 'Route from GPS') : (hi ? 'पिकअप से गंतव्य तक' : 'Pickup to destination')}</h3>
        <strong>{Math.ceil(route.duration / 60)} {hi ? 'मिनट' : 'min'} · {distance(route.distance)}</strong>
      </div>
      {steps.length ? <>
        <div className="trip-summary">
          <small>{hi ? 'नक्शे पर देखने के लिए कोई चरण चुनें।' : 'Select a step to see it on the map.'}</small>
          <button type="button" className="secondary" onClick={() => select(null)}>{hi ? 'पूरा मार्ग' : 'Full route'}</button>
        </div>
        <ol>
          {steps.map((step, index) => {
            const [Icon, text] = instruction(step, hi)
            const road = step.name || step.ref
            return (
              <li key={index}>
                <button type="button" aria-pressed={index === selected} onClick={() => select(index)}>
                  <Icon size={19} aria-hidden="true" />
                  <span>{index + 1}. {text}
                    {road && <small>{road}</small>}
                    {step.destinations && <small>{hi ? 'की ओर · ' : 'Toward '}{step.destinations}</small>}
                  </span>
                  {step.distance > 0 && <span>{distance(step.distance)}</span>}
                </button>
              </li>
            )
          })}
        </ol>
      </> : <p>{hi ? 'चरणों की जानकारी उपलब्ध नहीं है।' : 'Turn-by-turn details are unavailable.'}</p>}
    </section>
  )
}
