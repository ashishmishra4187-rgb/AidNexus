import { Link } from 'react-router-dom'
export default function VolunteerNav() {
  return (
    <nav
      aria-label="Volunteer primary navigation"
      className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-5xl mx-auto px-xs grid grid-cols-4">
        <Link
          aria-current="page"
          className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
          to="/my-assignments"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            assignment
          </span>
          <span>Tasks</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
          to="/request-assistance"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            add_circle_outline
          </span>
          <span>Field request</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
          to="/offline-queue"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            sync
          </span>
          <span>Sync</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
          to="/home-dashboard"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            account_circle
          </span>
          <span>Account</span>
        </Link>
      </div>
    </nav>
  )
}
