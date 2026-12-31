import { prefs } from '../display'
import { useQuery } from '@tanstack/react-query'
import { api } from '../api/client'
export function useRecords<T>(path: string, enabled = true) {
  const liveStock = path === '/deliveries' || path === '/stock' || path === '/allocations'
  return useQuery({
    refetchInterval: liveStock ? 5000 : false,
    ...(liveStock && { staleTime: 0 }),
    queryKey: [path],
    enabled,
    queryFn: async ({ signal }) => (await api.get<T[]>(path, { signal })).data,
  })
}
export function locationOf(f: FormData) {
  return { latitude: Number(f.get('lat')), longitude: Number(f.get('lon')) }
}
export function time(value: string) {
  const date = new Date(value)
  return prefs.getState().hindi ? date.toLocaleString('hi-IN', {hour12:false}) : date.toLocaleString()
}
