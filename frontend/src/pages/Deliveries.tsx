import { reference } from '../lib/references'
import { useState } from 'react'
import { Check, UserRoundCheck } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { localize } from '../display'
import { enqueue } from '../api/outbox'
import { TripMap, type Pin } from '../components/GeoMap'
import { useQuery } from '@tanstack/react-query'
import { time } from '../hooks/useRecords'
import { api, queries, type Role } from '../api/client'
import { useRecords } from '../hooks/useRecords'
import { Action, Records, type Resource, type Allocation } from '../components/common/Live'
import type { User, Vehicle } from './Inventory'

type Task = {
  public_ref?: number
  volunteer_id: string
  vehicle_id: string
  id: string
  status: string
  version: number
  quantity: number
  resource_id: string
  pickup_lat: number
  pickup_lon: number
  lat: number
  lon: number
  blocked: boolean
  delivered_quantity: number
  returned: boolean
}
function progress(deliveryId: string, expectedVersion: number, status: string, deliveredQuantity = 0) {
  const operationId = crypto.randomUUID()
  return enqueue(operationId, '/sync', {
    deliveryId,
    expectedVersion,
    status,
    deliveredQuantity,
    operationId,
    recordedAt: new Date().toISOString(),
  })
}
function Position({ id, googleUrl, pins = [], allowRoute = false, navigate = false }: { id: string; googleUrl?: string; pins?: Pin[]; allowRoute?: boolean; navigate?: boolean }) {
  const position = useQuery({
    queryKey: ['position', id],
    queryFn: async () =>
      (await api.get<{ lat: number; lon: number; recorded_at: string }>('/deliveries/' + id + '/position'))
        .data,
    refetchInterval: 30000,
  })
  const last = position.error ? undefined : position.data
  const markers = last ? [...pins, { ...last, label: localize('Last reported position'), color: '#a14200' }] : pins
  return (
    <>
      {markers.length > 0 && <TripMap key={String(allowRoute)} id={id} pins={markers} googleUrl={googleUrl} allowRoute={allowRoute} navigate={navigate} />}
      {last ? <p>{localize("Last position at")} {time(last.recorded_at)} - {last.lat}, {last.lon}</p>
        : <p>{localize("No recent position available.")}</p>}
    </>
  )
}
function Assign({ allocation }: { allocation: Allocation }) {
  const users = useRecords<User>('/users')
  const vehicles = useRecords<Vehicle>('/vehicles')
  const sites = useRecords<{id:string; organization_id:string}>('/warehouses')
  const deliveries = useRecords<Task>('/deliveries')
  const resources = useRecords<Resource & { grams: number }>('/resources')
  const [person, setPerson] = useState('')
  const [vehicle, setVehicle] = useState('')
  if (allocation.blocked) return <p role="alert">{localize("Blocked route")}</p>
  if ([users,vehicles,deliveries,resources,sites].some(q=>q.error))
    return <p role="alert">{localize("Refresh failed. Check your connection and try again.")}</p>
  if (!sites.data || !users.data || !vehicles.data || !deliveries.data || !resources.data)
    return <p role="status">{localize("Loading…")}</p>
  const active = deliveries.data.filter(t => ['ASSIGNED','DISPATCHED','IN_TRANSIT'].includes(t.status))
  const busyPeople = new Set(active.map(t => t.volunteer_id))
  const busyVehicles = new Set(active.map(t => t.vehicle_id))
  const people = users.data.filter(u => u.user_role === 'VOLUNTEER')
  const org = sites.data.find(s=>s.id === allocation.warehouse_id)?.organization_id
  const fleet = vehicles.data.filter(v => v.organization_id === org)
  const weight = (resources.data.find(r=>r.id===allocation.resource_id)?.grams ?? 0) * allocation.quantity / 1000
  const available = (v: Vehicle) => !busyVehicles.has(v.id) && v.capacity_kg >= weight
  const readyPerson = people.some(u => u.id === person && !busyPeople.has(u.id))
  const readyVehicle = fleet.some(v => v.id === vehicle && available(v))
  return (
    <Action
      label={localize("Assign delivery")}
      disabled={!readyPerson || !readyVehicle}
      run={async () => {
        try {
          await api.post('/deliveries', null, { params: { allocationId: allocation.id, volunteerId: person, vehicleId: vehicle } })
        } catch (error) {
          await Promise.all(['/allocations','/deliveries'].map(path=>queries.invalidateQueries({queryKey:[path]})))
          throw error
        }
      }}
    >
      <label>
        {localize("Volunteer")}
        <select name="volunteerId" required value={readyPerson ? person : ''} onChange={e=>setPerson(e.target.value)}>
          <option value="">{localize("Select volunteer")}</option>
          {people.map(u => (
            <option key={u.id} value={u.id} disabled={busyPeople.has(u.id)}>
              {u.email}{busyPeople.has(u.id) ? ' · ' + localize("Busy") : ''}
            </option>
          ))}
        </select>
      </label>
      {!people.some(u=>!busyPeople.has(u.id)) && <small>{localize("No volunteer available.")}</small>}
      <label>
        {localize("Vehicle")}
        <select name="vehicleId" required value={readyVehicle ? vehicle : ''} onChange={e=>setVehicle(e.target.value)}>
          <option value="">{localize("Select vehicle")}</option>
          {fleet.map(v => (
            <option key={v.id} value={v.id} disabled={!available(v)}>
              {v.registration} · {v.capacity_kg} {localize("kg")}
              {busyVehicles.has(v.id) ? ' · ' + localize("Busy") : v.capacity_kg < weight ? ' · ' + localize("Too small") : ''}
            </option>
          ))}
        </select>
      </label>
      {!fleet.some(available) && <small>{localize("No available vehicle in this organization can carry this load.")} ({weight} {localize("kg")})</small>}
      {(people.some(u=>busyPeople.has(u.id)) || fleet.some(v=>busyVehicles.has(v.id))) &&
        <small>{localize("Busy volunteers and vehicles are already assigned.")} <Link to="/delivery-monitor">{localize("View deliveries")}</Link></small>}
    </Action>
  )
}
export function AssignTasksLink() {
  const allocations = useRecords<Allocation>('/allocations')
  const count = allocations.data?.filter(needsAssignment).length
  return (
    <Link className="primary secondary" to="/assign-delivery" aria-label={localize("Assign Tasks")}
      aria-description={count ? count + ' ' + localize("awaiting assignment") : undefined}>
      <UserRoundCheck size={17} aria-hidden="true" />
      {localize("Assign Tasks")}
      {!!count && <span className="admin-count" aria-hidden="true">{count}</span>}
    </Link>
  )
}

