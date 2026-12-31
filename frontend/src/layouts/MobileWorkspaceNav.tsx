import { Link } from 'react-router-dom'
export default function MobileWorkspaceNav() {
  return (
    <nav aria-label="Mobile workspace sections" className="flex-1 p-md flex flex-col gap-xs overflow-y-auto">
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/command-center"
      >
        Overview
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/operations-map"
      >
        Map
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/review-queue"
      >
        Requests
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/matching-workspace"
      >
        Matching
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/delivery-monitor"
      >
        Dispatch
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/resource-catalog"
      >
        Resources
      </Link>
      <Link
        className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
        to="/users-and-permissions"
      >
        People
      </Link>
      <Link
        aria-current="page"
        className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
        to="/shortages-and-analytics"
      >
        Reports
      </Link>
    </nav>
  )
}
