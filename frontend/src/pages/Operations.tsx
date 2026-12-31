import { localize, auditLabel } from '../display'
import { useState } from 'react'
import { api } from '../api/client'
import { Action, Coordinates, Records } from '../components/common/Live'
import { locationOf, time } from '../hooks/useRecords'

type Closure = { id: string; road: string; lat: number; lon: number }
export function Closures() {
  return (
    <>
      <section className="panel">
        <Action
          label={localize("Report closure")}
          confirm={localize("Register this road closure?")}
          run={(f) => api.post('/closures', { name: f.get('road'), location: locationOf(f), freeSpaces: 0 })}
        >
          <label>
            {localize("Road name")}
            <input name="road" required maxLength={150} />
          </label>
          <Coordinates />
        </Action>
      </section>
      <Records<Closure> path="/closures">
        {(rows) =>
          rows.map((r) => (
            <article key={r.id} className="panel">
              <h2>{r.road}</h2>
              <p>
                {r.lat}, {r.lon}
              </p>
              <Action
                label={localize("Reopen road")}
                confirm={localize("Mark this road as open?")}
                run={() => api.delete('/closures/' + r.id)}
              />
            </article>
          ))
        }
      </Records>
    </>
  )
}

export function Audit() {
  const [id, set] = useState('')
  return (
    <>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault()
          set(String(new FormData(e.currentTarget).get('subject')))
        }}
      >
        <label>
          {localize("Subject ID")}
          <input
            name="subject"
            required
            pattern="[a-fA-F0-9]{8}(-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}"
            placeholder={localize("Request or delivery UUID")}
          />
        </label>
        <button>{localize("View history")}</button>
      </form>
      {id && (
        <Records<{ id: string; actor_id: string; recorded_at: string; action_name: string }>
          path={'/audit/' + id}
        >
          {(rows) =>
            rows.map((r) => (
              <article key={r.id} className="panel">
                <h2>{auditLabel(r.action_name)}</h2>
                <p>{time(r.recorded_at)}</p>
                <small>{localize("Actor")} {r.actor_id}</small>
              </article>
            ))
          }
        </Records>
      )}
    </>
  )
}
