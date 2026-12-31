import { urgencyLevels } from '../../lib/urgency'
import { localize } from '../../display'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { enqueue } from '../../api/outbox'
import { Coordinates } from '../../components/Coordinates'
import { message, useSession } from '../../api/client'
import { useRecords } from '../../hooks/useRecords'
import { Action, type Resource } from '../../components/common/Live'

export default function LiveRequest() {
  const resources = useRecords<Resource>('/resources')
  const { pathname } = useLocation()
  const [draft, set] = useState({
    resourceId: '',
    quantity: '',
    people: '',
    urgency: 'HIGH',
    notes: '',
    place: '',
    lat: '',
    lon: '',
  })
  const [operation, renew] = useState(() => crypto.randomUUID())
  const navigate = useNavigate()
  const resource = resources.data?.find((r) => r.id === draft.resourceId)
  const volunteer = useSession((s) => s.user?.user_role === 'VOLUNTEER')
  const step =
    resource && draft.people && draft.quantity
      ? pathname === '/review-and-submit' && draft.lat && draft.lon
        ? 3
        : pathname === '/choose-location'
          ? 2
          : 1
      : 1
  function setStep(n: number) {
    navigate(
      n === 1
        ? volunteer
          ? '/field-request-draft'
          : '/request-assistance'
        : n === 2
          ? '/choose-location'
          : '/review-and-submit',
    )
  }
  function field(name: keyof typeof draft) {
    return {
      name,
      value: draft[name],
      onChange: (e: { target: { value: string } }) => {
        set({ ...draft, [name]: e.target.value })
        renew(crypto.randomUUID())
      },
    }
  }
  const location = { latitude: Number(draft.lat), longitude: Number(draft.lon) }
  const submit = () =>
    enqueue(operation, '/sync/requests/' + operation, {
      resourceId: draft.resourceId,
      quantity: Number(draft.quantity),
      peopleAffected: Number(draft.people),
      urgency: draft.urgency,
      description: draft.notes,
      location,
    })
  if (!resources.data && resources.error) return <p role="alert">{message(resources.error)}</p>
  if (!resources.data) return <p>{localize("Loading resources…")}</p>
  if (!resources.data.length)
    return (
      <p className="panel">
        {localize("The resource catalogue is empty. An administrator must add resources before you can submit a request.")}
      </p>
    )
  return (
    <section className="panel w-full max-w-[36rem]">
      <p className="text-label-md text-light-primary">{localize("Step")} {step} {localize("of 3")}</p>
      {step === 1 && (
        <form
          className="fields"
          onSubmit={(e) => {
            e.preventDefault()
            setStep(2)
          }}
        >
          <h2>{localize("What do you need?")}</h2>
          <label>
            {localize("Resource")}
            <select {...field('resourceId')} required>
              <option value="">{localize("Select a resource")}</option>
              {resources.data.map((r) => (
                <option key={r.id} value={r.id}>
                  {localize(r.name)} ({localize(r.unit)})
                </option>
              ))}
            </select>
          </label>
          <label>
            {localize("Quantity")} {localize(resource?.unit ?? '')}
            <input type="number" min="1" max="2147483647" required {...field('quantity')} />
          </label>
          <label>
            {localize("People affected")}
            <input type="number" min="1" max="2147483647" required {...field('people')} />
          </label>
          <label>
            {localize("Urgency")}
            <select {...field('urgency')}>
              {urgencyLevels.map((u) => (
                <option key={u} value={u}>{localize(u)}</option>
              ))}
            </select>
          </label>
          <label>
            {localize("Notes")}
            <textarea maxLength={2000} {...field('notes')} />
          </label>
          <button>{localize("Choose location")}</button>
        </form>
      )}
      {step === 2 && (
        <form
          className="fields"
          onSubmit={(e) => {
            e.preventDefault()
            setStep(3)
          }}
        >
          <h2>{localize("Drop-off location")}</h2>
          <Coordinates value={draft} onChange={point => {
            set({ ...draft, ...point })
            renew(crypto.randomUUID())
          }} />
          <button>{localize("Review request")}</button>
          <button type="button" className="secondary" onClick={() => setStep(1)}>
            {localize("Edit need")}
          </button>
        </form>
      )}
      {step === 3 && resource && (
        <>
          <h2>
            {draft.quantity} {localize(resource.unit)} {localize("of")} {localize(resource.name)}
          </h2>
          <p>
            {localize("For")} {draft.people} {localize("people ·")} {localize(draft.urgency)}
          </p>
          <p>
            {localize("Drop-off at")} {draft.place || draft.lat + ', ' + draft.lon}
          </p>
          <p>{draft.notes}</p>
          <p className="text-body-md">
            {localize("Pending submissions, including locations, are saved on this device until synced. Use a trusted device.")}
          </p>
          <Action
            label={localize("Submit request")}
            run={submit}
            after={(result) =>
              result === 'queued'
                ? navigate('/offline-queue')
                : navigate('/my-requests', { replace: true, state: { notice: 'Request submitted.' } })
            }
          />
          <button className="secondary" onClick={() => setStep(2)}>
            {localize("Edit location")}
          </button>
        </>
      )}
    </section>
  )
}
