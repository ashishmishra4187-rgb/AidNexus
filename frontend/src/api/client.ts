import { withAdminFactor } from './adminFactor'
import { localize } from '../display'
import axios from 'axios'
import { QueryClient } from '@tanstack/react-query'
import { create } from 'zustand'

export const queries = new QueryClient({
  defaultOptions: { queries: { retry: false, staleTime: 10000, gcTime: 1800000 } },
})
export const homes = {
  CITIZEN: '/citizen-home',
  ADMIN: '/command-center',
  PROVIDER: '/provider-overview',
  VOLUNTEER: '/my-assignments',
}
export type Role = keyof typeof homes
type Profile = { id: string; email: string; user_role: Role; full_name: string | null; application_status?: 'PENDING'|'APPROVED'|'REJECTED'|null }
type Tokens = { token: string; refreshToken: string }
export const useSession = create<{ user: Profile | null }>(() => ({ user: null }))
const options = { baseURL: import.meta.env.VITE_API_BASE_URL || '/api', timeout: 15000 }
export const auth = axios.create(options)
export const api = axios.create(options)

const key = 'aid.access'
function remember(value?: Tokens) {
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value))
    else sessionStorage.removeItem(key)
  } catch { /* Private browsing may prevent tab storage. */ }
}
export async function restoreSession() {
  // A new tab may inherit the opener's sessionStorage. Explicit auth links start a fresh sign-in.
  if (['/sign-in','/create-account','/forgot-password','/reset-password'].includes(location.pathname)) {
    remember()
    saveTicket()
    return
  }
  let token
  try { token = sessionStorage.getItem(key) } catch { return }
  if (!token) return
  // Older tabs stored only the access token.
  try {
    const saved: Tokens = token.startsWith('{') ? JSON.parse(token) : {token, refreshToken: ''}
    if (typeof saved.token !== 'string' || typeof saved.refreshToken !== 'string') throw new Error()
    tokens = saved
  } catch { clearSession(); return }
  try {
    const { data } = await api.get<Profile>('/me')
    if (!Object.hasOwn(homes, data.user_role)) throw new Error()
    useSession.setState({ user: data })
  } catch (error) {
    if (tokens && (!axios.isAxiosError(error) || error.response?.status !== 401)) throw error
    clearSession()
  }
}

let tokens: Tokens | undefined
let generation = 0
let rotating: Promise<void> | undefined
function clearSession() {
  ++generation
  remember()
  tokens = undefined
  rotating = undefined
  queries.clear()
  useSession.setState({ user: null })
}
api.interceptors.request.use((config) => {
  if (!tokens) throw new Error('Please sign in.')
  if (!config.url?.startsWith('/') || config.url.startsWith('//') || config.url.includes('\\'))
    throw new Error('Invalid API path.')
  Object.assign(config, { sessionGeneration: generation })
  config.headers.Authorization = 'Bearer ' + tokens.token
  return config
})
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config
    if (!tokens || error.response?.status !== 401 || config?.sessionGeneration !== generation) throw error
    if (config.retried || !tokens.refreshToken) {
      clearSession()
      throw error
    }
    config.retried = true
    const current = generation
    if (config.headers.Authorization === 'Bearer ' + tokens.token) {
      rotating ??= auth
        .post<Tokens>('/auth/refresh', { refreshToken: tokens.refreshToken })
        .then(({ data }) => {
          if (current === generation) { tokens = data; remember(data) }
        })
        .catch((e) => {
          if (current === generation && axios.isAxiosError(e) && e.response?.status === 401) clearSession()
          throw e
        })
        .finally(() => {
          if (current === generation) rotating = undefined
        })
      await rotating
    }
    if (current !== generation) throw error
    return api.request(config)
  },
)
export async function signIn(email: string, password: string) {
  clearSession()
  const current = generation
  const normalized = email.trim().toLowerCase()
  const result = await withAdminFactor<Tokens>(headers =>
    auth.post('/auth/login', { email:normalized, password }, { headers, timeout: 180000 }))
  if (current !== generation) throw new Error('Sign-in interrupted.')
  tokens = result
  try {
    const { data } = await api.get<Profile>('/me')
    if (current !== generation || data.email.trim().toLowerCase() !== normalized || !Object.hasOwn(homes, data.user_role))
      throw new Error('Unable to load your role.')
    remember(tokens)
    useSession.setState({ user: data })
    return data.user_role === 'CITIZEN' && data.application_status === 'PENDING' ? '/home-dashboard' : homes[data.user_role]
  } catch (e) {
    if (current === generation) clearSession()
    throw e
  }
}
const approvalKey = 'aid.approval'
let pendingTicket: string | undefined
export function saveTicket(ticket?: string) {
  pendingTicket = ticket
  try {
    if (ticket) sessionStorage.setItem(approvalKey, ticket)
    else sessionStorage.removeItem(approvalKey)
  } catch { /* Keep the ticket in memory when storage is unavailable. */ }
}

export async function checkApproval(role: 'PROVIDER' | 'VOLUNTEER', signal: AbortSignal) {
  try { pendingTicket ??= sessionStorage.getItem(approvalKey) ?? undefined } catch { /* Private browsing */ }
  const ticket = pendingTicket
  if (!ticket) return 'EXPIRED'
  const current = generation
  const { data } = await auth.post<Tokens | {status:'PENDING'|'REJECTED'}>('/auth/approval', {ticket}, {signal})
  if (signal.aborted || current !== generation || ticket !== pendingTicket) return 'EXPIRED'
  if ('status' in data) {
    if (data.status === 'REJECTED') saveTicket()
    return data.status
  }
  saveTicket()
  const profile = await auth.get<Profile>('/me', {signal, headers:{Authorization:'Bearer ' + data.token}})
  if (signal.aborted || current !== generation || profile.data.user_role !== role ||
      profile.data.application_status !== 'APPROVED') return 'EXPIRED'
  clearSession()
  tokens = data
  remember(data)
  useSession.setState({ user: profile.data })
  return 'APPROVED'
}

export async function logout() {
  try {
    await api.post('/auth/logout')
  } finally {
    clearSession()
  }
}
export function message(error: unknown) { return localize(errorText(error)) }
function errorText(error: unknown) {
  if (!axios.isAxiosError(error)) return error instanceof Error ? error.message : 'Something went wrong.'
  if (error.code === 'ECONNABORTED') return 'The server took too long. Refresh to check whether your change was saved.'
  if (!error.response) return navigator.onLine ? 'Cannot reach AidNexus. Check your connection and retry.' : 'You are offline. Reconnect to continue.'
  switch (error.response?.status) {
    case 400:
      return 'Check the entered values and try again.'
    case 401:
      return 'Check your email and password or sign in again.'
    case 403:
      return 'Your account does not have permission for this action.'
    case 404:
      return 'Record not found. Refresh and try again.'
    case 409:
      if (['Already assigned','Volunteer busy','Vehicle busy','Vehicle capacity exceeded','Blocked route','Provider must accept'].includes(error.response.data?.detail))
        return error.response.data.detail
      return 'This record already exists or has changed. Refresh before trying again.'
    case 429:
      return 'Too many attempts. Please wait and try again.'
    default:
      return 'Could not confirm the result. Check the server and refresh before retrying.'
  }
}
