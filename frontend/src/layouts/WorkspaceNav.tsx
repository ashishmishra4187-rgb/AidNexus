import { Link } from 'react-router-dom'
export default function WorkspaceNav() {
  return (
    <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/command-center"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          dashboard
        </span>
        <span>Overview</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/operations-map"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          map
        </span>
        <span>Map</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/review-queue"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          inbox
        </span>
        <span>Requests</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/matching-workspace"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          compare_arrows
        </span>
        <span>Matching</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/delivery-monitor"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          local_shipping
        </span>
        <span>Dispatch</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/resource-catalog"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          inventory_2
        </span>
        <span>Resources</span>
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
        data-design-text-token="label-md"
        to="/users-and-permissions"
      >
        <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
          groups
        </span>
        <span>People</span>
      </Link>
      <Link
        aria-current="page"
        className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        data-design-text-token="label-md"
        to="/shortages-and-analytics"
      >
        <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
          assessment
        </span>
        <span>Reports</span>
      </Link>
    </nav>
  )
}