function needsAssignment(a: Allocation) {
  return a.status === 'ACCEPTED' && !a.delivery_id
}

export function Allocations({ role, view }: { role: Role; view?: 'assign' | 'outgoing' }) {
  const resources = useRecords<Resource>('/resources')
  const [params] = useSearchParams()
  const request = role === 'ADMIN' && !view ? params.get('request') : null
  const emptyQueue = localize("No deliveries are waiting for assignment. Accepted allocations will appear here.")
  return (
    <Records<Allocation> path="/allocations" empty={view === 'assign' ? emptyQueue : role === 'CITIZEN' ? localize("No deliveries yet. When supplies are allocated to your request, you can track them here.") : undefined}>
      {(rows) => {
        const shown = rows.filter(a => !request || a.request_id === request).filter(
          (a) => !view || (view === 'assign' ? needsAssignment(a) : !!a.delivery_id),
        )
        if (role === 'PROVIDER' && !view) {
          shown.sort((a, b) =>
            (b.request_ref ?? 0) - (a.request_ref ?? 0) ||
            (b.public_ref ?? 0) - (a.public_ref ?? 0),
          )
        }
        return !shown.length ? (
          <p className="panel">{view === 'assign' ? emptyQueue : localize("No matching allocations.")}</p>
        ) : (
          <>
          {request && <Link to="/allocation-decisions">{localize("Show all allocations")}</Link>}
          {shown.map((a) => {
            const admin = role === 'ADMIN',
              provider = role === 'PROVIDER'
            const decision =
              admin && a.status === 'RESERVED'
                ? 'APPROVE'
                : provider && a.status === 'APPROVED'
                  ? 'ACCEPT'
                  : null
            const decide = (d: string) => api.post('/allocations/' + a.id, null, { params: { decision: d } })
            return (
              <article key={a.id} className="panel">
                <h2>
                  {localize(resources.data?.find((r) => r.id === a.resource_id)?.name ?? a.resource_id ?? '')} · {a.quantity}
                </h2>
                {a.status === 'RELEASED' ? (
                  <p>{localize("Reservation ended · No stock dispatched")}</p>
                ) : (
                  <p>{localize(a.delivery_status || a.status)}</p>
                )}
                {(admin || provider) && ['RESERVED', 'APPROVED', 'ACCEPTED'].includes(a.status) && (
                  <small>{localize("These units are reserved and will leave inventory at dispatch.")}</small>
                )}
                <small>{localize("Request")} #{reference(a.request_id, a.request_ref)} · {localize("Allocation")} #{reference(a.id, a.public_ref)}</small>
                {a.delivery_id && a.delivery_status === 'IN_TRANSIT' && <Position id={a.delivery_id} />}
                {decision && (
                  <Action
                    label={admin ? localize("Approve allocation") : localize("Accept allocation")}
                    run={() => decide(decision)}
                  />
                )}
                {admin && needsAssignment(a) && <Assign allocation={a} />}
                {(admin || provider) &&
                  !a.delivery_id &&
                  ['RESERVED', 'APPROVED', 'ACCEPTED'].includes(a.status) && (
                    <Action
                      label={localize("Cancel reservation")}
                      confirm={localize("Cancel this reservation? These units will be available for other requests. Nothing will be dispatched.")}
                      run={() => decide('RELEASE')}
                    />
                  )}
                {role === 'CITIZEN' &&
                  a.delivery_id &&
                  ['DELIVERED', 'PARTIAL'].includes(a.delivery_status ?? '') && (
                    <Action
                      label={localize("Confirm receipt of ") + a.delivered_quantity}
                      confirm={localize("Confirm you received this quantity?")}
                      run={() =>
                        progress(a.delivery_id!, a.delivery_version, 'CONFIRMED', a.delivered_quantity)
                      }
                    />
                  )}
              </article>
            )
          })}
          </>
        )
      }}
    </Records>
  )
}
function googleDirections(task: Task) {
  const url = new URL('https://www.google.com/maps/dir/')
  url.search = new URLSearchParams({
    api: '1', travelmode: 'driving', dir_action: 'navigate',
    destination: [task.lat, task.lon].join(','),
  }).toString()
  return url.href
}

