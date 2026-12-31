import { openDB } from 'idb'
import axios from 'axios'
import { api, queries, useSession } from './client'

type Entry = {
  id: string
  owner: string
  path: string
  body: Record<string, unknown>
  created: number
  issue?: string
}
const database = () =>
  openDB('aidnexus-outbox', 1, {
    upgrade(db) {
      db.createObjectStore('pending', { keyPath: 'id' })
    },
  })
export async function pending(owner: string): Promise<Entry[]> {
  const db = await database()
  try {
    return ((await db.getAll('pending')) as Entry[])
      .filter((r) => r.owner === owner)
      .sort((a, b) => a.created - b.created)
  } finally {
    db.close()
  }
}
async function write(entry: Entry, remove = false) {
  const db = await database()
  try {
    if (remove) await db.delete('pending', entry.id)
    else await db.put('pending', entry)
  } finally {
    db.close()
  }
  void queries.invalidateQueries({ queryKey: ['outbox'] })
}
export async function discard(entry: Entry) {
  if (entry.owner === useSession.getState().user?.id) await write(entry, true)
}
async function send(entry: Entry) {
  if (entry.owner !== useSession.getState().user?.id) return false
  try {
    const path = entry.body.deliveryId ? '/sync' : '/sync/requests/' + entry.id
    if (
      !/^[a-f0-9-]{36}$/i.test(entry.id) ||
      entry.path !== path ||
      (entry.body.deliveryId && entry.body.operationId !== entry.id)
    ) {
      await write({ ...entry, issue: 'Invalid local change. Review and discard this copy.' })
      return false
    }
    await api.post(path, entry.body)
    await write(entry, true)
    return true
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined
    if (status && status >= 400 && status < 500 && status !== 429 && status !== 401) {
      await write({
        ...entry,
        issue:
          status === 409
            ? 'Version conflict. Check the current record before replacing this change.'
            : 'The server refused this change (' + status + '). Review the record.',
      })
    }
    return false
  }
}
// Serialize work per account. Retries preserve the operation ID, version and original time.
const active = new Map<string, Promise<void>>()
export async function flush(owner: string) {
  if (active.has(owner)) return active.get(owner)
  const job = (async () => {
    const blocked = new Set<string>()
    let changed = false
    for (const entry of await pending(owner)) {
      const key = String(entry.body.deliveryId ?? entry.id)
      if (entry.issue || blocked.has(key)) {
        blocked.add(key)
        continue
      }
      if (!navigator.onLine || owner !== useSession.getState().user?.id) break
      if (await send(entry)) changed = true
      else blocked.add(key)
    }
    if (changed) await queries.invalidateQueries()
  })().finally(() => active.delete(owner))
  active.set(owner, job)
  return job
}
export async function enqueue(id: string, path: string, body: Record<string, unknown>) {
  const owner = useSession.getState().user?.id
  if (!owner) throw new Error('Sign in to continue.')
  const existing = await pending(owner)
  const previous = existing.find((r) => r.id === id)
  if (!previous) {
    if (body.deliveryId && existing.some((e) => e.body.deliveryId === body.deliveryId))
      throw new Error('This delivery has an unsent change. Check the offline queue.')
    await write({ id, owner, path, body, created: Date.now() })
  }
  await flush(owner)
  const item = (await pending(owner)).find((r) => r.id === id)
  if (item?.issue) throw new Error(item.issue + ' Open the offline queue.')
  return item ? 'queued' : 'synced'
}
