import { useEffect } from 'react'
import { api, queries } from '../api/client'

// The server sends change signals. Always fetch the actual records with the user's JWT.
export function useUpdates() {
  useEffect(() => {
    let closed = false
    let socket: WebSocket | undefined
    let timer: number
    const controller = new AbortController()
    function retry() {
      if (!closed) timer = window.setTimeout(connect, 30000)
    }
    async function connect() {
      try {
        const { data } = await api.post<{ ticket: string }>('/notifications/ticket', null, {
          signal: controller.signal,
        })
        if (closed) return
        const url = new URL('/ws', new URL(api.defaults.baseURL ?? '/api', location.origin))
        url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
        url.searchParams.set('ticket', data.ticket)
        socket = new WebSocket(url)
        socket.onmessage = () => {
          if (!closed) void queries.invalidateQueries()
        }
        socket.onclose = retry
      } catch {
        retry()
      }
    }
    timer = window.setTimeout(connect, 100)
    return () => {
      closed = true
      controller.abort()
      window.clearTimeout(timer)
      socket?.close()
    }
  }, [])
}
