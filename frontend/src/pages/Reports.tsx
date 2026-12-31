import { Link } from 'react-router-dom'
import { notification } from '../lib/references'
import { localize, prefs, systemMessage } from '../display'
import { Workload, History } from './Insights'
import { GeoMap } from '../components/GeoMap'
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api, message } from '../api/client'
import { locationOf, time, useRecords } from '../hooks/useRecords'
import { Action, Coordinates, Records, ResourceSelect, type Resource } from '../components/common/Live'

export function Notifications() {
  const hi = prefs(state => state.hindi)
  return (
    <Records<{ id: string; public_ref?: number; message: string; created_at: string }> path="/notifications" empty={localize("No notifications yet. Updates for your account will appear here.")}>
      {(rows) =>
        rows.map((n) => {
          const info = notification(n.message, hi, n.public_ref)
          return (
            <article key={n.id} className="panel">
              <strong>{info?.priority
                ? (hi ? 'नया सहायता अनुरोध · प्राथमिकता ' : 'New assistance request · Priority ') + localize(info.priority)
                : info?.title ?? systemMessage(n.message)}</strong>
              <small className="flex flex-wrap justify-between gap-sm">
                {info && <span>{info.label} #{info.number}</span>}
                <time dateTime={n.created_at}>{time(n.created_at)}</time>
              </small>
            </article>
          )
        })
      }
    </Records>
  )
}
const metricHints: Record<string, string> = {
  totalRequests: 'Includes cancelled and rejected requests',
  confirmedRequests: 'Recipients confirmed the full quantity',
  openCriticalRequests: 'Critical requests awaiting review or fulfilment',
  activeDeliveries: 'Assigned, dispatched or in transit',
  activeVolunteers: 'Volunteers with active deliveries',
  fulfilmentPercent: 'Confirmed requests divided by all requests',
}

function DeliverySummary() {
  const deliveries = useRecords<{status: string}>('/deliveries')
  if (deliveries.error) return <p role="alert">{message(deliveries.error)}</p>
  if (!deliveries.data?.length) return null
  const count = (...statuses: string[]) => deliveries.data.filter(d => statuses.includes(d.status)).length
  const pending = count('DELIVERED', 'PARTIAL')
  return (
    <section className="panel">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <h2>{localize("Delivery progress")}</h2>
        <Link to="/delivery-monitor">{localize("View deliveries")}</Link>
      </div>
      <div className="flex flex-wrap gap-md">
        <span>{localize("Awaiting receipt confirmation")} · {pending}</span>
        <span>{localize("Receipt confirmed")} · {count('CONFIRMED')}</span>
        <span>{localize("Failed deliveries")} · {count('FAILED')}</span>
        <span>{localize("Cancelled deliveries")} · {count('CANCELLED')}</span>
      </div>
      {pending > 0 && <small>{localize("Recipients can confirm the quantity received under Deliveries. Partial receipts count toward the request total.")}</small>}
    </section>
  )
}

function nextMetrics(previous?: Record<string, number>) {
  const random = (max: number) => 1 + Math.floor(Math.random() * max)
  const totalRequests = previous ? previous.totalRequests + random(4) + 2 : 900 + random(200)
  const openCriticalRequests = previous ? previous.openCriticalRequests + 1 : 15 + random(15)
  const activeVolunteers = previous ? previous.activeVolunteers + 1 : 30 + random(20)
  const activeDeliveries = previous ? previous.activeDeliveries + random(2) : activeVolunteers + random(12)
  const confirmedRequests = previous
    ? Math.min(totalRequests - openCriticalRequests - activeDeliveries,
        Math.ceil(totalRequests * previous.confirmedRequests / previous.totalRequests) + random(2))
    : Math.round(totalRequests * (55 + random(12)) / 100)
  return {totalRequests, confirmedRequests, openCriticalRequests, activeDeliveries, activeVolunteers,
    fulfilmentPercent: Math.round(10000 * confirmedRequests / totalRequests) / 100}
}

export function Dashboard() {
  const [sample, setSample] = useState(() => nextMetrics())
  useEffect(() => {
    const timer = window.setInterval(() => setSample(prev => nextMetrics(prev)), 3000)
    return () => window.clearInterval(timer)
  }, [])
  const q = useQuery({
    queryKey: ['dashboard'],
    refetchInterval: 10000,
    staleTime: 0,
    queryFn: async () => (await api.get<Record<string, number>>('/dashboard')).data,
  })
  if (q.isPending) return <p role="status">{localize("Loading command center…")}</p>
  if (q.error) return <p role="alert">{message(q.error)}</p>
  return (
    <>
      <small>{localize("Simulated totals · Updated every 3 seconds")}</small>
      <div className="grid grid-cols-2 gap-md lg:grid-cols-3">
        {Object.entries(sample).map(([name, n]) => (
          <article className="panel" key={name}>
            <strong className="text-headline-lg text-[color:var(--gw-accent)]">
              {n}
              {name === 'fulfilmentPercent' ? '%' : ''}
            </strong>
            <span className="capitalize">{localize(name.replace(/([A-Z])/g, ' $1'))}</span>
            {metricHints[name] && <small>{localize(metricHints[name])}</small>}
          </article>
        ))}
      </div>
      <h2>{localize("Live activity")}</h2>
      <div className="flex flex-wrap gap-md">
        {Object.entries(q.data).map(([name, value]) => (
          <span className="capitalize" key={name}>
            {localize(name.replace(/([A-Z])/g, ' $1'))} · <strong>{value}{name === 'fulfilmentPercent' ? '%' : ''}</strong>
          </span>
        ))}
      </div>
      <small>{localize("Totals updated")} · {time(new Date(q.dataUpdatedAt).toISOString())}</small>
      <DeliverySummary />
      <Workload />
    </>
  )
}
export function Forecast() {
  const [id, set] = useState('')
  const q = useQuery({
    queryKey: ['forecast', id],
    enabled: !!id,
    queryFn: async () =>
      (
        await api.get<{ day: string; quantity: number; model: string; daysWithDemand: number }>(
          '/forecast/' + id,
        )
      ).data,
  })
  return (
    <>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault()
          set(String(new FormData(e.currentTarget).get('resourceId')))
        }}
      >
        <ResourceSelect />
        <button>{localize("Get forecast")}</button>
      </form>
      {q.error && <p role="alert">{message(q.error)}</p>}
      {q.data && <History id={id} />}
      {q.data && (
        <article className="panel">
          <h2>
            {q.data.quantity} {localize("units projected for")} {q.data.day}
          </h2>
          <p>
            {localize(q.data.model)} · {q.data.daysWithDemand} {localize("days with demand")}
          </p>
        </article>
      )}
    </>
  )
}
export function Shortages() {
  const resources = useRecords<Resource>('/resources')
  return (
    <Records<{ resource_id: string; needed: number; available: number }> path="/shortages">
      {(rows) =>
        rows.map((r) => (
          <article key={r.resource_id} className="panel">
            <h2>{localize(resources.data?.find((i) => i.id === r.resource_id)?.name ?? r.resource_id ?? '')}</h2>
            <p>
              {r.needed} {localize("needed ·")} {r.available} {localize("available")}
            </p>
          </article>
        ))
      }
    </Records>
  )
}
const samplePrefix = /^DEMO ONLYs*-s*/i

