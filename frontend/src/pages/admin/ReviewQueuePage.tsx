import { Link } from 'react-router-dom'
import { setup } from './ReviewQueuePage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ReviewQueuePage() {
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
              aria-current="page"
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/review-queue"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  inbox
                </span>
                <span>Requests</span>
              </span>
              <span
                id="nav-critical-badge"
                className="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums"
              >
                8
              </span>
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
                  Requests
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Review queue
                </span>
              </div>
            </div>
            <button
              type="button"
              id="mobile-filter-btn"
              className="lg:hidden inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
            >
              <span
                className="material-symbols-outlined text-light-primary"
                style={{ fontSize: '18px' }}
                aria-hidden="true"
              >
                tune
              </span>
              <span>Filters</span>
              <span
                id="mobile-filter-count"
                className="px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm tabular-nums"
              >
                0
              </span>
            </button>
          </header>
          <div id="queue-live-region" className="sr-only" aria-live="polite" aria-atomic="true" />
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-md max-w-[1208px] w-full">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-sm">
              <div>
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Review queue
                </h1>
                <p
                  className="mt-xs font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Verify incoming requests one at a time before matching stock.
                </p>
              </div>
              <div className="flex items-center gap-sm">
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Default order: Urgency (Critical first)
                </span>
              </div>
            </div>
            <section
              aria-label="Queue filters"
              className="hidden lg:flex bg-light-surface border border-light-outline-variant rounded-md p-md items-end justify-between gap-md"
            >
              <div className="flex flex-wrap items-end gap-md">
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="filter-urgency"
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Urgency
                  </label>
                  <select
                    id="filter-urgency"
                    className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md pr-xl focus:border-light-primary focus:ring-light-primary"
                  >
                    <option value="all">All urgencies</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="filter-state"
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    State
                  </label>
                  <select
                    id="filter-state"
                    className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md pr-xl focus:border-light-primary focus:ring-light-primary"
                  >
                    <option value="all">All states</option>
                    <option value="Pending review">Pending review</option>
                    <option value="Needs info">Needs info</option>
                    <option value="Confirmed">Confirmed</option>
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="filter-resource"
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Resource
                  </label>
                  <select
                    id="filter-resource"
                    className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md pr-xl focus:border-light-primary focus:ring-light-primary"
                  >
                    <option value="all">All resources</option>
                    <option value="Rescue boats">Rescue boats</option>
                    <option value="Drinking water">Drinking water</option>
                    <option value="Medical kits">Medical kits</option>
                    <option value="Dry rations">Dry rations</option>
                  </select>
                </div>
                <button
                  type="button"
                  id="clear-filters-btn"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                >
                  Clear filters
                </button>
              </div>
              <div className="flex items-center gap-sm shrink-0">
                <span
                  id="desktop-result-count"
                  className="font-label text-label-md text-light-on-surface tabular-nums"
                  data-design-text-token="label-md"
                >
                  1-25 of 100
                </span>
              </div>
            </section>
            <div className="lg:hidden flex items-center justify-between gap-sm">
              <span
                id="mobile-result-count"
                className="font-label text-label-md text-light-on-surface tabular-nums"
                data-design-text-token="label-md"
              >
                1-25 of 100
              </span>
              <button
                type="button"
                id="mobile-clear-filters-btn"
                hidden
                className="min-h-2xl px-sm rounded-md text-light-primary font-label text-label-md"
              >
                Clear filters
              </button>
            </div>
            <section
              id="queue-loading-skeleton"
              hidden
              aria-label="Loading review queue"
              className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            >
              <div className="p-md border-b border-light-outline-variant flex items-center justify-between">
                <div className="h-4 w-32 rounded bg-light-surface-muted animate-pulse" />
                <div className="h-4 w-20 rounded bg-light-surface-muted animate-pulse" />
              </div>
              <div className="divide-y divide-light-outline-variant">
                <div className="p-md flex items-center gap-md">
                  <div className="h-4 w-16 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-36 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-20 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-24 rounded bg-light-surface-muted animate-pulse ml-auto" />
                </div>
                <div className="p-md flex items-center gap-md">
                  <div className="h-4 w-16 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-40 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-20 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-24 rounded bg-light-surface-muted animate-pulse ml-auto" />
                </div>
                <div className="p-md flex items-center gap-md">
                  <div className="h-4 w-16 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-32 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-20 rounded bg-light-surface-muted animate-pulse" />
                  <div className="h-4 w-24 rounded bg-light-surface-muted animate-pulse ml-auto" />
                </div>
              </div>
            </section>
            <section
              id="queue-error-state"
              hidden
              role="alert"
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-critical" aria-hidden="true">
                  error
                </span>
                <div>
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Could not load the review queue
                  </h2>
                  <p
                    className="mt-xs font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Check your connection and try again. Your filters and page position are saved.
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="retry-queue-btn"
                className="min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold shrink-0"
              >
                Retry
              </button>
            </section>
            <section
              id="queue-empty-state"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-sm"
            >
              <h2
                className="font-headline text-title-lg text-light-on-surface"
                data-design-text-token="title-lg"
              >
                No requests match these filters
              </h2>
              <p
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                Clear one or more filters to return to the full queue.
              </p>
              <button
                type="button"
                id="empty-clear-btn"
                className="mt-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              >
                Clear filters
              </button>
            </section>
            <div id="queue-main-container" className="flex flex-col lg:flex-row gap-lg items-start">
              <div className="hidden lg:block flex-1 min-w-0 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
                <div className="max-h-[560px] overflow-y-auto">
                  <table className="w-full border-collapse text-left">
                    <thead className="sticky top-0 z-10 bg-light-surface border-b border-light-outline-variant">
                      <tr>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface-variant font-semibold w-[96px]"
                        >
                          ID
                        </th>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface-variant font-semibold"
                        >
                          Resource
                        </th>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface-variant font-semibold w-[112px]"
                        >
                          Quantity
                        </th>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface-variant font-semibold w-[96px]"
                        >
                          People
                        </th>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface font-semibold w-[144px]"
                        >
                          <button
                            type="button"
                            id="sort-urgency-btn"
                            className="inline-flex items-center gap-xs min-h-2xl -my-sm text-light-on-surface font-label text-label-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                          >
                            <span>Urgency</span>
                            <span
                              id="sort-urgency-arrow"
                              className="material-symbols-outlined text-light-primary"
                              style={{ fontSize: '16px' }}
                              aria-hidden="true"
                            >
                              arrow_downward
                            </span>
                          </button>
                        </th>
                        <th
                          scope="col"
                          className="px-md py-sm font-label text-label-sm text-light-on-surface-variant font-semibold w-[148px]"
                        >
                          State
                        </th>
                      </tr>
                    </thead>
                    <tbody id="desktop-queue-tbody" className="divide-y divide-light-outline-variant" />
                  </table>
                </div>
                <div className="px-md py-sm border-t border-light-outline-variant bg-light-surface-ground flex items-center justify-between gap-md">
                  <span
                    id="pagination-range-label"
                    className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-sm"
                  >
                    Showing 1-25 of 100
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      id="prev-page-btn"
                      aria-label="Previous page"
                      className="inline-flex items-center justify-center min-w-2xl min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        chevron_left
                      </span>
                    </button>
                    <span
                      id="page-number-label"
                      className="px-sm font-label text-label-sm text-light-on-surface tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      Page 1 of 4
                    </span>
                    <button
                      type="button"
                      id="next-page-btn"
                      aria-label="Next page"
                      className="inline-flex items-center justify-center min-w-2xl min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div id="mobile-queue-cards" className="lg:hidden w-full flex flex-col gap-sm" />
              <aside
                id="inspection-drawer"
                aria-label="Selected request inspection"
                className="w-full lg:w-[340px] shrink-0 bg-light-surface border border-light-outline-variant rounded-md flex flex-col"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span
                      id="inspect-urgency-badge"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '14px' }}
                        aria-hidden="true"
                      >
                        warning
                      </span>
                      <span>Critical</span>
                    </span>
                    <h2
                      id="inspect-id"
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      R-112
                    </h2>
                  </div>
                  <button
                    type="button"
                    id="close-inspect-btn"
                    aria-label="Close request details"
                    className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
                <div className="p-md flex flex-col gap-md">
                  <div>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Requested resource
                    </span>
                    <p
                      id="inspect-resource"
                      className="mt-xs font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Rescue boats
                    </p>
                  </div>
                  <dl className="grid grid-cols-2 gap-md p-md rounded-md bg-light-surface-ground border border-light-outline-variant">
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Quantity
                      </dt>
                      <dd
                        id="inspect-qty"
                        className="mt-xs font-label text-label-lg text-light-on-surface font-semibold tabular-nums"
                        data-design-text-token="label-lg"
                      >
                        2 boats
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        People affected
                      </dt>
                      <dd
                        id="inspect-people"
                        className="mt-xs font-label text-label-lg text-light-on-surface font-semibold tabular-nums"
                        data-design-text-token="label-lg"
                      >
                        140
                      </dd>
                    </div>
                    <div className="col-span-2 pt-sm border-t border-light-outline-variant">
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Sector & state
                      </dt>
                      <dd
                        id="inspect-sector-state"
                        className="mt-xs font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Civil Lines · Pending review
                      </dd>
                    </div>
                  </dl>
                  <p
                    id="inspect-notes"
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Submitted by field volunteer at North Ring Road checkpoint. Water level rising near Yamuna
                    flood plain.
                  </p>
                </div>
                <div className="p-md border-t border-light-outline-variant bg-light-surface-ground flex flex-col gap-sm">
                  <button
                    type="button"
                    id="complete-review-btn"
                    className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-lg"
                  >
                    Complete review
                  </button>
                  <Link
                    className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md inline-flex items-center justify-center"
                    data-design-text-token="label-md"
                    to="/matching-workspace"
                  >
                    Open in Matching
                  </Link>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
      <div id="mobile-filter-sheet" hidden className="fixed inset-0 z-50 lg:hidden flex items-end">
        <div
          id="mobile-filter-backdrop"
          className="fixed inset-0 bg-light-on-surface/40"
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter requests"
          className="relative z-10 w-full bg-light-surface border-t border-light-outline-variant rounded-t-lg p-md flex flex-col gap-md"
        >
          <div className="flex items-center justify-between gap-sm">
            <h2
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Filter requests
            </h2>
            <button
              type="button"
              id="mobile-filter-close"
              aria-label="Close filters"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div className="flex flex-col gap-sm">
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="m-filter-urgency"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Urgency
              </label>
              <select
                id="m-filter-urgency"
                className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md"
              >
                <option value="all">All urgencies</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
              </select>
            </div>
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="m-filter-state"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                State
              </label>
              <select
                id="m-filter-state"
                className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md"
              >
                <option value="all">All states</option>
                <option value="Pending review">Pending review</option>
                <option value="Needs info">Needs info</option>
                <option value="Confirmed">Confirmed</option>
              </select>
            </div>
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="m-filter-resource"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Resource
              </label>
              <select
                id="m-filter-resource"
                className="min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md"
              >
                <option value="all">All resources</option>
                <option value="Rescue boats">Rescue boats</option>
                <option value="Drinking water">Drinking water</option>
                <option value="Medical kits">Medical kits</option>
                <option value="Dry rations">Dry rations</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-sm pt-sm">
            <button
              type="button"
              id="m-filter-reset"
              className="flex-1 min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md"
            >
              Reset
            </button>
            <button
              type="button"
              id="m-filter-apply"
              className="flex-1 min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
      <div id="mobile-nav-drawer" hidden className="fixed inset-0 z-50 lg:hidden flex">
        <div id="mobile-nav-backdrop" className="fixed inset-0 bg-light-on-surface/40" aria-hidden="true" />
        <aside
          aria-label="Mobile workspace navigation"
          className="relative z-10 w-sidebar-w max-w-[85vw] h-full bg-light-surface border-r border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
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
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <nav
            aria-label="Mobile workspace sections"
            className="flex-1 overflow-y-auto p-md flex flex-col gap-xs"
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