function StartTrip({ task }: { task: Task }) {
  const [google, setGoogle] = useState(true)
  return (
    <div className="grid gap-sm">
      <label className="request-filter">
        {localize("Navigation app")}
        <select value={google ? 'google' : 'local'} onChange={e => setGoogle(e.target.value === 'google')}>
          <option value="google">Google Maps</option>
          <option value="local">AidNexus</option>
        </select>
      </label>
      {google && <small>{localize("Google Maps will open after you start the trip.")}</small>}
      <Action label={localize("Start trip")} run={async () => {
        const result = await progress(task.id, task.version, 'IN_TRANSIT')
        if (google && result === 'synced') window.location.assign(googleDirections(task))
        return result
      }} />
    </div>
  )
}

export function Deliveries({ admin, view }: { admin: boolean; view?: 'pickup' | 'active' | 'record' }) {
  const resources = useRecords<Resource>('/resources')
  return (
    <Records<Task> path="/deliveries">
      {(rows) => {
        const shown = rows.filter(
          (t) =>
            !view ||
            (view === 'pickup'
              ? t.status === 'ASSIGNED'
              : view === 'active'
                ? ['DISPATCHED', 'IN_TRANSIT'].includes(t.status)
                : t.status === 'IN_TRANSIT'),
        )
        return !shown.length ? (
          <p className="panel">{localize("No matching deliveries.")}</p>
        ) : (
          shown.map((t) => {
            const pins = [
              { lat: t.pickup_lat, lon: t.pickup_lon, label: localize('Pickup') },
              { lat: t.lat, lon: t.lon, label: localize('Destination'), color: '#102d40' },
            ]
            const advance = (status: string, qty = 0) => progress(t.id, t.version, status, qty)
            return (
              <article className="panel" key={t.id}>
                <h2>
                  {localize(resources.data?.find((r) => r.id === t.resource_id)?.name ?? t.resource_id ?? '')} · {t.quantity}
                </h2>
                <p>
                  {localize("Delivery")} #{reference(t.id, t.public_ref)} · {localize(t.status)} · {t.delivered_quantity} {localize("delivered")}
                </p>
                <p>
                  {localize("Pickup at")} {t.pickup_lat}, {t.pickup_lon}
                </p>
                <p>
                  {localize("Destination at")} {t.lat}, {t.lon}
                </p>
                {t.status === 'IN_TRANSIT' ? (
                  <Position navigate={!admin} googleUrl={!admin && !t.blocked ? googleDirections(t) : undefined} id={t.id} pins={pins} allowRoute={!t.blocked} />
                ) : (
                  ['ASSIGNED', 'DISPATCHED'].includes(t.status) && (
                    <TripMap id={t.id} googleUrl={!admin && !t.blocked ? googleDirections(t) : undefined} pins={pins} allowRoute={!t.blocked} />
                  )
                )}
                {t.blocked && <p role="alert">{localize("Route blocked. Contact your coordinator.")}</p>}
                {!admin && t.status === 'ASSIGNED' && (
                  <fieldset className="pickup-checks">
                    <legend>{localize("Pickup checks")}</legend>
                    {[
                      'Check vehicle and assignment',
                      'Verify resource and quantity',
                      'Confirm destination and route',
                    ].map((v) => (
                      <label key={v}>
                        <input type="checkbox" /><Check size={15} strokeWidth={3} aria-hidden="true" /><span>{localize(v)}</span>
                      </label>
                    ))}
                  </fieldset>
                )}
                {!admin && !t.blocked && t.status === 'ASSIGNED' && (
                  <Action label={localize("Dispatch")} run={() => advance('DISPATCHED')} />
                )}
                {!admin && !t.blocked && t.status === 'DISPATCHED' && (
                  <StartTrip task={t} />
                )}
                {!admin && t.status === 'IN_TRANSIT' && (
                  <>
                    <Action
                      label={localize("Share current position once")}
                      run={async () => {
                        const p = await new Promise<GeolocationPosition>((ok, fail) =>
                          navigator.geolocation.getCurrentPosition(ok, fail, { timeout: 10000 }),
                        )
                        return api.put('/deliveries/' + t.id + '/position', {
                          location: { latitude: p.coords.latitude, longitude: p.coords.longitude },
                          recordedAt: new Date(p.timestamp).toISOString(),
                        })
                      }}
                    />
                    <Action
                      label={localize("Record delivery")}
                      confirm={localize("Record the actual quantity delivered?")}
                      run={(f) => {
                        const n = Number(f.get('amount'))
                        return advance(n === t.quantity ? 'DELIVERED' : 'PARTIAL', n)
                      }}
                    >
                      <label>
                        {localize("Delivered quantity")}
                        <input name="amount" required type="number" min={1} max={t.quantity} />
                      </label>
                    </Action>
                  </>
                )}
                {!admin && ['IN_TRANSIT', 'DISPATCHED'].includes(t.status) && (
                  <Action
                    label={localize("Report failed delivery")}
                    confirm={localize("Mark this delivery as failed?")}
                    run={() => advance('FAILED')}
                  />
                )}
                {admin && !t.returned && (t.status === 'FAILED' || (t.status === 'CONFIRMED' && t.delivered_quantity < t.quantity)) && (
                  <Action
                    label={localize("Return stock") + " (" + (t.quantity - t.delivered_quantity) + ")"}
                    confirm={localize("Confirm stock was returned?") + " (" + (t.quantity - t.delivered_quantity) + ")"}
                    run={() => api.post('/deliveries/' + t.id + '/return')}
                  />
                )}
              </article>
            )
          })
        )
      }}
    </Records>
  )
}
