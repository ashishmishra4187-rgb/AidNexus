import { reference } from '../lib/references'
import { urgencyLevels } from '../lib/urgency'
import { localize } from '../display'
import { PackageOpen, MapPinned } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { api, message, queries } from '../api/client'
import { time, useRecords } from '../hooks/useRecords'
import { Action, Records, type Allocation, type Resource } from '../components/common/Live'

type Need = {
  public_ref?: number
  id: string
  resource_id: string
  people: number
  description: string
  quantity: number
  urgency: string
  status: string
  confirmed: number
  lat: number
  lon: number
  created_at: string
}
function Match({ request, allocations }: { request: Need; allocations: Allocation[] }) {
  const active = allocations.filter(a => a.status !== 'RELEASED' && a.delivery_status !== 'FAILED')
  // Keep the outstanding quantity consistent with AllocationRepository.committed.
  const committed = active.reduce((sum, a) => sum + (a.delivery_status === 'CONFIRMED' ? a.delivered_quantity : a.quantity), 0)
  const remaining = Math.max(0, request.quantity - committed)
  const match = useMutation({
    mutationFn: async () => (await api.post<{ shortage: number }>('/requests/' + request.id + '/match?reserve=true')).data,
    onSettled: () => queries.invalidateQueries({queryKey:['/allocations']}),
  })
  return (
    <>
      {committed > 0 && (
        <div className="grid gap-sm">
          <strong>{localize("Allocated or confirmed")} · {committed} / {request.quantity}</strong>
          {active.some(a => a.status === 'RESERVED') && <p>{localize("Open allocations to approve the reserved stock.")}</p>}
          {active.some(a => a.status === 'APPROVED') && <p>{localize("Waiting for provider acceptance.")}</p>}
          {active.some(a => a.status === 'ACCEPTED' && !a.delivery_id) &&
            <Link to="/assign-delivery">{localize("Assign Tasks")}</Link>}
          <Link to={'/allocation-decisions?request=' + request.id}>{localize("View allocations")}</Link>
        </div>
      )}
      {remaining > 0 && <>
        {committed > 0 && <p>{localize("Still needed")} · {remaining}</p>}
        <button type="button" disabled={match.isPending} onClick={()=>{
          if (window.confirm(localize("Reserve available stock for this request?"))) match.mutate()
        }}>{localize(match.isPending ? "Saving…" : "Match and reserve stock")}</button>
        {match.error && <p role="alert">{message(match.error)}</p>}
        {match.isSuccess && match.data.shortage === remaining && <p role="status">{localize("No additional stock available.")}</p>}
      </>}
    </>
  )
}
export default function Requests({ admin, filter, home }: { admin: boolean; filter?: string; home?: boolean }) {
  const [order, setOrder] = useState('')
  const [urgency, setUrgency] = useState('')
  const [params] = useSearchParams()
  const status = params.get('status')
  const selected = filter ?? (admin && status && ['CONFIRMED', 'CANCELLED', 'REJECTED'].includes(status) ? status : undefined)
  const allocations = useRecords<Allocation>('/allocations', admin)
  const byRequest = new Map<string, Allocation[]>()
  for (const allocation of allocations.data ?? []) {
    const group = byRequest.get(allocation.request_id) ?? []
    group.push(allocation)
    byRequest.set(allocation.request_id, group)
  }
  const resources = useRecords<Resource>('/resources')
  return (
    <>
      {home ? (
        <>
          <div className="grid gap-md sm:grid-cols-2">
            <section className="panel content-start gw-reveal">
              <h2 className="flex items-center gap-sm"><PackageOpen size={22}/>{localize("Request supplies")}</h2>
              <Records<Resource> path="/resources" empty={localize("An administrator needs to add supplies to the catalogue before you can submit a request.")}>
                {(items) => (
                  <>
                    <p>{localize("Catalogue items include")} {items.slice(0, 3).map(item => localize(item.name)).join(', ')}{localize(". Stock is checked during review.")}</p>
                    <Link className="primary" to="/request-assistance">{localize("Request assistance")}</Link>
                  </>
                )}
              </Records>
            </section>
            <section className="panel content-start gw-reveal">
              <h2 className="flex items-center gap-sm"><MapPinned size={22}/>{localize("Find a shelter")}</h2>
              <p>{localize("Choose a location to look for nearby shelters and check reported free spaces.")}</p>
              <Link className="primary secondary" to="/shelter-finder">{localize("Search shelters")}</Link>
            </section>
          </div>
          <h2>{localize("My requests")}</h2>
        </>
      ) : !admin && (
        <Link className="primary" to="/request-assistance">
          {localize("Request assistance")}
        </Link>
      )}
      {admin && selected && (
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <strong>{localize(selected)}</strong>
          <Link to="/review-queue">{localize("Show all requests")}</Link>
        </div>
      )}
      <div className="request-filter flex flex-wrap items-center justify-end gap-sm">
        <select aria-label={localize("Filter")} value={urgency} onChange={event => setUrgency(event.target.value)}>
          <option value="">{localize(urgency ? "Clear filter" : "Filter")}</option>
          {urgencyLevels.map(level => <option key={level} value={level}>{localize(level)}</option>)}
        </select>
        <select aria-label={localize("Sort")} value={order} onChange={event => setOrder(event.target.value)}>
          <option value="" disabled hidden>{localize("Sort")}</option>
          <option value="newest">{localize("Newest first")}</option>
          <option value="oldest">{localize("Oldest first")}</option>
        </select>
      </div>
      <Records<Need> path="/requests" empty={home ? localize("No requests yet. After you submit a request, you can track its review and delivery here.") : localize("No assistance requests yet.")}>
        {(rows) => {
          const visible = rows
            .filter(r => (home ? r.status !== 'CANCELLED' : !selected || r.status === selected)
              && (!urgency || r.urgency === urgency))
            .sort((a, b) => (order === 'oldest' ? -1 : 1) * (Date.parse(b.created_at) - Date.parse(a.created_at)))
          if (!visible.length && urgency) {
            return <div className="panel">
              <p role="status">{localize("No matching requests.")}</p>
              <button type="button" className="secondary" onClick={() => setUrgency('')}>{localize("Clear filter")}</button>
            </div>
          }
          if (!visible.length) {
            return <p className="panel">{home ? localize("No current requests. You can find cancelled requests in Request history.") : localize("No matching requests.")}</p>
          }
          return visible.map((r) => {
            const item = resources.data?.find((i) => i.id === r.resource_id)
            return (
              <article className="panel" key={r.id} data-priority={r.urgency}>
                <div className="flex flex-wrap justify-between gap-sm">
                  <h2>
                    {localize(item?.name ?? r.resource_id)} · {r.quantity} {localize(item?.unit ?? '')}
                  </h2>
                  <strong className="priority">
                    {localize(r.urgency)} · {localize(r.status)}
                  </strong>
                </div>
                <p>
                  {r.people} {localize("people ·")} {r.confirmed} {localize("confirmed ·")} {time(r.created_at)}
                </p>
                <p>{r.description}</p>
                <p>
                  {localize("Drop-off at")} {r.lat}, {r.lon}
                </p>
                <small>{localize("Request")} #{reference(r.id, r.public_ref)}</small>
                {admin && r.status === 'REQUESTED' && (
                  <div className="flex gap-md">
                    {[true, false].map((ok) => (
                      <Action
                        key={String(ok)}
                        confirm={ok ? undefined : localize("Reject this request?")}
                        label={ok ? localize("Verify") : localize("Reject")}
                        run={() => api.post('/requests/' + r.id + '/review?approve=' + ok)}
                      />
                    ))}
                  </div>
                )}
                {admin && r.status === 'VERIFIED' && (
                  allocations.error ? <button onClick={() => void allocations.refetch()}>{localize("Retry")}</button>
                  : !allocations.data ? <p>{localize("Loading…")}</p>
                  : <Match key={r.id} request={r} allocations={byRequest.get(r.id) ?? []} />
                )}
                {!admin && ['REQUESTED', 'VERIFIED'].includes(r.status) && (
                  <Action
                    label={localize("Cancel request")}
                    confirm={localize("Cancel this request?")}
                    run={() => api.post('/requests/' + r.id + '/cancel')}
                  />
                )}
              </article>
            )
          })
        }}
      </Records>
    </>
  )
}
