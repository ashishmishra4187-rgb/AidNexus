export type Org = { id: string; owner_id: string; name: string; verified: boolean }

export function organizationKey(name: string) {
  return name.trim().replace(/\s+/g, ' ').toLowerCase()
}

export function visibleOrganizations(rows: Org[]) {
  const key = (o: Org) => (o.owner_id || o.id) + ':' + organizationKey(o.name)
  const seen = new Set(rows.filter(o => o.verified).map(key))
  return rows.filter(o => {
    if (o.verified) return true
    const identity = key(o)
    if (seen.has(identity)) return false
    seen.add(identity)
    return true
  })
}

export function registrationLabel(count: number) {
  return count > 0 ? 'Register another organization' : 'Register organization'
}
