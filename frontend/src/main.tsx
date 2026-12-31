import { localize } from './display'
import { QueryClientProvider } from '@tanstack/react-query'
import { queries, restoreSession } from './api/client'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'

const root = createRoot(document.getElementById('root')!)
root.render(<p className="p-lg" role="status">{localize('Opening AidNexus…')}</p>)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  void navigator.serviceWorker.register('/sw.js').catch(() => console.warn('Offline cache unavailable'))
}
async function openApp() {
  if (!navigator.onLine) {
    const { OfflineStart } = await import('./pages/OfflineStart')
    root.render(<OfflineStart />)
    return
  }
  try {
    await restoreSession()
  } catch {
    root.render(<div className="live panel p-lg">
      <p role="alert">{localize("Could not check your session. Check your connection and retry.")}</p>
      <button onClick={() => location.reload()}>{localize("Retry")}</button>
      <a className="primary secondary" href="/sign-in">{localize("Sign in")}</a>
    </div>)
    return
  }
  root.render(
    <StrictMode>
      <QueryClientProvider client={queries}>
        <App />
      </QueryClientProvider>
    </StrictMode>,
  )
}
void openApp()
