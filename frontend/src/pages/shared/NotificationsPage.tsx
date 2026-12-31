import { Link } from 'react-router-dom'
import { setup } from './NotificationsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function NotificationsPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Primary navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/citizen-home"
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
          <div className="px-md py-md border-b border-light-outline-variant flex flex-col gap-xs">
            <span
              className="font-label text-label-sm text-light-on-surface-variant"
              data-design-text-token="label-sm"
            >
              Current workspace
            </span>
            <span
              className="font-label text-label-md text-light-on-surface"
              data-design-text-token="label-md"
            >
              Central Yamuna · Coordinator
            </span>
          </div>
          <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/command-center"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                dashboard
              </span>
              <span>Workspace</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/my-requests"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                assignment
              </span>
              <span>Requests</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/allocation-decisions"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Allocations</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/shelter-finder"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                location_on
              </span>
              <span>Shelters</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/screens"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                more_horiz
              </span>
              <span>More</span>
            </Link>
          </nav>
          <div className="p-md border-t border-light-outline-variant">
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Shift handover · IST (24h)
            </p>
          </div>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-lg flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                className="lg:hidden inline-flex items-center gap-xs min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="AidNexus workspace"
                to="/command-center"
              >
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
                <span
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
              <span className="hidden sm:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface">
                <span
                  className="material-symbols-outlined text-body-md text-light-primary"
                  aria-hidden="true"
                >
                  domain
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Central Yamuna · Coordinator
                </span>
              </span>
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <Link
                aria-label="Notifications inbox"
                aria-current="page"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl bg-light-primary-container text-light-on-primary-container rounded-md border border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/notifications"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  notifications
                </span>
              </Link>
              <button
                type="button"
                aria-label="Account: Meera Nair"
                className="inline-flex items-center gap-sm min-h-2xl px-sm sm:px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                  Meera Nair
                </span>
              </button>
            </div>
          </header>
          <main
            id="inbox-main"
            className="flex-1 w-full max-w-7xl mx-auto px-md lg:px-lg py-lg pb-3xl lg:pb-xl flex flex-col gap-lg"
          >
            <div>
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
                to="/command-center"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Central Yamuna workspace</span>
              </Link>
            </div>
            <section
              aria-labelledby="notifications-title"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-md"
            >
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-sm">
                  <h1
                    id="notifications-title"
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    Notifications
                  </h1>
                </div>
                <p
                  id="last-refresh-label"
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                  data-design-text-token="body-md"
                >
                  Personal inbox · Last refreshed 14:20 IST
                </p>
              </div>
              <div className="flex items-center gap-sm">
                <button
                  id="refresh-btn"
                  type="button"
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    refresh
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Refresh
                  </span>
                </button>
              </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <div className="lg:col-span-9 flex flex-col gap-xl">
                <div
                  id="reconnecting-banner"
                  role="status"
                  hidden
                  className="bg-medium-container border border-medium rounded-md px-md py-sm flex flex-wrap items-center justify-between gap-sm text-on-medium-container"
                >
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                      sync_problem
                    </span>
                    <span className="font-body text-body-md tabular-nums" data-design-text-token="body-md">
                      Reconnecting… Last refreshed 14:20 IST.
                    </span>
                  </div>
                  <button
                    id="retry-btn"
                    type="button"
                    className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    Retry
                  </button>
                </div>
                <div
                  id="new-updates-strip"
                  role="status"
                  hidden
                  className="bg-light-primary-container border border-light-primary rounded-md px-md py-sm flex flex-wrap items-center justify-between gap-sm text-light-on-primary-container"
                >
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    New shift updates available
                  </span>
                  <button
                    id="load-updates-btn"
                    type="button"
                    className="inline-flex items-center justify-center min-h-2xl px-md bg-light-primary text-light-on-primary rounded-md font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    Load new updates
                  </button>
                </div>
                <section aria-labelledby="today-heading" className="flex flex-col gap-sm">
                  <h2
                    id="today-heading"
                    className="font-title text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Today
                  </h2>
                  <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
                    <Link
                      id="notif-r104"
                      data-record-row="notif-r104"
                      className="flex items-start gap-md px-md py-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      to="/allocation-decisions"
                    >
                      <span
                        className="w-lg shrink-0 flex items-center justify-center pt-xs text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">inventory_2</span>
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              check_circle
                            </span>
                            Supply change
                          </span>
                        </div>
                        <p
                          className="font-label text-label-lg text-light-on-surface text-pretty"
                          data-design-text-token="label-lg"
                        >
                          Allocation approved for R-104
                        </p>
                        <p
                          className="font-body text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          Drinking water dispatch of 180 litres confirmed for North Relief Point. Open
                          allocation R-104.
                        </p>
                      </div>
                      <time
                        dateTime="14:18"
                        className="shrink-0 text-right font-body text-body-md text-light-on-surface-variant tabular-nums pt-xs"
                        data-design-text-token="body-md"
                      >
                        14:18 IST
                      </time>
                    </Link>
                    <Link
                      id="notif-stock-east"
                      data-record-row="notif-stock-east"
                      className="flex items-start gap-md px-md py-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      to="/shelter-finder"
                    >
                      <span
                        className="w-lg shrink-0 flex items-center justify-center pt-xs text-high"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">local_shipping</span>
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              warning
                            </span>
                            Supply change
                          </span>
                        </div>
                        <p
                          className="font-label text-label-lg text-light-on-surface text-pretty"
                          data-design-text-token="label-lg"
                        >
                          East Yamuna Shelter water reserve adjusted to 140 litres after afternoon
                          distribution of 80 litres to incoming families.
                        </p>
                      </div>
                      <time
                        dateTime="13:52"
                        className="shrink-0 text-right font-body text-body-md text-light-on-surface-variant tabular-nums pt-xs"
                        data-design-text-token="body-md"
                      >
                        13:52 IST
                      </time>
                    </Link>
                    <div className="flex items-start gap-md px-md py-md min-h-2xl">
                      <span
                        className="w-lg shrink-0 flex items-center justify-center pt-xs text-low"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">schedule</span>
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              info
                            </span>
                            Routine update
                          </span>
                        </div>
                        <p
                          className="font-body text-body-lg text-light-on-surface text-pretty"
                          data-design-text-token="body-lg"
                        >
                          Afternoon shift handover note posted for Central Yamuna Sector. All zone radio
                          channels checked.
                        </p>
                      </div>
                      <time
                        dateTime="12:30"
                        className="shrink-0 text-right font-body text-body-md text-light-on-surface-variant tabular-nums pt-xs"
                        data-design-text-token="body-md"
                      >
                        12:30 IST
                      </time>
                    </div>
                  </div>
                </section>
                <section aria-labelledby="earlier-heading" className="flex flex-col gap-sm">
                  <h2
                    id="earlier-heading"
                    className="font-title text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Earlier
                  </h2>
                  <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
                    <Link
                      id="notif-d208"
                      data-record-row="notif-d208"
                      className="flex items-start gap-md px-md py-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      to="/delivery-monitor"
                    >
                      <span
                        className="w-lg shrink-0 flex items-center justify-center pt-xs text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">inventory_2</span>
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              check_circle
                            </span>
                            Supply change
                          </span>
                        </div>
                        <p
                          className="font-label text-label-lg text-light-on-surface text-pretty"
                          data-design-text-token="label-lg"
                        >
                          Dispatch D-208 completed at Central Camp B (45 kg dry rations)
                        </p>
                      </div>
                      <time
                        dateTime="18:10"
                        className="shrink-0 text-right font-body text-body-md text-light-on-surface-variant tabular-nums pt-xs"
                        data-design-text-token="body-md"
                      >
                        18:10 IST
                      </time>
                    </Link>
                    <div className="flex items-start gap-md px-md py-md min-h-2xl">
                      <span
                        className="w-lg shrink-0 flex items-center justify-center pt-xs text-low"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">schedule</span>
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              info
                            </span>
                            Routine update
                          </span>
                        </div>
                        <p
                          className="font-body text-body-lg text-light-on-surface text-pretty"
                          data-design-text-token="body-lg"
                        >
                          Daily inventory snapshot archived for Central Yamuna Sector.
                        </p>
                      </div>
                      <time
                        dateTime="15:05"
                        className="shrink-0 text-right font-body text-body-md text-light-on-surface-variant tabular-nums pt-xs"
                        data-design-text-token="body-md"
                      >
                        15:05 IST
                      </time>
                    </div>
                  </div>
                </section>
                <section
                  id="empty-inbox"
                  hidden
                  className="bg-light-surface border border-light-outline-variant rounded-md p-xl flex flex-col items-center text-center gap-md"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    notifications_off
                  </span>
                  <div className="flex flex-col gap-xs">
                    <h2
                      className="font-title text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      No updates yet
                    </h2>
                    <p
                      className="font-body text-body-lg text-light-on-surface-variant max-w-prose"
                      data-design-text-token="body-lg"
                    >
                      Supply changes and shift handover notes for Central Yamuna Sector will appear here.
                    </p>
                  </div>
                  <button
                    id="empty-refresh-btn"
                    type="button"
                    className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    Refresh
                  </button>
                </section>
              </div>
              <aside className="lg:col-span-3 flex flex-col gap-md">
                <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
                  <h2
                    className="font-title text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Shift scan key
                  </h2>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-lg shrink-0 flex items-center justify-center text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">inventory_2</span>
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Allocation or stock change
                      </span>
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-lg shrink-0 flex items-center justify-center text-high"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">local_shipping</span>
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Reserve adjustment
                      </span>
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-lg shrink-0 flex items-center justify-center text-low"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined">schedule</span>
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Routine handover update
                      </span>
                    </div>
                  </div>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant pt-sm border-t border-light-outline-variant"
                    data-design-text-token="body-md"
                  >
                    Demonstration only · No read receipts are tracked.
                  </p>
                </div>
              </aside>
            </div>
          </main>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-light-surface border-t border-light-outline-variant px-xs py-xs grid grid-cols-5 gap-xs"
        >
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/command-center"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              dashboard
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Workspace
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/my-requests"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              assignment
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Requests
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/allocation-decisions"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              inventory_2
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Allocations
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/shelter-finder"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              location_on
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Shelters
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/screens"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              more_horiz
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              More
            </span>
          </Link>
        </nav>
      </div>
      
    </div>
  )
}
