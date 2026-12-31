import { Link } from 'react-router-dom'
import { setup } from './OutgoingDeliveriesPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function OutgoingDeliveriesPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Provider workspace navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/provider-overview"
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
                NGO Lead
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Provider
            </span>
          </div>
          <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/provider-overview"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                dashboard
              </span>
              <span>Overview</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/register-organization"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                apartment
              </span>
              <span>Organization</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/warehouses"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                warehouse
              </span>
              <span>Warehouses</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/stock-ledger"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Stock</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/fleet"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                local_shipping
              </span>
              <span>Fleet</span>
            </Link>
            <Link
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/allocation-inbox"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                  fact_check
                </span>
                <span>Allocations</span>
              </span>
              <span className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums">
                2
              </span>
            </Link>
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/outgoing-deliveries"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                route
              </span>
              <span>Deliveries</span>
            </Link>
          </nav>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-lg flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button
                type="button"
                id="mobile-menu-btn"
                className="lg:hidden inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="Open workspace navigation"
                aria-expanded="false"
                aria-controls="mobile-drawer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  menu
                </span>
              </button>
              <div className="lg:hidden inline-flex items-center gap-xs">
                <svg
                  width="24"
                  height="24"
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
                <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
                  AidNexus
                </span>
              </div>
              <span className="hidden lg:inline-block font-label text-label-md text-light-on-surface-variant truncate">
                Yamuna Relief Foundation · Yard dispatch
              </span>
            </div>
            <div className="flex items-center gap-sm">
              <Link
                className="inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="View notifications"
                to="/notifications"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  notifications
                </span>
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-sm min-h-2xl px-sm lg:px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="Account menu for Priya Nair"
              >
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  account_circle
                </span>
                <span className="hidden sm:inline">Priya Nair</span>
              </button>
            </div>
          </header>
          <div
            id="mobile-drawer"
            className="lg:hidden fixed inset-0 z-40 bg-light-on-surface/40"
            hidden
            role="dialog"
            aria-modal="true"
            aria-label="Workspace navigation"
          >
            <div className="w-[272px] max-w-[85vw] h-full bg-light-surface border-r border-light-outline-variant flex flex-col">
              <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between">
                <span className="font-headline text-title-lg text-light-on-surface">Workspace</span>
                <button
                  type="button"
                  id="mobile-menu-close"
                  className="inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  aria-label="Close workspace navigation"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav
                aria-label="Mobile workspace sections"
                className="flex-1 p-md flex flex-col gap-xs overflow-y-auto"
              >
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/provider-overview"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    dashboard
                  </span>
                  <span>Overview</span>
                </Link>
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/register-organization"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    apartment
                  </span>
                  <span>Organization</span>
                </Link>
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/warehouses"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    warehouse
                  </span>
                  <span>Warehouses</span>
                </Link>
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/stock-ledger"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    inventory_2
                  </span>
                  <span>Stock</span>
                </Link>
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/fleet"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <span>Fleet</span>
                </Link>
                <Link
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
                  to="/allocation-inbox"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    fact_check
                  </span>
                  <span>Allocations</span>
                </Link>
                <Link
                  aria-current="page"
                  className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                  to="/outgoing-deliveries"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    route
                  </span>
                  <span>Deliveries</span>
                </Link>
              </nav>
            </div>
          </div>
          <main
            id="main-content"
            className="flex-1 w-full max-w-[1208px] px-md lg:px-lg py-lg flex flex-col gap-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface"
                  data-design-text-token="headline-lg"
                >
                  Outgoing deliveries
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Yard dispatch across assigned pickups, active trips, and completed handovers.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-sm">
                <span
                  id="last-refreshed"
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                >
                  Updated 14:24 IST
                </span>
                <button
                  type="button"
                  id="refresh-btn"
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-light-primary"
                    aria-hidden="true"
                  >
                    refresh
                  </span>
                  <span>Refresh</span>
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="flex flex-wrap items-center justify-between gap-sm bg-light-surface border border-light-outline-variant rounded-md p-xs">
                <div
                  className="flex flex-wrap items-center gap-xs"
                  role="tablist"
                  aria-label="Filter deliveries by status or exception"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected="true"
                    data-filter="all"
                    className="filter-tab inline-flex items-center gap-xs min-h-2xl px-md rounded-sm bg-light-primary text-light-on-primary font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>All trips (7)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-filter="assigned"
                    className="filter-tab lg:hidden inline-flex items-center gap-xs min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Assigned (2)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-filter="moving"
                    className="filter-tab lg:hidden inline-flex items-center gap-xs min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Moving (2)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-filter="completed"
                    className="filter-tab lg:hidden inline-flex items-center gap-xs min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Completed (3)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-filter="partial"
                    className="filter-tab inline-flex items-center gap-xs min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-[16px] text-medium" aria-hidden="true">
                      warning
                    </span>
                    <span>Partial exceptions (1)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-filter="failed"
                    className="filter-tab inline-flex items-center gap-xs min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-[16px] text-critical" aria-hidden="true">
                      error
                    </span>
                    <span>Failed exceptions (1)</span>
                  </button>
                </div>
                <div className="hidden sm:flex items-center gap-md px-sm text-label-sm font-label text-light-on-surface-variant">
                  <span className="inline-flex items-center gap-xs">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-light-on-surface-variant"
                    >
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                    <span>Waiting for pickup</span>
                  </span>
                  <span className="inline-flex items-center gap-xs">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-light-primary"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                    <span>On the road</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_316px] gap-lg items-start">
              <div id="dispatch-board" className="grid grid-cols-1 lg:grid-cols-3 gap-md items-start">
                <section
                  aria-labelledby="lane-assigned-heading"
                  data-lane="assigned"
                  className="board-lane bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm"
                >
                  <div className="flex items-center justify-between gap-sm pb-xs border-b border-light-outline-variant">
                    <div className="flex items-center gap-xs">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="text-light-on-surface-variant shrink-0"
                      >
                        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                        <path d="m3.3 7 8.7 5 8.7-5" />
                        <path d="M12 22V12" />
                      </svg>
                      <h2
                        id="lane-assigned-heading"
                        className="font-headline text-label-lg text-light-on-surface"
                      >
                        Assigned
                      </h2>
                    </div>
                    <span className="px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums">
                      2
                    </span>
                  </div>
                  <button
                    type="button"
                    data-trip-id="D-64"
                    data-lane="assigned"
                    data-exception="none"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-64
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                          <path d="m3.3 7 8.7 5 8.7-5" />
                          <path d="M12 22V12" />
                        </svg>
                        <span>Waiting for pickup</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">60 L drinking water</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">DL-01-REL-442</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-61</span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-trip-id="D-65"
                    data-lane="assigned"
                    data-exception="none"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-65
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                          <path d="m3.3 7 8.7 5 8.7-5" />
                          <path d="M12 22V12" />
                        </svg>
                        <span>Waiting for pickup</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">40 blankets</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">UP-14-VAN-09</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-59</span>
                      </div>
                    </div>
                  </button>
                </section>
                <section
                  aria-labelledby="lane-moving-heading"
                  data-lane="moving"
                  className="board-lane bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm"
                >
                  <div className="flex items-center justify-between gap-sm pb-xs border-b border-light-outline-variant">
                    <div className="flex items-center gap-xs">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="text-light-primary shrink-0"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      <h2
                        id="lane-moving-heading"
                        className="font-headline text-label-lg text-light-on-surface"
                      >
                        Moving
                      </h2>
                    </div>
                    <span className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
                      2
                    </span>
                  </div>
                  <button
                    type="button"
                    data-trip-id="D-62"
                    data-lane="moving"
                    data-exception="none"
                    aria-pressed="true"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant border-l-4 border-l-light-primary bg-light-primary-container/35 flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-62
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                        <span>On the road</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">100 L drinking water</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">DEMO-07</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-57</span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-trip-id="D-63"
                    data-lane="moving"
                    data-exception="none"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-63
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                        <span>On the road</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">30 hygiene kits</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">DL-01-REL-442</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-58</span>
                      </div>
                    </div>
                  </button>
                </section>
                <section
                  aria-labelledby="lane-completed-heading"
                  data-lane="completed"
                  className="board-lane bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm"
                >
                  <div className="flex items-center justify-between gap-sm pb-xs border-b border-light-outline-variant">
                    <div className="flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
                        task_alt
                      </span>
                      <h2
                        id="lane-completed-heading"
                        className="font-headline text-label-lg text-light-on-surface"
                      >
                        Completed
                      </h2>
                    </div>
                    <span className="px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums">
                      3
                    </span>
                  </div>
                  <button
                    type="button"
                    data-trip-id="D-61"
                    data-lane="completed"
                    data-exception="partial"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-61
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm whitespace-nowrap">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          warning
                        </span>
                        <span>Partial</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">45 L of 60 L water</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">DEMO-07</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-60</span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-trip-id="D-60"
                    data-lane="completed"
                    data-exception="none"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-60
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          check_circle
                        </span>
                        <span>Delivered</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">80 L drinking water</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">UP-14-VAN-09</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-55</span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-trip-id="D-58"
                    data-lane="completed"
                    data-exception="failed"
                    aria-pressed="false"
                    className="trip-card w-full text-left p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <span className="font-headline text-label-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                        D-58
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm whitespace-nowrap">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          error
                        </span>
                        <span>Failed</span>
                      </span>
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">25 blankets</div>
                    <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label text-light-on-surface-variant tabular-nums">
                      <div className="flex items-center justify-between gap-xs">
                        <span>Vehicle</span>
                        <span className="text-light-on-surface whitespace-nowrap">DL-01-REL-442</span>
                      </div>
                      <div className="flex items-center justify-between gap-xs">
                        <span>Allocation</span>
                        <span className="text-light-on-surface whitespace-nowrap">A-52</span>
                      </div>
                    </div>
                  </button>
                </section>
              </div>
              <aside
                id="trip-detail-panel"
                aria-label="Selected trip details"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md lg:sticky lg:top-[88px] flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Trip detail (read-only)
                    </span>
                    <h2
                      id="detail-ref"
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    >
                      D-62
                    </h2>
                  </div>
                  <span
                    id="detail-status-badge"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                    <span>On the road</span>
                  </span>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">Pickup</span>
                    <span id="detail-pickup" className="font-body text-body-md text-light-on-surface">
                      East Depot · Mayur Vihar Phase 1
                    </span>
                  </div>
                  <div className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Destination
                    </span>
                    <span id="detail-destination" className="font-body text-body-md text-light-on-surface">
                      Yamuna Vihar Sector 4
                    </span>
                  </div>
                  <div className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Latest known state
                    </span>
                    <span id="detail-latest" className="font-body text-body-md text-light-on-surface">
                      Departed East Depot at 13:45 IST · En route via NH-9 corridor
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Available route & last reported position
                  </span>
                  <div className="rounded-md border border-light-outline-variant bg-map-land p-sm flex flex-col gap-sm">
                    <svg
                      viewBox="0 0 260 88"
                      className="w-full h-[88px] rounded-sm border border-light-outline-variant bg-map-land"
                      role="img"
                      aria-label="Static route schematic from pickup to destination"
                    >
                      <rect x="0" y="0" width="260" height="88" fill="#FAFDFE" />
                      <path d="M0 62 Q 110 56, 260 70" stroke="#BFD8E6" strokeWidth="10" fill="none" />
                      <path
                        d="M32 44 L 128 32 L 228 46"
                        stroke="#006F66"
                        strokeWidth="2.5"
                        strokeDasharray="5 4"
                        fill="none"
                      />
                      <circle cx="32" cy="44" r="6" fill="#102D40" />
                      <circle cx="228" cy="46" r="6" fill="#006F66" />
                      <text
                        x="20"
                        y="28"
                        fontFamily="Inter, sans-serif"
                        fontSize="10"
                        fill="#102D40"
                        fontWeight="600"
                      >
                        Pickup
                      </text>
                      <text
                        x="184"
                        y="30"
                        fontFamily="Inter, sans-serif"
                        fontSize="10"
                        fill="#006F66"
                        fontWeight="600"
                      >
                        Drop-off
                      </text>
                    </svg>
                    <div className="flex items-start justify-between gap-sm text-label-sm font-label">
                      <span className="text-light-on-surface-variant">Last reported</span>
                      <span id="detail-position" className="text-light-on-surface text-right tabular-nums">
                        28.6139° N, 77.2775° E · 14:20 IST
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant text-label-sm font-label tabular-nums">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="text-light-on-surface-variant">Vehicle</span>
                    <span id="detail-vehicle" className="text-light-on-surface">
                      DEMO-07
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-sm">
                    <span className="text-light-on-surface-variant">Cargo</span>
                    <span id="detail-cargo" className="text-light-on-surface">
                      100 L drinking water
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-sm">
                    <span className="text-light-on-surface-variant">Originating allocation</span>
                    <span id="detail-allocation" className="text-light-on-surface">
                      A-57
                    </span>
                  </div>
                </div>
                <Link
                  id="detail-allocation-link"
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/allocation-inbox"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-light-primary"
                    aria-hidden="true"
                  >
                    fact_check
                  </span>
                  <span>Return to allocation A-57</span>
                </Link>
              </aside>
            </div>
            <section
              id="empty-filter-variant"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-lg p-xl flex flex-col items-center text-center gap-sm"
              aria-live="polite"
            >
              <span
                className="material-symbols-outlined text-[32px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                local_shipping
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">No trips in this view</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                No outgoing deliveries match the current filter. Clear the filter to view all yard activity.
              </p>
              <button
                type="button"
                id="reset-filter-btn"
                className="mt-sm inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Show all trips
              </button>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
