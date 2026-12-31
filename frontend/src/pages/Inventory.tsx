import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { registrationLabel, visibleOrganizations, organizationKey, type Org } from '../hooks/organizations'
import { uniqueUsers } from '../hooks/uniqueUsers'
import { localize } from '../display'
import { api, type Role } from '../api/client'
import { locationOf, useRecords } from '../hooks/useRecords'
import { Action, Records, Coordinates, ResourceSelect, type Resource } from '../components/common/Live'
export type User = {
  id: string; email: string; user_role: Role; full_name?: string | null
  requested_role?: 'VOLUNTEER' | 'PROVIDER' | null
  application_status?: 'PENDING' | 'APPROVED' | 'REJECTED' | null
}
type Site = { id: string; name: string; organization_id: string; lat: number; lon: number }

export type Vehicle = { id: string; registration: string; capacity_kg: number; organization_id: string }
type Stock = {
  resource_id: string
  warehouse_id: string
  available: number
  reserved: number
  on_hand: number
}
const params = (form: FormData) => ({ params: Object.fromEntries(form) })
export function Users() {
  return (
    <Records<User> path="/users">
      {(records) => {
        const rows = uniqueUsers(records)
        return <>
        <h2>{localize("Pending applications (")}{rows.filter(u => u.application_status === 'PENDING').length})</h2>
        {rows.filter(u => u.application_status === 'PENDING').map(u => (
          <article className="panel" key={u.id}>
            <h2>{u.full_name || localize(u.requested_role ?? u.user_role)}</h2>
            <p>{u.email} {localize("· Applying as")} {u.requested_role === 'PROVIDER' ? localize("Provider / NGO") : localize("Volunteer")}</p>
            <div className="flex flex-wrap gap-sm">
              {[true, false].map(approve => {
                const label = approve ? localize("Approve") : localize("Reject")
                return <Action key={label} label={label}
                  confirm={label + localize(" the ") + localize(u.requested_role ?? '') + localize(" application from ") + u.email + '?'}
                  run={() => api.post('/users/' + u.id + '/application', null, { params: { approve } })} />
              })}
            </div>
          </article>
        ))}
        <h2>{localize("Accounts")}</h2>
        {rows.filter(u => u.application_status !== 'PENDING').map((u) => (
          <article className="panel" key={u.id}>
            <h2>{u.full_name || u.email}</h2>
            {u.full_name && u.full_name.trim().toLowerCase() !== u.email.trim().toLowerCase() && <p>{u.email}</p>}
            <p>{localize(u.user_role)}</p>
            {u.application_status && <small>{localize(u.requested_role ?? '')} {localize("application ·")} {localize(u.application_status)}</small>}
            <details>
              <summary>{localize("Set notification channels")}</summary>
              <p>{localize("Replace both preferences only with the recipient’s consent. Verify phone ownership first. A blank number disables SMS.")}</p>
              <Action label={localize("Save channels")} confirm={localize("Replace both alert settings for this account?")}
                run={f => api.put('/users/' + u.id + '/alerts', {
                  email: f.has('emailAlerts'), verifiedPhone: f.get('phone') || null
                })}>
                <label>{localize("Verified phone with country code")}<input type="tel" name="phone" pattern="[+][1-9][0-9]{7,14}" placeholder="+91…" /></label>
                <label><input type="checkbox" name="emailAlerts" /> {localize("Email alerts")}</label>
              </Action>
            </details>
            {u.user_role === 'CITIZEN' && !u.application_status && (
              <Action
                label={localize("Change role")}
                confirm={localize("Change the role for ") + u.email + localize(" and revoke their sessions?")}
                run={(f) => api.post('/users/' + u.id + '/role', null, params(f))}
              >
                <label>
                  {localize("New role")}
                  <select name="role" required defaultValue="">
                    <option value="">{localize("Choose role")}</option>
                    <option value="PROVIDER">{localize("PROVIDER")}</option>
                    <option value="VOLUNTEER">{localize("VOLUNTEER")}</option>
                  </select>
                </label>
              </Action>
            )}
          </article>
        ))}
      </>}}
    </Records>
  )
}
function RegisterOrganization({ organizations, standalone }: { organizations: Org[]; standalone: boolean }) {
  const navigate = useNavigate()
  return (
    <Action label={localize(registrationLabel(organizations.length))} after={() => {
      if (standalone) navigate('/provider-overview', { replace: true })
    }} run={async form => {
      const name = String(form.get('name') ?? '').trim().replace(/\s+/g, ' ')
      if (!name) throw new Error('Enter an organization name.')
      if (organizations.some(o => organizationKey(o.name) === organizationKey(name))) {
        throw new Error('You already submitted this organization. Check its status under Organizations.')
      }
      return api.post('/organizations', null, { params: { name } })
    }}>
      <label>
        {localize('Organization name')}
        <input name="name" required maxLength={150} />
      </label>
    </Action>
  )
}

