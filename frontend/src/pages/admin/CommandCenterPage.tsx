import { Link } from 'react-router-dom'
import { setup } from './CommandCenterPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function CommandCenterPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/command-center"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                dashboard
              </span>
              <span>Overview</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/operations-map"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                map
              </span>
              <span>Map</span>
            </Link>
            <Link
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/review-queue"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                  inbox
                </span>
                <span>Requests</span>
              </span>
              <span className="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums">
                8
              </span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                compare_arrows
              </span>
              <span>Matching</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/delivery-monitor"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                local_shipping
              </span>
              <span>Dispatch</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/resource-catalog"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Resources</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/users-and-permissions"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                groups
              </span>
              <span>People</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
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
                  Command center
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant tabular-nums truncate"
                  data-design-text-token="body-md"
                >
                  Shift 12:00 – 20:00 IST
                </span>
              </div>
            </div>
            <div className="flex items-center gap-md shrink-0">
              <div className="hidden sm:flex items-center gap-xs text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-light-primary"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span
                  id="last-updated-label"
                  className="font-label text-label-sm tabular-nums"
                  data-design-text-token="label-sm"
                >
                  Last updated 14:32 IST
                </span>
              </div>
              <button
                type="button"
                id="refresh-btn"
                className="inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                data-design-text-token="label-md"
              >
                <span
                  className="material-symbols-outlined text-light-on-surface-variant"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  refresh
                </span>
                <span>Refresh</span>
              </button>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-sm">
              <div>
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Delhi flood exercise
                </h1>
                <p
                  className="mt-xs font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Active sector overview, critical triage queue, and supply shortfalls.
                </p>
              </div>
              <span
                id="mobile-last-updated"
                className="sm:hidden font-label text-label-sm text-light-on-surface-variant tabular-nums"
                data-design-text-token="label-sm"
              >
                Last updated 14:32 IST
              </span>
            </div>
            <div
              id="stale-data-banner"
              role="status"
              hidden
              className="p-md rounded-md bg-medium-container border border-light-outline-variant flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm text-on-medium-container">
                <span className="material-symbols-outlined" aria-hidden="true">
                  warning
                </span>
                <p className="font-body text-body-md" data-design-text-token="body-md">
                  Showing data from <span className="font-semibold tabular-nums">14:12 IST</span> — live
                  updates paused.
                </p>
              </div>
              <button
                type="button"
                className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                Retry
              </button>
            </div>
            <section
              aria-label="Request summary counters"
              className="bg-light-surface border border-light-outline-variant rounded-md px-md lg:px-lg py-sm"
            >
              <div id="metrics-live" className="flex flex-wrap items-baseline gap-x-lg gap-y-sm">
                <button
                  type="button"
                  data-filter="all"
                  className="metric-filter-btn group inline-flex items-baseline gap-sm min-h-2xl py-xs rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="font-headline text-headline-lg text-light-on-surface tabular-nums group-hover:text-light-primary transition-colors"
                    data-design-text-token="headline-lg"
                  >
                    100
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant group-hover:text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    total requests
                  </span>
                </button>
                <span
                  className="hidden sm:inline-block w-px h-5 bg-light-outline-variant self-center"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  data-filter="confirmed"
                  className="metric-filter-btn group inline-flex items-baseline gap-sm min-h-2xl py-xs rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="font-headline text-headline-lg text-light-primary tabular-nums"
                    data-design-text-token="headline-lg"
                  >
                    32
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant group-hover:text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    confirmed
                  </span>
                </button>
                <span
                  className="hidden sm:inline-block w-px h-5 bg-light-outline-variant self-center"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  data-filter="critical"
                  className="metric-filter-btn group inline-flex items-baseline gap-sm min-h-2xl py-xs rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="font-headline text-headline-lg text-critical tabular-nums"
                    data-design-text-token="headline-lg"
                  >
                    8
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant group-hover:text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    open critical
                  </span>
                </button>
              </div>
              <div
                id="metrics-unavailable"
                hidden
                className="flex flex-wrap items-baseline gap-x-lg gap-y-sm"
              >
                <div className="inline-flex items-baseline gap-sm min-h-2xl py-xs">
                  <span
                    className="font-headline text-headline-lg text-light-on-surface-variant tabular-nums"
                    data-design-text-token="headline-lg"
                  >
                    —
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant"
                    data-design-text-token="label-md"
                  >
                    total requests
                  </span>
                </div>
                <span
                  className="hidden sm:inline-block w-px h-5 bg-light-outline-variant self-center"
                  aria-hidden="true"
                />
                <div className="inline-flex items-baseline gap-sm min-h-2xl py-xs">
                  <span
                    className="font-headline text-headline-lg text-light-on-surface-variant tabular-nums"
                    data-design-text-token="headline-lg"
                  >
                    —
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant"
                    data-design-text-token="label-md"
                  >
                    confirmed
                  </span>
                </div>
                <span
                  className="hidden sm:inline-block w-px h-5 bg-light-outline-variant self-center"
                  aria-hidden="true"
                />
                <div className="inline-flex items-baseline gap-sm min-h-2xl py-xs">
                  <span
                    className="font-headline text-headline-lg text-light-on-surface-variant tabular-nums"
                    data-design-text-token="headline-lg"
                  >
                    —
                  </span>
                  <span
                    className="font-label text-label-md text-light-on-surface-variant"
                    data-design-text-token="label-md"
                  >
                    open critical
                  </span>
                </div>
              </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
              <section
                aria-label="Critical review queue"
                className="lg:col-span-4 order-1 lg:order-2 bg-light-surface border border-light-outline-variant rounded-md flex flex-col justify-between"
              >
                <div>
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Critical review queue
                    </h2>
                    <span
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      8 open
                    </span>
                  </div>
                  <div
                    id="critical-queue-list"
                    role="radiogroup"
                    aria-label="Open urgent requests"
                    className="divide-y divide-light-outline-variant"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked="true"
                      data-request-id="R-112"
                      className="queue-row w-full text-left px-md py-md min-h-2xl bg-light-primary-container border-l-4 border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary transition-colors"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-xs font-label text-label-sm text-critical font-semibold"
                          data-design-text-token="label-sm"
                        >
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            error
                          </span>
                          Critical / Rescue boats / Civil Lines
                        </span>
                      </div>
                      <div className="mt-xs flex items-center justify-between gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums font-semibold"
                          data-design-text-token="label-md"
                        >
                          R-112
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          140 people affected
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-request-id="R-109"
                      className="queue-row w-full text-left px-md py-md min-h-2xl bg-light-surface hover:bg-light-surface-ground border-l-4 border-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary transition-colors"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-xs font-label text-label-sm text-critical font-semibold"
                          data-design-text-token="label-sm"
                        >
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            error
                          </span>
                          Critical / Drinking water / Yamuna Bank
                        </span>
                      </div>
                      <div className="mt-xs flex items-center justify-between gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums font-semibold"
                          data-design-text-token="label-md"
                        >
                          R-109
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          320 people affected
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-request-id="R-115"
                      className="queue-row w-full text-left px-md py-md min-h-2xl bg-light-surface hover:bg-light-surface-ground border-l-4 border-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary transition-colors"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-xs font-label text-label-sm text-critical font-semibold"
                          data-design-text-token="label-sm"
                        >
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            error
                          </span>
                          Critical / Medical kits / Kashmere Gate
                        </span>
                      </div>
                      <div className="mt-xs flex items-center justify-between gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums font-semibold"
                          data-design-text-token="label-md"
                        >
                          R-115
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          85 people affected
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-request-id="R-118"
                      className="queue-row w-full text-left px-md py-md min-h-2xl bg-light-surface hover:bg-light-surface-ground border-l-4 border-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary transition-colors"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-xs font-label text-label-sm text-high font-semibold"
                          data-design-text-token="label-sm"
                        >
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            priority_high
                          </span>
                          High / Dry rations / Mayur Vihar
                        </span>
                      </div>
                      <div className="mt-xs flex items-center justify-between gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums font-semibold"
                          data-design-text-token="label-md"
                        >
                          R-118
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          210 people affected
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
                <div className="p-md border-t border-light-outline-variant bg-light-surface-ground flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Selected for triage
                    </span>
                    <span
                      id="selected-queue-ref"
                      className="font-label text-label-sm text-light-on-surface font-semibold tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      R-112 — Civil Lines
                    </span>
                  </div>
                  <button
                    type="button"
                    id="review-next-btn"
                    className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity"
                    data-design-text-token="label-lg"
                  >
                    Review next request
                  </button>
                </div>
              </section>
              <section
                id="incident-map"
                aria-label="Delhi flood incident map"
                className="lg:col-span-8 order-3 lg:order-1 bg-light-surface border border-light-outline-variant rounded-md flex flex-col overflow-hidden"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Incident map
                    </h2>
                    <span
                      id="map-zoom-label"
                      className="px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      100%
                    </span>
                  </div>
                  <div className="flex items-center gap-xs" role="group" aria-label="Map zoom controls">
                    <button
                      type="button"
                      id="zoom-out-btn"
                      aria-label="Zoom out map"
                      className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <button
                      type="button"
                      id="zoom-in-btn"
                      aria-label="Zoom in map"
                      className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        add
                      </span>
                    </button>
                    <button
                      type="button"
                      id="zoom-reset-btn"
                      className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <div className="relative w-full h-[260px] lg:h-[420px] bg-map-land overflow-hidden">
                  <svg
                    id="delhi-map-svg"
                    viewBox="0 0 800 420"
                    className="w-full h-full select-none"
                    role="img"
                    aria-label="Map of Delhi flood sectors with active request pins"
                  >
                    <g
                      id="map-viewport-group"
                      transform="translate(0, 0) scale(1)"
                      style={{ transformOrigin: '400px 210px', transition: 'transform 150ms ease-out' }}
                    >
                      <rect x="-100" y="-100" width="1000" height="620" fill="#FAFDFE" />
                      <g stroke="#D8E5E9" strokeWidth="2" fill="none">
                        <path d="M40 90 L760 90" />
                        <path d="M40 190 L760 190" />
                        <path d="M40 300 L760 300" />
                        <path d="M160 20 L160 400" />
                        <path d="M310 20 L310 400" />
                        <path d="M620 20 L620 400" />
                        <path d="M160 90 L310 190 L460 240 L620 300" />
                      </g>
                      <path
                        d="M460 -20 C445 80, 495 140, 470 220 C445 300, 505 350, 485 440"
                        stroke="#BFD8E6"
                        strokeWidth="38"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <text
                        x="190"
                        y="75"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        Civil Lines
                      </text>
                      <text
                        x="275"
                        y="165"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        Kashmere Gate
                      </text>
                      <text
                        x="515"
                        y="210"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        Yamuna Bank
                      </text>
                      <text
                        x="580"
                        y="330"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                      >
                        Mayur Vihar
                      </text>
                      <g transform="translate(625, 120)">
                        <rect
                          x="-10"
                          y="-10"
                          width="20"
                          height="20"
                          rx="4"
                          fill="#E6F2FF"
                          stroke="#102D40"
                          strokeWidth="1.5"
                        />
                        <text
                          x="16"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          East Depot
                        </text>
                      </g>
                      <g
                        className="map-pin cursor-pointer"
                        data-request-id="R-112"
                        transform="translate(235, 110)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-112, Civil Lines, Critical rescue boats"
                      >
                        <circle
                          className="pin-halo"
                          cx="0"
                          cy="0"
                          r="20"
                          fill="#FFEDEA"
                          stroke="#8E1214"
                          strokeWidth="2.5"
                        />
                        <circle className="pin-dot" cx="0" cy="0" r="9" fill="#8E1214" />
                        <rect x="16" y="-13" width="112" height="26" rx="6" fill="#102D40" />
                        <text
                          x="24"
                          y="4"
                          fill="#FFFFFF"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-112 · Civil Lines
                        </text>
                      </g>
                      <g
                        className="map-pin cursor-pointer"
                        data-request-id="R-109"
                        transform="translate(490, 235)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-109, Yamuna Bank, Critical drinking water"
                      >
                        <circle
                          className="pin-halo"
                          cx="0"
                          cy="0"
                          r="14"
                          fill="#FFEDEA"
                          stroke="#8E1214"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                        <circle className="pin-dot" cx="0" cy="0" r="8" fill="#8E1214" />
                        <rect x="14" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="21"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-109
                        </text>
                      </g>
                      <g
                        className="map-pin cursor-pointer"
                        data-request-id="R-115"
                        transform="translate(310, 190)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-115, Kashmere Gate, Critical medical kits"
                      >
                        <circle
                          className="pin-halo"
                          cx="0"
                          cy="0"
                          r="14"
                          fill="#FFEDEA"
                          stroke="#8E1214"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                        <circle className="pin-dot" cx="0" cy="0" r="8" fill="#8E1214" />
                        <rect x="14" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="21"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-115
                        </text>
                      </g>
                      <g
                        className="map-pin cursor-pointer"
                        data-request-id="R-118"
                        transform="translate(605, 295)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-118, Mayur Vihar, High dry rations"
                      >
                        <circle
                          className="pin-halo"
                          cx="0"
                          cy="0"
                          r="14"
                          fill="#FFEDE8"
                          stroke="#832600"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                        <circle className="pin-dot" cx="0" cy="0" r="8" fill="#832600" />
                        <rect x="14" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="21"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-118
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
                <div className="px-md py-sm border-t border-light-outline-variant bg-light-surface-ground flex flex-wrap items-center justify-between gap-sm">
                  <div className="flex flex-wrap items-center gap-md">
                    <span
                      className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-critical inline-block"
                        aria-hidden="true"
                      />
                      Critical
                    </span>
                    <span
                      className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-high inline-block" aria-hidden="true" />
                      High
                    </span>
                    <span
                      className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-sm bg-light-secondary-container border border-light-on-surface inline-block"
                        aria-hidden="true"
                      />
                      Depot
                    </span>
                  </div>
                  <span
                    id="map-selected-caption"
                    className="font-label text-label-sm text-light-on-surface tabular-nums"
                    data-design-text-token="label-sm"
                  >
                    Highlighted: R-112 (Civil Lines)
                  </span>
                </div>
              </section>
              <section
                aria-label="Resource shortages"
                className="lg:col-span-12 order-2 lg:order-3 bg-light-surface border border-light-outline-variant rounded-md"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                  <div>
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Shortages
                    </h2>
                    <p
                      className="mt-xs font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Confirmed demand exceeding current pledged warehouse stock.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-sm">
                    <Link
                      className="inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
                      data-design-text-token="label-md"
                      to="/matching-workspace"
                    >
                      <span
                        className="material-symbols-outlined text-light-primary"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        compare_arrows
                      </span>
                      <span>Open Matching</span>
                    </Link>
                    <Link
                      className="inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
                      data-design-text-token="label-md"
                      to="/delivery-monitor"
                    >
                      <span
                        className="material-symbols-outlined text-light-primary"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        local_shipping
                      </span>
                      <span>Open Dispatch</span>
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant">
                  <div className="p-md flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Rescue boats
                      </span>
                      <span
                        className="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums"
                        data-design-text-token="label-sm"
                      >
                        3 short
                      </span>
                    </div>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      4 needed · 1 available at North Staging
                    </p>
                  </div>
                  <div className="p-md flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Drinking water
                      </span>
                      <span
                        className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums"
                        data-design-text-token="label-sm"
                      >
                        800 L short
                      </span>
                    </div>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      2,400 L needed · 1,600 L available
                    </p>
                  </div>
                  <div className="p-md flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Medical kits
                      </span>
                      <span
                        className="px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm tabular-nums"
                        data-design-text-token="label-sm"
                      >
                        18 short
                      </span>
                    </div>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      60 kits needed · 42 available
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
      <div
        id="filtered-list-backdrop"
        hidden
        className="fixed inset-0 z-40 bg-light-on-surface/40 flex justify-end"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="filtered-drawer-title"
          className="w-full max-w-md h-full bg-light-surface border-l border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <h2
              id="filtered-drawer-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Filtered requests
            </h2>
            <button
              type="button"
              id="filtered-drawer-close"
              aria-label="Close filtered list"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div id="filtered-drawer-body" className="flex-1 overflow-y-auto p-md flex flex-col gap-sm" />
          <div className="p-md border-t border-light-outline-variant bg-light-surface-ground flex items-center justify-between gap-sm">
            <Link
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              Go to Matching
            </Link>
            <button
              type="button"
              id="filtered-drawer-done"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold"
              data-design-text-token="label-md"
            >
              Done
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
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
