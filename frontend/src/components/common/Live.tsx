import { localize } from '../../display'
import { useRecords } from '../../hooks/useRecords'
import { useMutation } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { message, queries } from '../../api/client'

export function Records<T>({
  path,
  children,
  empty = 'No records yet.',
}: {
  path: string
  children: (rows: T[]) => ReactNode
  empty?: string
}) {
  const q = useRecords<T>(path)
  if (!q.data && q.error)
    return (
      <p role="alert">
        {message(q.error)} <button onClick={() => q.refetch()}>{localize("Retry")}</button>
      </p>
    )
  if (!q.data) return <p role="status">{localize("Loading…")}</p>
  return q.data.length ? <>{children(q.data)}</> : <p className="panel">{localize(empty)}</p>
}
export function Action({
  label,
  run,
  children,
  confirm,
  after,
  disabled = false,
}: {
  label: string
  run: (values: FormData) => Promise<unknown>
  children?: ReactNode
  confirm?: string
  disabled?: boolean
  after?: (result: unknown) => void
}) {
  const mutation = useMutation({
    mutationFn: run,
    networkMode: 'always',
    onSuccess: async (result) => {
      if (result !== 'queued') await queries.invalidateQueries()
      after?.(result)
    },
  })
  return (
    <form
      className={children ? 'fields' : 'inline-flex flex-wrap items-center gap-sm'}
      onChange={() => {
        if (!mutation.isPending) mutation.reset()
      }}
      onSubmit={(e) => {
        e.preventDefault()
        if (disabled || mutation.isPending || (confirm && !window.confirm(confirm))) return
        mutation.mutate(new FormData(e.currentTarget))
      }}
    >
      {children}
      <button disabled={disabled || mutation.isPending}>{mutation.isPending ? localize("Saving…") : localize(label)}</button>
      {mutation.error && <span role="alert">{message(mutation.error)}</span>}
      {mutation.isSuccess && (
        <span role="status">{mutation.data === 'queued' ? localize("Queued on this device") : localize("Saved")}</span>
      )}
    </form>
  )
}
export type Resource = { id: string; name: string; unit: string }
export type Allocation = {
  public_ref?: number
  request_ref?: number
  blocked?: boolean
  id: string
  request_id: string
  resource_id: string
  warehouse_id: string
  organization_id: string
  status: string
  quantity: number
  delivery_id?: string
  delivery_version: number
  delivery_status?: string
  delivered_quantity: number
}
export function ResourceSelect() {
  const q = useRecords<Resource>('/resources')
  return (
    <label>
      {localize("Resource")}
      <select name="resourceId" required defaultValue="">
        <option value="">
          {q.isLoading ? localize("Loading…") : q.data?.length ? localize("Select a resource") : localize("No resources available")}
        </option>
        {q.data?.map((r) => (
          <option key={r.id} value={r.id}>
            {localize(r.name)} ({localize(r.unit)})
          </option>
        ))}
      </select>
      {q.error && <span role="alert">{message(q.error)}</span>}
    </label>
  )
}
export { Coordinates } from '../Coordinates'
