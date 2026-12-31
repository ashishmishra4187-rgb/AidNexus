import { Link } from 'react-router-dom'
import { setup } from './AllocationDecisionsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function AllocationDecisionsPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Coordinator workspace navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/command-center"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M14 2.5C9.30558 2.5 5.5 6.30558 5.5 11C5.5 16.95 14 25.5 14 25.5C14 25.5 22.5 16.95 22.5 11C22.5 6.30558 18.6944 2.5 14 2.5Z"
                  stroke="#102D40"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.5 11C11.5 9.61929 12.6193 8.5 14 8.5C15.3807 8.5 16.5 9.61929 16.5 11C16.5 12.3807 15.3807 13.5 14 13.5"
                  stroke="#006F66"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="14" cy="11" r="1.5" fill="#006F66" />
              </svg>
              <span
                className="font-headline text-title-lg text-light-on-surface tracking-tight"
                data-design-text-token="title-lg"
              >
                AidNexus
              </span>
            </Link>
          </div>
          <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <div className="flex flex-col">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Workspace role
              </span>
              <span
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Shift Lead
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Coordinator
            </span>
          </div>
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/shortages-and-analytics"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                assessment
              </span>
              <span>Reports</span>
            </Link>
          </nav>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button
                type="button"
                id="mobile-menu-open"
                aria-label="Open workspace navigation"
                className="lg:hidden inline-flex items-center justify-center min-w-2xl min-h-2xl -ml-sm rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  menu
                </span>
              </button>
              <div className="flex items-center gap-sm min-w-0">
                <span
                  className="font-label text-label-md text-light-on-surface truncate"
                  data-design-text-token="label-md"
                >
                  Matching
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Allocation decisions
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg pb-24 lg:pb-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Allocation decisions
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Trace every litre back to its source depot, approve reservations, or split loads before
                  provider acceptance.
                </p>
              </div>
              <div className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant flex items-center gap-sm self-start">
                <span
                  className="material-symbols-outlined text-light-on-surface-variant"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Policy: Reserved holds expire after 30 minutes unless approved.
                </span>
              </div>
            </div>
            <div
              id="action-status-banner"
              hidden
              role="status"
              className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p
                  id="action-status-text"
                  className="font-body text-body-md"
                  data-design-text-token="body-md"
                >
                  Allocation updated.
                </p>
              </div>
              <button
                type="button"
                id="dismiss-status-btn"
                aria-label="Dismiss status notice"
                className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-on-success-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <section
              aria-label="Grouped allocation ledger for R-104"
              className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            >
              <div className="px-md py-md bg-light-surface-ground border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                <div className="flex items-center gap-sm flex-wrap">
                  <span
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    R-104
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Drinking water · Civil Lines
                  </span>
                </div>
                <div className="flex items-center gap-md tabular-nums">
                  <span
                    className="font-label text-label-md text-light-on-surface font-semibold"
                    data-design-text-token="label-md"
                  >
                    100 L requested
                  </span>
                  <span
                    id="r104-allocated-total"
                    className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm font-semibold"
                    data-design-text-token="label-sm"
                  >
                    100 L allocated
                  </span>
                </div>
              </div>
              <div id="r104-allocations-list" className="divide-y divide-light-outline-variant" />
            </section>
            <section
              aria-label="Recent completed or released allocations"
              className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            >
              <div className="px-md py-sm bg-light-surface-ground border-b border-light-outline-variant flex items-center justify-between gap-sm">
                <span
                  className="font-label text-label-md text-light-on-surface font-semibold"
                  data-design-text-token="label-md"
                >
                  R-101 · Drinking water · Yamuna Bank
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                >
                  80 L requested
                </span>
              </div>
              <div className="divide-y divide-light-outline-variant">
                <div className="pl-md sm:pl-xl pr-md py-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                  <div className="flex items-center gap-md flex-wrap">
                    <span className="font-label text-label-md text-light-on-surface font-semibold tabular-nums">
                      AL-398
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">Central Warehouse</span>
                    <span className="font-label text-label-md text-light-on-surface font-semibold tabular-nums">
                      50 L
                    </span>
                  </div>
                  <span
                    className="self-start sm:self-auto inline-flex items-center px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold whitespace-nowrap"
                    data-design-text-token="label-sm"
                  >
                    Issued
                  </span>
                </div>
                <div className="pl-md sm:pl-xl pr-md py-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                  <div className="flex items-center gap-md flex-wrap">
                    <span className="font-label text-label-md text-light-on-surface font-semibold tabular-nums">
                      AL-395
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">South Relief Depot</span>
                    <span className="font-label text-label-md text-light-on-surface font-semibold tabular-nums">
                      30 L
                    </span>
                  </div>
                  <span
                    className="self-start sm:self-auto inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm font-semibold whitespace-nowrap"
                    data-design-text-token="label-sm"
                  >
                    Released
                  </span>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
      <div
        id="mobile-action-sheet"
        className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-light-surface border-t border-light-outline-variant p-md flex flex-col gap-sm"
      >
        <div className="flex items-center justify-between gap-sm">
          <div className="min-w-0">
            <span
              id="sheet-alloc-ref"
              className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
            >
              AL-401 · East Depot · 60 L
            </span>
            <p
              id="sheet-alloc-expiry"
              className="font-body text-body-md text-light-on-surface-variant tabular-nums"
            >
              Hold expires 14:48 IST (22 min left)
            </p>
          </div>
          <span
            id="sheet-alloc-badge"
            className="shrink-0 inline-flex items-center px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold"
          >
            Reserved
          </span>
        </div>
        <div id="sheet-actions-row" className="flex items-center gap-sm">
          <button
            type="button"
            id="sheet-approve-btn"
            className="flex-1 min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Approve
          </button>
          <button
            type="button"
            id="sheet-split-btn"
            className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Split
          </button>
          <button
            type="button"
            id="sheet-release-btn"
            className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-critical font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Release
          </button>
        </div>
      </div>
      <div
        id="release-confirm-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div id="release-confirm-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="release-modal-title"
          className="relative z-10 w-full max-w-[420px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col gap-xs">
            <h2
              id="release-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Release allocation?
            </h2>
            <p
              id="release-modal-body"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              Releasing AL-401 returns 60 L back to East Depot stock.
            </p>
          </div>
          <div className="flex items-center justify-end gap-sm pt-sm">
            <button
              type="button"
              id="release-cancel-btn"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Keep hold
            </button>
            <button
              type="button"
              id="release-confirm-btn"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-critical text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Release 60 L
            </button>
          </div>
        </div>
      </div>
      <div id="mobile-nav-drawer" hidden className="fixed inset-0 z-50 lg:hidden flex">
        <div id="mobile-nav-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <aside
          aria-label="Mobile workspace navigation"
          className="relative z-10 w-[264px] max-w-[85vw] min-h-screen bg-light-surface border-r border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between">
            <span
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              AidNexus
            </span>
            <button
              type="button"
              id="mobile-menu-close"
              aria-label="Close workspace navigation"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <nav aria-label="Mobile workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/command-center"
            >
              Overview
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/operations-map"
            >
              Map
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/review-queue"
            >
              Requests
            </Link>
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/matching-workspace"
            >
              Matching
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/delivery-monitor"
            >
              Dispatch
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/resource-catalog"
            >
              Resources
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/users-and-permissions"
            >
              People
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/shortages-and-analytics"
            >
              Reports
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  )
}
