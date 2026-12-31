import { estimate, forecastError, mean } from '../lib/forecast'
import { reference } from '../lib/references'
import { localize } from '../display'
import { Analytics } from './Analytics'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GeoMap } from '../components/GeoMap'
import { useRecords, time } from '../hooks/useRecords'
import { Records, type Resource, type Allocation } from '../components/common/Live'
import { message } from '../api/client'
type Need = {
  public_ref?: number
  id: string
  resource_id: string
  status: string
  quantity: number
  urgency: string
  created_at: string
  lat: number
  lon: number
  confirmed: number
}
type Site = { id: string; name: string; lat: number; lon: number }
type Stock = { resource_id: string; available: number }
export function OperationsMap() {
  const requests = useRecords<Need>('/requests')
  const sites = useRecords<Site>('/warehouses')
  const roads = useRecords<Site & { road: string }>('/closures')
  const [layer, show] = useState('All')
  const points = [
    ...(requests.data ?? [])
      .filter((r) => ['REQUESTED', 'VERIFIED'].includes(r.status))
      .map((r) => ({
        lat: r.lat,
        lon: r.lon,
        label: localize(r.urgency) + ' · ' + r.id,
        color: '#8e1214',
        kind: 'Requests',
      })),
    ...(sites.data ?? []).map((w) => ({
      lat: w.lat,
      lon: w.lon,
      label: w.name,
      color: '#006f66',
      kind: 'Warehouses',
    })),
    ...(roads.data ?? []).map((c) => ({
      lat: c.lat,
      lon: c.lon,
      label: c.road,
      color: '#683d00',
      kind: 'Closures',
    })),
  ].filter((p) => layer === 'All' || p.kind === layer)
  const error = requests.error || sites.error || roads.error
  return (
    <section className="panel">
      <label>
        {localize("Map layer")}
        <select value={layer} onChange={(e) => show(e.target.value)}>
          {['All', 'Requests', 'Warehouses', 'Closures'].map((x) => (
            <option key={x} value={x}>{localize(x)}</option>
          ))}
        </select>
      </label>
      {error && <p role="alert">{message(error)}</p>}
      <GeoMap pins={points} />
      <p>{points.length} {localize("locations · Select a marker for details.")}</p>
      {points.map((p, i) => (
        <p key={i}>
          <strong style={{ color: p.color }}>{localize(p.kind)}</strong> · {p.label} · {p.lat}, {p.lon}
        </p>
      ))}
    </section>
  )
}
export function Workload() {
  const q = useRecords<Need>('/requests')
  if (!q.data) return q.error ? <p role="alert">{message(q.error)}</p> : null
  return (
    <>
    <section className="panel">
      <h2>{localize("Request status")}</h2>
      {['REQUESTED', 'VERIFIED', 'CONFIRMED', 'CANCELLED', 'REJECTED'].map((status) => {
        const count = q.data.filter((r) => r.status === status).length
        const destination = status === 'REQUESTED' ? '/request-review'
          : status === 'VERIFIED' ? '/matching-workspace' : '/review-queue?status=' + status
        return (
          <Link key={status} to={destination}
            aria-label={localize(status) + ' (' + count + ') — ' + (status === 'REQUESTED' ? localize("open pending review") : localize("view requests"))}
            className="grid grid-cols-[110px_minmax(0,1fr)_40px] items-center gap-sm min-h-[44px] rounded-sm hover:bg-current/5">
            <span className="text-label-sm underline underline-offset-4">{localize(status)}</span>
            <progress className="min-w-0 w-full accent-light-primary" aria-label={localize(status)} value={count} max={q.data.length || 1} />
            <span>{count}</span>
          </Link>
        )
      })}
      <Link to="/operations-map">{localize("Open operations map")}</Link>
    </section>
    <Analytics rows={q.data} end={q.dataUpdatedAt} />
    </>
  )
}
function series(rows: Need[], id: string, windowSize = 84) {
  const today = Date.parse(new Date().toISOString().slice(0, 10))
  const days = Array<number>(windowSize).fill(0)
  for (const r of rows) {
    if (r.resource_id !== id || !['VERIFIED', 'CONFIRMED'].includes(r.status)) continue
    const index = windowSize + Math.floor((Date.parse(r.created_at) - today) / 86400000)
    if (index >= 0 && index < windowSize) days[index] += r.quantity
  }
  return days
}
export function History({ id }: { id: string }) {
  const requests = useRecords<Need>('/requests')
  if (!requests.data) return requests.error ? <p role="alert">{message(requests.error)}</p> : null
  const history = series(requests.data, id, 98)
  const days = history.slice(-84)
  const error = forecastError(history)
  const weeks = Array.from({ length: 12 }, (_, i) => days.slice(i * 7, i * 7 + 7).reduce((a, b) => a + b, 0))
  return (
    <section className="panel">
      <h2>{localize("Demand over 12 weeks")}</h2>
      <p>{localize("Verified and confirmed quantities by seven-day period, ending yesterday UTC.")}</p>
      <p>{error === null
        ? localize("Too little demand history to measure accuracy.")
        : <>{localize("Average daily forecast error over the last 14 days")} · {error} {localize("units")}</>}
      </p>
      <div className="flex h-40 gap-xs items-end">
        {weeks.map((n, i) => (
          <div className="min-w-0 flex-1 text-center" title={'Week ' + (i + 1) + ': ' + n} key={i}>
            <small>{n}</small>
            <div
              className="rounded-t-sm bg-light-primary"
              style={{ height: Math.max(2, (n * 105) / Math.max(1, ...weeks)) }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        <span>{localize("Oldest")}</span>
        <span>{localize("Latest")}</span>
      </div>
    </section>
  )
}
export function Study({ compare = false }: { compare?: boolean }) {
  const resources = useRecords<Resource>('/resources'),
    requests = useRecords<Need>('/requests'),
    stock = useRecords<Stock>('/stock', !compare)
  const [id, set] = useState(''),
    [factor, change] = useState(150)
  const item = resources.data?.find((r) => r.id === id)
  const days = series(requests.data ?? [], id)
  const needed =
    requests.data
      ?.filter((r) => r.resource_id === id && ['REQUESTED', 'VERIFIED'].includes(r.status))
      .reduce((sum, r) => sum + Math.max(0, r.quantity - r.confirmed), 0) ?? 0
  const supply = stock.data?.filter((s) => s.resource_id === id).reduce((sum, s) => sum + s.available, 0) ?? 0
  const projected = Math.ceil((needed * factor) / 100)
  const error = resources.error || requests.error || (!compare && stock.error)
  if (error) return <p role="alert">{message(error)}</p>
  return (
    <>
      <section className="panel">
        <label>
          {localize("Resource")}
          <select value={id} onChange={(e) => set(e.target.value)}>
            <option value="">{localize("Choose a resource")}</option>
            {resources.data?.map((r) => (
              <option key={r.id} value={r.id}>
                {localize(r.name)} ({localize(r.unit)})
              </option>
            ))}
          </select>
        </label>
        {item &&
          requests.data &&
          (compare ? (
            <>
              <p>
                {localize("Rolling forecasts for the last 14 complete UTC days using only earlier days in the 84-day window. Current request statuses are used retrospectively.")}
              </p>
              {days.slice(0, 70).filter(Boolean).length < 14 || !days.slice(-14).some(Boolean) ? (
                <p>{localize("Insufficient demand history for a meaningful comparison.")}</p>
              ) : (
                [false, true].map((weekly) => {
                  const errors = days
                    .slice(-14)
                    .map((value, i) => estimate(days.slice(0, 70 + i), weekly) - value)
                  return (
                    <article key={String(weekly)}>
                      <h2>{weekly ? localize("Weekly ridge") : localize("Seven-day mean")}</h2>
                      <p>
                        {localize("Mean absolute error")} {mean(errors.map(Math.abs)).toFixed(2)} {localize(item.unit)} {localize("· Underestimated on")} {errors.filter((e) => e < 0).length} {localize("of 14 days")}
                      </p>
                    </article>
                  )
                })
              )}
            </>
          ) : (
            stock.data && (
              <>
                <label>
                  {localize("Demand scenario ·")} {factor}{localize("% of open quantity")}
                  <input
                    type="range"
                    min="50"
                    max="400"
                    step="10"
                    value={factor}
                    onChange={(e) => change(Number(e.target.value))}
                  />
                </label>
                <p>
                  {localize("Simulation only. No stock is reserved. Totals exclude confirmed quantities and do not account for transit or travel distance.")}
                </p>
                <h2>
                  {projected} {localize(item.unit)} {localize("projected")}
                </h2>
                <p>
                  {supply} {localize("available ·")} {Math.max(0, projected - supply)} {localize("short")}
                </p>
                <Link to="/algorithm-comparison">{localize("Compare forecast models")}</Link>
              </>
            )
          ))}
      </section>
      {id && <History id={id} />}
    </>
  )
}
export function Timeline() {
  const allocations = useRecords<Allocation>('/allocations')
  const resources = useRecords<Resource>('/resources')
  return (
    <Records<Need> path="/requests" empty={localize("Once you submit a request, its timeline will appear here.")}>
      {(rows) =>
        rows.map((r) => (
          <article className="panel" key={r.id}>
            <h2>
              {localize(resources.data?.find((x) => x.id === r.resource_id)?.name ?? '')} · {r.quantity}
            </h2>
            <small>{localize("Request")} #{reference(r.id, r.public_ref)}</small>
            <ol className="border-l-2 border-light-primary pl-md">
              <li>{localize("Submitted")} {time(r.created_at)}</li>
              <li>{localize("Request status ·")} {localize(r.status)}</li>
              {allocations.data
                ?.filter((a) => a.request_id === r.id)
                .map((a) => (
                  <li key={a.id}>
                    {a.quantity} {localize("units ·")} {localize(a.delivery_status ?? a.status)}
                  </li>
                ))}
            </ol>
            <p>{r.confirmed} {localize("confirmed")}</p>
            <Link to="/confirm-receipt">{localize("View deliveries")}</Link>
          </article>
        ))
      }
    </Records>
  )
}
