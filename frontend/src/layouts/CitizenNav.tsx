import { Link } from 'react-router-dom'
export default function CitizenNav() {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-lg mx-auto grid grid-cols-4">
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          to="/citizen-home"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            home
          </span>
          <span className="font-label text-label-sm" data-design-text-token="label-sm">
            Home
          </span>
        </Link>
        <Link
          aria-current="page"
          className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          to="/my-requests"
        >
          <span
            className="material-symbols-outlined text-body-lg"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            assignment
          </span>
          <span className="font-label text-label-sm" data-design-text-token="label-sm">
            Requests
          </span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          to="/shelter-finder"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            night_shelter
          </span>
          <span className="font-label text-label-sm" data-design-text-token="label-sm">
            Shelters
          </span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          to="/notifications"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            notifications
          </span>
          <span className="font-label text-label-sm" data-design-text-token="label-sm">
            Alerts
          </span>
        </Link>
      </div>
    </nav>
  )
}
