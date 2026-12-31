import { Link } from 'react-router-dom'
import { setup } from './DeliveryMonitorPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function DeliveryMonitorPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/delivery-monitor"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                  Dispatch
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Delivery monitor
                </span>
              </div>
            </div>
            <button
              type="button"
              id="refresh-route-btn"
              className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                refresh
              </span>
              <span>Refresh route</span>
            </button>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Delivery monitor
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Track active trips, distinguish stale GPS positions from delivery exceptions, and inspect
                  related allocations.
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-xs"
                role="group"
                aria-label="Telemetry and route conditions"
              >
                <button
                  type="button"
                  id="toggle-route-unavailable"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Route unavailable
                </button>
                <button
                  type="button"
                  id="toggle-no-recent-pos"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  No recent position
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section
                aria-labelledby="heading-delivery-list"
                className="lg:col-span-4 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
              >
                <div className="p-md border-b border-light-outline-variant flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <h2
                      id="heading-delivery-list"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Deliveries
                    </h2>
                    <span
                      id="delivery-count"
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    >
                      5 trips
                    </span>
                  </div>
                  <div className="relative">
                    <label htmlFor="delivery-search" className="sr-only">
                      Search deliveries by reference, volunteer, or vehicle
                    </label>
                    <span
                      className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      search
                    </span>
                    <input
                      type="search"
                      id="delivery-search"
                      placeholder="Search D-61, volunteer, vehicle..."
                      className="w-full min-h-2xl pl-10 pr-md rounded-md border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                  </div>
                </div>
                <ul
                  id="delivery-list"
                  className="divide-y divide-light-outline-variant"
                  role="listbox"
                  aria-label="Active and recent deliveries"
                >
                  <li>
                    <button
                      type="button"
                      data-delivery-id="D-61"
                      aria-selected="true"
                      className="w-full text-left p-md min-h-2xl bg-light-primary-container/40 hover:bg-light-primary-container/50 flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                          D-61
                        </span>
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                          In transit
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        60 L Drinking water · A-61
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Priya Sharma · DL-01-AN-402
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      data-delivery-id="D-60"
                      aria-selected="false"
                      className="w-full text-left p-md min-h-2xl bg-light-surface hover:bg-light-surface-ground flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                          D-60
                        </span>
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          Delivered · Awaiting receipt
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        40 L Drinking water · A-60
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Vikram Patel · DL-04-AN-118
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      data-delivery-id="D-59"
                      aria-selected="false"
                      className="w-full text-left p-md min-h-2xl bg-light-surface hover:bg-light-surface-ground flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                          D-59
                        </span>
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                          Partial
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        100 L Drinking water · A-59
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Meera Nair · DL-01-AN-409
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      data-delivery-id="D-58"
                      aria-selected="false"
                      className="w-full text-left p-md min-h-2xl bg-light-surface hover:bg-light-surface-ground flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                          D-58
                        </span>
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                          Issued · Reusable
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        12 Tarpaulins · A-58
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Arjun Verma · DL-09-AN-881
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      data-delivery-id="D-57"
                      aria-selected="false"
                      className="w-full text-left p-md min-h-2xl bg-light-surface hover:bg-light-surface-ground flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                          D-57
                        </span>
                        <span className="inline-flex items-center px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm">
                          Failed
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        30 Hygiene kits · A-57
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Rohan Das · DL-02-AN-312
                      </span>
                    </button>
                  </li>
                </ul>
              </section>
              <div className="lg:col-span-8 flex flex-col gap-lg">
                <section
                  aria-labelledby="trip-ref-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="p-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                    <div className="flex flex-wrap items-center gap-sm">
                      <h2
                        id="trip-ref-heading"
                        className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                      >
                        D-61
                      </h2>
                      <span
                        id="trip-status-badge"
                        className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                      >
                        In transit
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-sm">
                      <Link
                        id="inspect-allocation-link"
                        className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        to="/allocation-decisions"
                      >
                        <span
                          className="material-symbols-outlined text-light-on-surface-variant"
                          style={{ fontSize: '18px' }}
                          aria-hidden="true"
                        >
                          open_in_new
                        </span>
                        <span id="inspect-allocation-label">Inspect A-61</span>
                      </Link>
                      <button
                        type="button"
                        id="open-return-confirm-btn"
                        hidden
                        className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-primary bg-light-surface text-light-primary font-label text-label-md hover:bg-light-primary-container/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '18px' }}
                          aria-hidden="true"
                        >
                          assignment_return
                        </span>
                        <span>Record return</span>
                      </button>
                    </div>
                  </div>
                  <div
                    id="exception-failed-banner"
                    hidden
                    role="alert"
                    className="px-md py-md bg-critical-container border-b border-critical flex items-start gap-sm"
                  >
                    <span
                      className="material-symbols-outlined text-critical shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      error
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-on-critical-container">
                        Failed delivery exception
                      </span>
                      <span className="font-body text-body-md text-on-critical-container">
                        Road blocked at Kashmere Gate. Vehicle could not reach destination; stock remains on
                        board for reassignment.
                      </span>
                    </div>
                  </div>
                  <div
                    id="exception-partial-banner"
                    hidden
                    role="status"
                    className="px-md py-md bg-high-container border-b border-high flex items-start gap-sm"
                  >
                    <span className="material-symbols-outlined text-high shrink-0 mt-0.5" aria-hidden="true">
                      warning
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-on-high-container">
                        Partial delivery reported
                      </span>
                      <span className="font-body text-body-md text-on-high-container">
                        70 L reported delivered of 100 L expected. 30 L shortage logged for coordinator
                        follow-up.
                      </span>
                    </div>
                  </div>
                  <div
                    id="no-recent-pos-banner"
                    hidden
                    role="status"
                    className="px-md py-md bg-light-secondary-container border-b border-light-outline-variant flex items-start gap-sm"
                  >
                    <span
                      className="material-symbols-outlined text-light-on-secondary-container shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      location_off
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-secondary-container">
                        No recent position
                      </span>
                      <span className="font-body text-body-md text-light-on-secondary-container">
                        Last GPS fix was at 13:45 IST (51 min ago). Trip has not reported a failure; vehicle
                        may be in a low-signal corridor.
                      </span>
                    </div>
                  </div>
                  <div
                    id="return-confirm-panel"
                    hidden
                    className="p-md bg-light-primary-container/40 border-b border-light-primary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
                  >
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Confirm return of reusable equipment
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Record all 12 Tarpaulins (A-58) as returned to East Depot stock.
                      </span>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <button
                        type="button"
                        id="confirm-return-btn"
                        className="min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        Confirm return
                      </button>
                      <button
                        type="button"
                        id="cancel-return-btn"
                        className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <div className="p-md grid grid-cols-2 sm:grid-cols-4 gap-md border-b border-light-outline-variant">
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Volunteer
                      </span>
                      <span
                        id="meta-volunteer"
                        className="font-label text-label-md text-light-on-surface tabular-nums"
                      >
                        Priya Sharma (V-204)
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">Vehicle</span>
                      <span
                        id="meta-vehicle"
                        className="font-label text-label-md text-light-on-surface tabular-nums"
                      >
                        DL-01-AN-402
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Allocation
                      </span>
                      <span
                        id="meta-allocation"
                        className="font-label text-label-md text-light-on-surface tabular-nums"
                      >
                        A-61 · East Depot
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Last reported GPS
                      </span>
                      <span
                        id="meta-gps"
                        className="font-label text-label-md text-light-on-surface tabular-nums"
                      >
                        14:32 IST (4 min ago)
                      </span>
                    </div>
                  </div>
                  <div className="p-md border-b border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant block mb-sm">
                      Delivery timeline
                    </span>
                    <ol id="step-timeline" className="grid grid-cols-2 sm:grid-cols-5 gap-sm">
                      <li className="p-sm rounded-md bg-light-primary-container/50 border border-light-primary flex items-center gap-xs">
                        <span
                          className="material-symbols-outlined text-light-primary"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-label text-label-sm text-light-on-primary-container">
                          Assigned
                        </span>
                      </li>
                      <li className="p-sm rounded-md bg-light-primary-container/50 border border-light-primary flex items-center gap-xs">
                        <span
                          className="material-symbols-outlined text-light-primary"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-label text-label-sm text-light-on-primary-container">
                          Picked up
                        </span>
                      </li>
                      <li className="p-sm rounded-md bg-light-primary-container border border-light-primary flex items-center gap-xs">
                        <span
                          className="material-symbols-outlined text-light-primary"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          local_shipping
                        </span>
                        <span className="font-label text-label-sm text-light-on-primary-container">
                          In transit
                        </span>
                      </li>
                      <li className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant flex items-center gap-xs">
                        <span
                          className="material-symbols-outlined text-light-on-surface-variant"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          radio_button_unchecked
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Delivered
                        </span>
                      </li>
                      <li className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant flex items-center gap-xs">
                        <span
                          className="material-symbols-outlined text-light-on-surface-variant"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          radio_button_unchecked
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Citizen receipt
                        </span>
                      </li>
                    </ol>
                  </div>
                  <div className="p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                    <div className="flex flex-wrap items-baseline gap-md">
                      <div className="flex flex-col">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Expected
                        </span>
                        <span
                          id="qty-expected"
                          className="font-headline text-title-lg text-light-on-surface tabular-nums"
                        >
                          60 L Drinking water
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Reported
                        </span>
                        <span
                          id="qty-reported"
                          className="font-headline text-title-lg text-light-on-surface-variant tabular-nums"
                        >
                          In transit (0 L yet)
                        </span>
                      </div>
                    </div>
                    <p
                      id="citizen-receipt-note"
                      className="font-body text-body-md text-light-on-surface-variant sm:text-right max-w-xs"
                    >
                      Citizen receipt is confirmed by the resident or shelter lead upon arrival.
                    </p>
                  </div>
                </section>
                <section
                  aria-labelledby="heading-trip-map"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <h2
                        id="heading-trip-map"
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Selected trip route
                      </h2>
                      <span
                        id="route-status-pill"
                        className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums"
                      >
                        East Depot → Civil Lines
                      </span>
                    </div>
                    <span
                      id="map-marker-timestamp-pill"
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    >
                      Marker GPS: 14:32 IST
                    </span>
                  </div>
                  <div
                    id="route-unavailable-banner"
                    hidden
                    role="status"
                    className="px-md py-sm bg-light-surface-muted border-b border-light-outline-variant flex items-center gap-sm"
                  >
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      alt_route
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Route unavailable — road geometry could not be loaded. Last reported vehicle marker
                      remains visible.
                    </span>
                  </div>
                  <div className="relative w-full h-[260px] bg-map-land overflow-hidden">
                    <svg
                      viewBox="0 0 800 260"
                      className="w-full h-full block"
                      role="img"
                      aria-label="Trip map from East Depot to Civil Lines showing vehicle marker and GPS timestamp"
                    >
                      <rect width="800" height="260" fill="#FAFDFE" />
                      <path
                        d="M510 0 C495 80, 525 160, 485 260 L545 260 C585 160, 555 80, 570 0 Z"
                        fill="#BFD8E6"
                      />
                      <path d="M0 130 L800 130" stroke="#D8E5E9" strokeWidth="6" />
                      <path d="M220 0 L220 260" stroke="#D8E5E9" strokeWidth="5" />
                      <path d="M650 0 L650 260" stroke="#D8E5E9" strokeWidth="4" />
                      <path
                        id="svg-route-line"
                        d="M660 185 L520 130 L240 130 L150 75"
                        fill="none"
                        stroke="#006F66"
                        strokeWidth="4"
                        strokeDasharray="8 6"
                        strokeLinecap="round"
                      />
                      <rect x="648" y="173" width="24" height="24" rx="4" fill="#102D40" />
                      <text
                        x="660"
                        y="216"
                        textAnchor="middle"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        East Depot
                      </text>
                      <polygon points="150,58 164,84 136,84" fill="#832600" />
                      <text
                        x="150"
                        y="48"
                        textAnchor="middle"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        Civil Lines (R-104)
                      </text>
                      <g id="svg-vehicle-marker">
                        <circle cx="380" cy="130" r="12" fill="#006F66" stroke="#FFFFFF" strokeWidth="3" />
                        <rect
                          x="400"
                          y="114"
                          width="132"
                          height="30"
                          rx="6"
                          fill="#FFFFFF"
                          stroke="#CEDBDF"
                          strokeWidth="1.5"
                        />
                        <text
                          id="svg-marker-text"
                          x="410"
                          y="133"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="12"
                          fontWeight="600"
                        >
                          GPS 14:32 IST
                        </text>
                      </g>
                    </svg>
                  </div>
                </section>
                <section
                  aria-labelledby="heading-events"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <h2
                      id="heading-events"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Known events
                    </h2>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Latest first
                    </span>
                  </div>
                  <ol id="events-list" className="divide-y divide-light-outline-variant">
                    <li className="px-md py-sm flex items-baseline gap-md">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                        14:32 IST
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Vehicle position reported near Ring Road (4.1 km to Civil Lines).
                      </span>
                    </li>
                    <li className="px-md py-sm flex items-baseline gap-md">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                        14:21 IST
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Departed East Depot Gate 2 with 60 L Drinking water.
                      </span>
                    </li>
                    <li className="px-md py-sm flex items-baseline gap-md">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                        14:15 IST
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Delivery D-61 assigned to Priya Sharma (DL-01-AN-402).
                      </span>
                    </li>
                  </ol>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div id="mobile-drawer" hidden className="fixed inset-0 z-50 lg:hidden flex">
        <div id="mobile-drawer-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <aside
          aria-label="Mobile workspace navigation"
          className="relative z-10 w-sidebar-w max-w-[85vw] bg-light-surface h-full border-r border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between">
            <span className="font-headline text-title-lg text-light-on-surface">AidNexus</span>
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
          <nav
            aria-label="Mobile workspace sections"
            className="flex-1 p-md flex flex-col gap-xs overflow-y-auto"
          >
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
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
