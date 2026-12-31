import { useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'

interface DemoEvents {
  navigate: (path: string) => void
  listen: (type: string, callback: EventListener) => void
  setTimeout: (callback: () => void, delay: number) => number
  setInterval: (callback: () => void, delay: number) => number
}

// Keep exported demo interactions local to the mounted route.
export function useDemo(setup: ((events: DemoEvents) => void) | undefined) {
  const navigate = useNavigate()
  useLayoutEffect(() => {
    if (!setup) return
    const controller = new AbortController()
    const timers = new Set<number>()
    const track = (id: number) => {
      timers.add(id)
      return id
    }
    // Skip StrictMode's throwaway mount before attaching DOM listeners.
    queueMicrotask(() => {
      if (controller.signal.aborted) return
      setup({
        navigate,
        listen: (type, callback) => document.addEventListener(type, callback, { signal: controller.signal }),
        setTimeout: (fn, delay) => track(window.setTimeout(fn, delay)),
        setInterval: (fn, delay) => track(window.setInterval(fn, delay)),
      })
    })
    return () => {
      controller.abort()
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [setup, navigate])
}
