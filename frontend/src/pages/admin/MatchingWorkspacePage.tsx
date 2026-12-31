import { Link } from 'react-router-dom'
import { setup } from './MatchingWorkspacePage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function MatchingWorkspacePage() {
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
                  Matching workspace
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl pt-lg pb-0 lg:pb-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  id="glance-question"
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight text-balance"
                  data-design-text-token="headline-lg"
                >
                  Can the available depots cover all 100 litres?
                </h1>
                <p
                  id="glance-answer"
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Yes — 60 L East Depot plus 40 L North Depot covers verified request R-104 (Drinking water,
                  High urgency).
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Matching mode"
                className="inline-flex p-xs rounded-md bg-light-surface border border-light-outline-variant self-start shrink-0"
              >
                <button
                  type="button"
                  id="mode-single-btn"
                  role="tab"
                  aria-selected="true"
                  className="min-h-2xl px-md rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Single request
                </button>
                <button
                  type="button"
                  id="mode-batch-btn"
                  role="tab"
                  aria-selected="false"
                  className="min-h-2xl px-md rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Batch by resource
                </button>
              </div>
            </div>
            <div
              id="stale-plan-banner"
              hidden
              role="alert"
              className="p-md rounded-md bg-medium-container border border-light-outline-variant text-on-medium-container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex items-start sm:items-center gap-sm">
                <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                  refresh
                </span>
                <p id="stale-plan-text" className="font-body text-body-md" data-design-text-token="body-md">
                  Preview changed or depot stock updated. Run Preview plan for a fresh review before
                  reserving.
                </p>
              </div>
              <button
                type="button"
                id="refresh-plan-btn"
                className="shrink-0 inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Refresh plan
              </button>
            </div>
            <div
              id="reserved-banner"
              hidden
              role="status"
              className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p
                  id="reserved-banner-text"
                  className="font-body text-body-md"
                  data-design-text-token="body-md"
                >
                  Reserved 100 L for R-104 (60 L East Depot + 40 L North Depot).
                </p>
              </div>
              <button
                type="button"
                id="dismiss-reserved-btn"
                aria-label="Dismiss reservation confirmation"
                className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-on-success-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <section
              aria-label="Planned quantity coverage"
              className="bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm flex-wrap">
                  <span
                    id="target-badge"
                    className="px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold tabular-nums"
                    data-design-text-token="label-sm"
                  >
                    R-104 · 100 L needed
                  </span>
                  <span
                    id="strategy-note"
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Nearest eligible depots ordered by straight-line distance
                  </span>
                </div>
                <span
                  id="coverage-summary"
                  className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                  data-design-text-token="label-md"
                >
                  100 L planned · 0 L shortage
                </span>
              </div>
              <div
                id="quantity-strip"
                className="w-full h-8 rounded-sm border border-light-outline-variant overflow-hidden flex bg-light-surface-ground"
                role="img"
                aria-label="Quantity coverage strip: 60 L East Depot and 40 L North Depot"
              >
                <div
                  id="strip-seg-1"
                  style={{ width: '60%' }}
                  className="h-full bg-light-primary text-light-on-primary flex items-center justify-center px-sm font-label text-label-sm font-semibold tabular-nums whitespace-nowrap overflow-hidden"
                >
                  60
                </div>
                <div
                  id="strip-seg-2"
                  style={{ width: '40%' }}
                  className="h-full bg-light-secondary text-light-on-secondary border-l border-light-surface flex items-center justify-center px-sm font-label text-label-sm font-semibold tabular-nums whitespace-nowrap overflow-hidden"
                >
                  40
                </div>
                <div
                  id="strip-seg-gap"
                  hidden
                  style={{ width: '20%' }}
                  className="h-full hatched-gap border-l border-light-outline-variant text-on-critical-container flex items-center justify-center px-sm font-label text-label-sm font-semibold tabular-nums whitespace-nowrap overflow-hidden"
                >
                  20 unmet
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-sm font-label text-label-sm text-light-on-surface-variant tabular-nums">
                <div className="flex flex-wrap items-center gap-md">
                  <span className="inline-flex items-center gap-xs">
                    <span className="w-3 h-3 rounded-sm bg-light-primary inline-block" aria-hidden="true" />
                    <span id="legend-seg-1">60 L East Depot</span>
                  </span>
                  <span className="inline-flex items-center gap-xs">
                    <span className="w-3 h-3 rounded-sm bg-light-secondary inline-block" aria-hidden="true" />
                    <span id="legend-seg-2">40 L North Depot</span>
                  </span>
                  <span
                    id="legend-gap-item"
                    hidden
                    className="inline-flex items-center gap-xs text-critical font-semibold"
                  >
                    <span
                      className="w-3 h-3 rounded-sm hatched-gap border border-light-outline-variant inline-block"
                      aria-hidden="true"
                    />
                    <span id="legend-gap-text">20 L unmet</span>
                  </span>
                </div>
                <span>Straight-line km</span>
              </div>
            </section>
            <section
              aria-label="Warehouse proposals"
              className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                <div className="flex items-center gap-sm flex-wrap">
                  <span
                    id="result-status-badge"
                    className="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold"
                    data-design-text-token="label-sm"
                  >
                    Preview
                  </span>
                  <span
                    id="preview-disclaimer"
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Preview only. Stock is unchanged.
                  </span>
                </div>
                <div
                  id="batch-info-pill"
                  hidden
                  className="font-label text-label-sm text-light-primary font-semibold"
                >
                  Batch optimization: 3 verified water requests (180 L total)
                </div>
              </div>
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-ground">
                      <th
                        scope="col"
                        className="py-sm px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                      >
                        Warehouse
                      </th>
                      <th
                        scope="col"
                        className="py-sm px-md font-label text-label-sm text-light-on-surface-variant font-semibold text-right"
                      >
                        Planned amount
                      </th>
                      <th
                        scope="col"
                        className="py-sm px-md font-label text-label-sm text-light-on-surface-variant font-semibold text-right"
                      >
                        Eligible stock
                      </th>
                      <th
                        scope="col"
                        className="py-sm px-md font-label text-label-sm text-light-on-surface-variant font-semibold text-right"
                      >
                        Straight-line distance
                      </th>
                    </tr>
                  </thead>
                  <tbody id="proposals-tbody" className="divide-y divide-light-outline-variant" />
                </table>
              </div>
              <div id="proposals-mobile-cards" className="sm:hidden divide-y divide-light-outline-variant" />
              <div className="hidden sm:flex px-md py-md border-t border-light-outline-variant bg-light-surface-ground items-center justify-between gap-md">
                <div className="flex items-center gap-sm">
                  <button
                    type="button"
                    id="simulate-shortage-btn"
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Test 80 L stock
                  </button>
                </div>
                <div className="flex items-center gap-sm">
                  <button
                    type="button"
                    id="preview-plan-btn"
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Preview plan
                  </button>
                  <button
                    type="button"
                    id="reserve-stock-btn"
                    className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Reserve 100 L
                  </button>
                </div>
              </div>
            </section>
            <div className="sm:hidden sticky bottom-0 z-20 -mx-md px-md py-md bg-light-surface border-t border-light-outline-variant flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-sm">
                <span
                  id="mobile-summary-label"
                  className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                >
                  100 L planned (60 + 40)
                </span>
                <span
                  id="mobile-shortage-label"
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                >
                  0 L shortage
                </span>
              </div>
              <div className="flex items-center gap-sm">
                <button
                  type="button"
                  id="mobile-preview-btn"
                  className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Preview plan
                </button>
                <button
                  type="button"
                  id="mobile-reserve-btn"
                  className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Reserve 100 L
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div
        id="reserve-confirm-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div id="reserve-confirm-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          className="relative z-10 w-full max-w-[440px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col gap-xs">
            <h2
              id="reserve-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Confirm stock reservation
            </h2>
            <p
              id="reserve-modal-body"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              Reserving 100 L holds stock for R-104 until dispatch is assigned.
            </p>
          </div>
          <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs tabular-nums">
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">East Depot</span>
              <span
                id="modal-depot-1"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                60 L
              </span>
            </div>
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">North Depot</span>
              <span
                id="modal-depot-2"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                40 L
              </span>
            </div>
            <div className="pt-xs border-t border-light-outline-variant flex items-center justify-between gap-sm">
              <span className="font-label text-label-md text-light-on-surface font-semibold">
                Total reserved
              </span>
              <span id="modal-total" className="font-label text-label-md text-light-primary font-semibold">
                100 L
              </span>
            </div>
          </div>
          <div className="flex items-center justify-end gap-sm pt-sm">
            <button
              type="button"
              id="reserve-cancel-btn"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Go back
            </button>
            <button
              type="button"
              id="reserve-confirm-btn"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Reserve 100 L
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
