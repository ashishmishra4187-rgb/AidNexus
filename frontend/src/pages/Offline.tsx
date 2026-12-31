import { Link } from 'react-router-dom'
import { time } from '../hooks/useRecords'
import { localize } from '../display'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { pending, flush, discard } from '../api/outbox'
import { Action } from '../components/common/Live'
export function QueueStatus({ owner }: { owner: string }) {
  useEffect(() => {
    const refresh = () => {
      if (navigator.onLine) void flush(owner).catch(() => {})
    }
    refresh()
    window.addEventListener('online', refresh)
    const timer = setInterval(refresh, 60000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('online', refresh)
    }
  }, [owner])
  const { data } = useQuery({
    queryKey: ['outbox', owner],
    queryFn: () => pending(owner),
    networkMode: 'always',
  })
  return data?.length ? <span role="status"><Link to="/offline-queue">{data.length} {localize("pending")}</Link></span> : null
}
export function Offline({ owner }: { owner: string }) {
  const { data, error, dataUpdatedAt } = useQuery({
    queryKey: ['outbox', owner],
    queryFn: () => pending(owner),
    networkMode: 'always',
  })
  return (
    <>
      <div className="panel">
        <p>
          {localize("Pending changes may contain notes and locations. They remain on this device after sign-out until synced or discarded. On shared devices, check the queue before leaving. Reconnect and sign in with the same account to resume.")}
        </p>
        <button onClick={() => void flush(owner)}>{localize("Retry pending changes")}</button>
      </div>
      {error && <p role="alert">{localize("Local storage unavailable.")}</p>}
      {data?.length === 0 && <p className="panel">{localize("All changes synced.")}</p>}
      {data?.map((row) => (
        <article key={row.id} className="panel">
          <h2>{row.body.deliveryId ? localize("Delivery update") : localize("Assistance request")}</h2>
          <small>
            {time(new Date(row.created).toISOString())} · {row.id}
          </small>
          {dataUpdatedAt - row.created > 86400000 && <strong>{localize("Over 24 hours old. Check whether this is still needed.")}</strong>}
          {row.issue ? <p role="alert">{localize(row.issue)}</p> : <p>{localize("Waiting for confirmation")}</p>}
          <Action
            label={localize("Discard local copy")}
            confirm={localize("Remove this pending change? This cannot undo an action already received by the server.")}
            run={() => discard(row)}
          />
        </article>
      ))}
    </>
  )
}
