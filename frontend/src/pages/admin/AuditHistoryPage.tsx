import MobileWorkspaceNav from '../../layouts/MobileWorkspaceNav'
import WorkspaceNav from '../../layouts/WorkspaceNav'
import { Link } from 'react-router-dom'
import { setup } from './AuditHistoryPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function AuditHistoryPage() {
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
          <WorkspaceNav />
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
                  Reports
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Audit history
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-surface-muted border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant shrink-0">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }} aria-hidden="true">
                lock
              </span>
              <span>Read-only log</span>
            </span>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1040px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Audit history
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Read-only chronological record of state changes and actor references. Credentials and
                  sensitive payloads are hidden.
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-xs"
                role="group"
                aria-label="Audit lookup state examples"
              >
                <button
                  type="button"
                  data-audit-variant="valid"
                  aria-pressed="true"
                  className="min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  AL-401
                </button>
                <button
                  type="button"
                  data-audit-variant="malformed"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Malformed ID
                </button>
                <button
                  type="button"
                  data-audit-variant="empty"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  No events
                </button>
                <button
                  type="button"
                  data-audit-variant="denied"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Access denied
                </button>
              </div>
            </div>
            <section
              aria-label="Record lookup"
              className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-md"
            >
              <form id="lookup-form" className="flex flex-col sm:flex-row sm:items-end gap-md">
                <div className="flex-1 flex flex-col gap-xs">
                  <label
                    htmlFor="subject-id-input"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Subject ID
                  </label>
                  <input
                    type="text"
                    id="subject-id-input"
                    defaultValue="AL-401"
                    placeholder="e.g. AL-401 or R-104"
                    className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    history
                  </span>
                  <span>View history</span>
                </button>
              </form>
              <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Deep link from record:
                </span>
                <button
                  type="button"
                  data-deeplink="AL-401"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface-ground font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary tabular-nums"
                >
                  Allocation AL-401
                </button>
                <button
                  type="button"
                  data-deeplink="R-104"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface-ground font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary tabular-nums"
                >
                  Request R-104
                </button>
              </div>
            </section>
            <section
              id="state-malformed"
              hidden
              role="alert"
              className="p-lg rounded-lg bg-critical-container border border-critical flex items-start gap-md"
            >
              <span className="material-symbols-outlined text-critical shrink-0 mt-0.5" aria-hidden="true">
                error
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-title-lg text-on-critical-container">
                  Malformed subject ID
                </h2>
                <p className="font-body text-body-md text-on-critical-container">
                  The entered reference is not a valid AidNexus ID. Use a request ID (e.g. R-104), allocation
                  ID (e.g. AL-401), or full UUID.
                </p>
              </div>
            </section>
            <section
              id="state-empty"
              hidden
              role="status"
              className="p-lg rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-md"
            >
              <span
                className="material-symbols-outlined text-light-on-surface-variant shrink-0 mt-0.5"
                aria-hidden="true"
              >
                inbox
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-title-lg text-light-on-surface">No events recorded</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No audit events exist for this subject yet. Returned events will appear here once a state
                  change is logged.
                </p>
              </div>
            </section>
            <section
              id="state-denied"
              hidden
              role="alert"
              className="p-lg rounded-lg bg-high-container border border-high flex items-start gap-md"
            >
              <span className="material-symbols-outlined text-high shrink-0 mt-0.5" aria-hidden="true">
                gpp_maybe
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-title-lg text-on-high-container">Access denied</h2>
                <p className="font-body text-body-md text-on-high-container">
                  Your current workspace role does not have permission to view audit history for this record.
                </p>
              </div>
            </section>
            <section
              id="timeline-container"
              aria-labelledby="subject-heading"
              className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
            >
              <div className="p-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <div className="flex flex-wrap items-center gap-sm">
                    <span
                      id="subject-type-badge"
                      className="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                    >
                      Allocation
                    </span>
                    <h2
                      id="subject-heading"
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    >
                      AL-401
                    </h2>
                  </div>
                  <span
                    id="subject-subtitle"
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    60 L Drinking water · East Depot → R-104 (Civil Lines)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-sm shrink-0">
                  <button
                    type="button"
                    id="copy-ref-btn"
                    className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      content_copy
                    </span>
                    <span id="copy-ref-label">Copy reference</span>
                  </button>
                  <Link
                    id="back-to-record-link"
                    className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    to="/allocation-decisions"
                  >
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      arrow_back
                    </span>
                    <span>Back to record</span>
                  </Link>
                </div>
              </div>
              <ol id="audit-events-list" className="divide-y divide-light-outline-variant">
                <li className="p-md flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-xs sm:gap-lg">
                    <span className="order-2 sm:order-1 sm:w-48 shrink-0 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      26 Dec 2026 · 00:08 IST
                    </span>
                    <div className="order-1 sm:order-2 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Allocation approved
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        Actor: Coordinator (C-102)
                      </span>
                    </div>
                  </div>
                  <details open className="sm:pl-52">
                    <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                      Technical details
                    </summary>
                    <dl className="mt-xs p-md rounded-md bg-light-surface-ground border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-sm">
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Event ID</dt>
                        <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                          evt_9041_a8f2
                        </dd>
                      </div>
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">
                          State transition
                        </dt>
                        <dd className="font-body text-body-md text-light-on-surface">reserved → approved</dd>
                      </div>
                      <div className="sm:col-span-2 flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">
                          Full subject reference
                        </dt>
                        <dd className="font-body text-body-md text-light-on-surface tabular-nums break-all">
                          alloc_8f92c1b0-4e3a-4d1f-9a22-7c81e0a40100
                        </dd>
                      </div>
                    </dl>
                  </details>
                </li>
                <li className="p-md flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-xs sm:gap-lg">
                    <span className="order-2 sm:order-1 sm:w-48 shrink-0 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      25 Dec 2026 · 23:54 IST
                    </span>
                    <div className="order-1 sm:order-2 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Provider accepted allocation
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        Actor: East Depot (ORG-014)
                      </span>
                    </div>
                  </div>
                  <details className="sm:pl-52">
                    <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                      Technical details
                    </summary>
                    <dl className="mt-xs p-md rounded-md bg-light-surface-ground border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-sm">
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Event ID</dt>
                        <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                          evt_9038_c41b
                        </dd>
                      </div>
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Action key</dt>
                        <dd className="font-body text-body-md text-light-on-surface">allocation.accepted</dd>
                      </div>
                    </dl>
                  </details>
                </li>
                <li className="p-md flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-xs sm:gap-lg">
                    <span className="order-2 sm:order-1 sm:w-48 shrink-0 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      25 Dec 2026 · 23:41 IST
                    </span>
                    <div className="order-1 sm:order-2 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Stock reserved from East Depot (60 L)
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        Actor: Coordinator (C-102)
                      </span>
                    </div>
                  </div>
                  <details className="sm:pl-52">
                    <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                      Technical details
                    </summary>
                    <dl className="mt-xs p-md rounded-md bg-light-surface-ground border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-sm">
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Event ID</dt>
                        <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                          evt_9031_b72d
                        </dd>
                      </div>
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Action key</dt>
                        <dd className="font-body text-body-md text-light-on-surface">stock.reserved</dd>
                      </div>
                    </dl>
                  </details>
                </li>
                <li className="p-md flex flex-col gap-sm">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-xs sm:gap-lg">
                    <span className="order-2 sm:order-1 sm:w-48 shrink-0 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      25 Dec 2026 · 23:40 IST
                    </span>
                    <div className="order-1 sm:order-2 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Allocation created for R-104
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        No actor reference
                      </span>
                    </div>
                  </div>
                  <details className="sm:pl-52">
                    <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                      Technical details
                    </summary>
                    <dl className="mt-xs p-md rounded-md bg-light-surface-ground border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-sm">
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Event ID</dt>
                        <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                          evt_9029_91e0
                        </dd>
                      </div>
                      <div className="flex flex-col">
                        <dt className="font-label text-label-sm text-light-on-surface-variant">Action key</dt>
                        <dd className="font-body text-body-md text-light-on-surface">allocation.created</dd>
                      </div>
                    </dl>
                  </details>
                </li>
              </ol>
            </section>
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
          <MobileWorkspaceNav />
        </aside>
      </div>
    </div>
  )
}