export function Organizations({ admin, view }: { admin: boolean; view?: 'sites' | 'register' }) {
  const sites = useRecords<Site>('/warehouses')
  const organizations = useRecords<Org>('/organizations')
  const standalone = view === 'register'
  if (standalone && !organizations.data) return <p role="status">
    {organizations.error ? <button onClick={() => organizations.refetch()}>{localize('Retry')}</button> : localize('Loading…')}
  </p>
  return (
    <>
      {!admin && view !== 'sites' && organizations.data && (standalone || organizations.data.length === 0) && (
        <section className="panel">
          <RegisterOrganization organizations={organizations.data} standalone={standalone}/>
        </section>
      )}
      {view !== 'register' && (
        <Records<Org> path="/organizations">
          {(rows) =>
            visibleOrganizations(rows).map((o) => (
              <article key={o.id} className="panel">
                <h2>{o.name}</h2>
                <p>{o.verified ? localize("Verified") : localize("Awaiting verification")}</p>
                {sites.data
                  ?.filter((w) => w.organization_id === o.id)
                  .map((w) => (
                    <p key={w.id}>
                      {w.name} ({w.lat}, {w.lon})
                    </p>
                  ))}
                {!o.verified && admin && (
                  <Action
                    label={localize("Verify organization")}
                    confirm={localize("Verify ") + o.name + '?'}
                    run={() => api.post('/organizations/' + o.id + '/verify')}
                  />
                )}
                {o.verified && !admin && (
                  <Action
                    label={localize("Add warehouse")}
                    run={(f) =>
                      api.post('/organizations/' + o.id + '/warehouses', {
                        name: f.get('name'),
                        location: locationOf(f),
                      })
                    }
                  >
                    <label>
                      {localize("Warehouse name")}
                      <input name="name" required maxLength={150} />
                    </label>
                    <Coordinates />
                  </Action>
                )}
              </article>
            ))
          }
        </Records>
      )}
    </>
  )
}
export function Catalog() {
  return (
    <>
      <section className="panel">
        <Action
          label={localize("Create resource")}
          run={(f) =>
            api.post('/resources', {
              name: f.get('name'),
              unit: f.get('unit'),
              grams: Number(f.get('grams')),
              reusable: f.has('reusable'),
            })
          }
        >
          <label>
            {localize("Name")}
            <input name="name" maxLength={100} required />
          </label>
          <label>
            {localize("Unit")}
            <input required name="unit" maxLength={30} />
          </label>
          <label>
            {localize("Weight per unit in grams")}
            <input type="number" name="grams" min={1} required />
          </label>
          <label>
            <input name="reusable" type="checkbox" /> {localize("Reusable")}
          </label>
        </Action>
      </section>
      <Records<Resource> path="/resources">
        {(rows) =>
          rows.map((r) => (
            <p className="panel" key={r.id}>
              {localize(r.name)} · {localize(r.unit)}
            </p>
          ))
        }
      </Records>
    </>
  )
}
export function Inventory({ admin, receiveOnly }: { admin: boolean; receiveOnly?: boolean }) {
  const sites = useRecords<Site>('/warehouses')
  const orgs = useRecords<Org>('/organizations')
  const resources = useRecords<Resource>('/resources')
  const owned = sites.data?.filter(
    (w) => admin || orgs.data?.some((o) => o.id === w.organization_id && o.verified),
  )
  return (
    <>
      <section className="panel">
        <h2>{localize("Receive stock")}</h2>
        {sites.error || orgs.error ? (
          <p role="alert">{localize("Could not load warehouses.")}</p>
        ) : owned?.length ? (
          <Action
            label={localize("Receive stock")}
            confirm={localize("Add this quantity to inventory?")}
            run={(f) => api.post('/stock', null, params(f))}
          >
            <label>
              {localize("Warehouse")}
              <select required name="warehouseId">
                {owned.map((w) => (
                  <option value={w.id} key={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </label>
            <ResourceSelect />
            <label>
              {localize("Quantity")}
              <input type="number" required name="quantity" min={1} />
            </label>
          </Action>
        ) : (
          <p>{localize("No verified warehouse available.")}</p>
        )}
      </section>
      {!receiveOnly && (
        <Records<Stock> path="/stock">
          {(rows) =>
            rows.map((s) => (
              <article key={s.warehouse_id + s.resource_id} className="panel">
                <h2>{localize(resources.data?.find((r) => r.id === s.resource_id)?.name ?? s.resource_id ?? '')}</h2>
                <p>{sites.data?.find((w) => w.id === s.warehouse_id)?.name ?? s.warehouse_id}</p>
                <p>
                  {s.available} {localize("available ·")} {s.reserved} {localize("reserved ·")} {s.on_hand} {localize("on hand")}
                </p>
              </article>
            ))
          }
        </Records>
      )}
    </>
  )
}
export function Fleet() {
  const orgs = useRecords<Org>('/organizations')
  const verified = orgs.data?.filter(o => o.verified) ?? []
  const plate = useRef<HTMLInputElement>(null)
  return (
    <>
      <section className="panel">
        <h2>{localize('Add a delivery vehicle')}</h2>
        {orgs.isPending ? <p role="status">{localize('Loading…')}</p>
          : orgs.isError ? <button onClick={() => orgs.refetch()}>{localize('Retry')}</button>
          : !verified.length ? <p>{localize('You need a verified organization to register a vehicle.')} <Link to="/provider-overview">{localize('View organizations')}</Link></p>
          : <Action
          label={localize("Register vehicle")}
          after={() => plate.current?.form?.reset()}
          run={(f) =>
            api.post('/vehicles', {
              organizationId: f.get('organizationId'),
              registration: String(f.get('registration')).trim().toUpperCase(),
              capacityKg: Number(f.get('capacityKg')),
            })
          }
        >
          <label>
            {localize("Organization")}
            <select required name="organizationId" defaultValue={verified.length === 1 ? verified[0].id : ""}>
              <option value="">{localize("Choose verified organization")}</option>
              {verified.map((o) => (
                  <option value={o.id} key={o.id}>
                    {o.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            {localize('Vehicle registration number')}
            <input ref={plate} name="registration" maxLength={40} required pattern=".*\S.*"
              placeholder={localize('Example: DL 01 AB 1234')} autoCapitalize="characters" spellCheck={false}
              aria-describedby="plate-help" />
          </label>
          <small id="plate-help">{localize('Enter the number shown on the vehicle’s licence plate.')}</small>
          <label>
            {localize('Maximum cargo weight (kg)')}
            <input type="number" min={1} step={1} name="capacityKg" required
              placeholder={localize('Example: 1000')} aria-describedby="capacity-help" />
          </label>
          <small id="capacity-help">{localize('Enter how many kilograms of supplies the vehicle can carry. Exclude the vehicle’s own weight.')}</small>
        </Action>}
      </section>
      <h2>{localize('Registered vehicles')}</h2>
      <Records<Vehicle> path="/vehicles" empty={localize('No vehicles registered yet.')}>
        {(rows) =>
          rows.map((v) => (
            <p className="panel" key={v.id}>
              {v.registration} · {v.capacity_kg} {localize("kg")}
            </p>
          ))
        }
      </Records>
    </>
  )
}