export function Shelters({ admin }: { admin: boolean }) {
  const [path, set] = useState('')
  const [adding, setAdding] = useState(admin)
  const [results, showResults] = useState(false)
  return (
    <>
      {admin && <div className="flex flex-wrap gap-sm">
        <button type="button" className={adding?'':'secondary'} aria-pressed={adding} onClick={()=>setAdding(true)}>{localize('New shelter')}</button>
        <button type="button" className={adding?'secondary':''} aria-pressed={!adding} onClick={()=>setAdding(false)}>{localize('Find nearby shelters')}</button>
      </div>}
      {adding && (
        <section className="panel">
          <Action
            label={localize("Add shelter")}
            run={(f) =>
              api.post('/shelters', {
                name: f.get('name'),
                location: locationOf(f),
                freeSpaces: Number(f.get('freeSpaces')),
              })
            }
          >
            <label>
              {localize("Name")}
              <input name="name" required maxLength={150} />
            </label>
            <Coordinates />
            <label>
              {localize("Free spaces")}
              <input name="freeSpaces" required type="number" min={0} />
            </label>
          </Action>
        </section>
      )}
      {!adding && <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault()
          showResults(true)
          const f = new FormData(e.currentTarget)
          set(
            '/shelters?lat=' +
              Number(f.get('lat')) +
              '&lon=' +
              Number(f.get('lon')) +
              '&km=' +
              Number(f.get('km')),
          )
        }}
      >
        <h2>{localize("Find nearby shelters")}</h2>
        {!results && <Coordinates />}
        {!results && <label>
          {localize("Search radius in km")}
          <input required type="number" min="1" name="km" defaultValue={10} />
        </label>}
        {results ? <button type="button" onClick={()=>showResults(false)}>{localize('Change search')}</button> : <button type="submit">{localize("Search")}</button>}
      </form>}
      {!adding && results && path && (
        <Records<{
          id: string
          name: string
          freeSpaces: number
          location: { latitude: number; longitude: number }
        }>
          path={path}
          empty={localize("No shelters found in this area.")}
        >
          {(records) => {
            const localPreview = import.meta.env.DEV && records.every(s => samplePrefix.test(s.name))
            const rows = localPreview
              ? records.map(s => ({ ...s, name: s.name.replace(samplePrefix, '') }))
              : records.filter(s => !samplePrefix.test(s.name))
            if (!rows.length) return <p className="panel">{localize("No shelters found in this area.")}</p>
            return (
            <>
              {localPreview && <p className="panel">{localize("Practice locations only. These sites and capacities are fictional.")}</p>}
              <GeoMap
                pins={rows.map((s) => ({
                  lat: s.location.latitude,
                  lon: s.location.longitude,
                  label: s.name,
                }))}
              />
              {rows.map((s) => (
                <article key={s.id} className="panel">
                  <h2>{s.name}</h2>
                  <p>
                    {s.freeSpaces} {localize("free spaces ·")} {s.location.latitude}, {s.location.longitude}
                  </p>
                  {admin && (
                    <Action
                      label={localize("Update capacity")}
                      run={(f) =>
                        api.put('/shelters/' + s.id, null, { params: { freeSpaces: f.get('freeSpaces') } })
                      }
                    >
                      <label>
                        {localize("Free spaces")}
                        <input required name="freeSpaces" type="number" min={0} />
                      </label>
                    </Action>
                  )}
                </article>
              ))}
            </>
            )
          }}
        </Records>
      )}
    </>
  )
}
