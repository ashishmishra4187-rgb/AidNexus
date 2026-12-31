import MobileWorkspaceNav from '../../layouts/MobileWorkspaceNav'
import WorkspaceNav from '../../layouts/WorkspaceNav'
import { Link } from 'react-router-dom'
import { setup } from './DemandForecastPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function DemandForecastPage() {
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
                  Demand forecast
                </span>
              </div>
            </div>
            <Link
              className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors shrink-0"
              to="/shortages-and-analytics"
            >
              <span>View current shortages</span>
              <span
                className="material-symbols-outlined text-light-on-surface-variant"
                style={{ fontSize: '18px' }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1040px] w-full">
            <div className="flex flex-col gap-xs max-w-prose">
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Demand forecast
              </h1>
              <p
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Review short-horizon demand estimates and how many days of recorded requests support each
                figure.
              </p>
            </div>
            <section
              aria-label="Resource selection"
              className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm flex-1">
                <label
                  htmlFor="forecast-resource-select"
                  className="font-label text-label-md text-light-on-surface shrink-0"
                >
                  Resource
                </label>
                <select
                  id="forecast-resource-select"
                  className="w-full sm:max-w-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <option value="water">Drinking water (L)</option>
                  <option value="ors">ORS oral rehydration (L) — Fallback</option>
                  <option value="hygiene">Hygiene kits (item)</option>
                  <option value="lanterns">Solar lanterns (item) — No data</option>
                </select>
              </div>
              <div
                className="flex flex-wrap items-center gap-xs"
                role="group"
                aria-label="Forecast state examples"
              >
                <button
                  type="button"
                  data-preset="water"
                  aria-pressed="true"
                  className="min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Standard
                </button>
                <button
                  type="button"
                  data-preset="ors"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Fallback
                </button>
                <button
                  type="button"
                  data-preset="lanterns"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Unavailable
                </button>
              </div>
            </section>
            <section
              aria-labelledby="heading-estimated-need"
              className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
            >
              <div className="p-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-start sm:justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2
                    id="heading-estimated-need"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Estimated need
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Based on recorded requests
                  </p>
                </div>
                <span
                  id="fallback-badge"
                  hidden
                  className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm self-start"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }} aria-hidden="true">
                    info
                  </span>
                  <span>Fallback estimate</span>
                </span>
              </div>
              <div className="p-md grid grid-cols-1 lg:grid-cols-12 gap-lg items-start border-b border-light-outline-variant">
                <div className="lg:col-span-6 flex flex-col gap-xs">
                  <span
                    id="forecast-resource-name"
                    className="font-label text-label-md text-light-on-surface-variant"
                  >
                    Drinking water
                  </span>
                  <div className="flex flex-wrap items-baseline gap-md">
                    <span
                      id="forecast-amount"
                      className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                    >
                      480 L
                    </span>
                    <span
                      id="forecast-target-inline"
                      className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    >
                      for 27 Dec 2026
                    </span>
                  </div>
                  <p
                    id="forecast-unavailable-note"
                    hidden
                    className="font-body text-body-md text-light-on-surface-variant pt-xs"
                  >
                    No estimate is shown because zero days of recorded demand exist for this resource.
                  </p>
                </div>
                <div className="lg:col-span-6 flex flex-col gap-xs p-md rounded-md bg-light-surface-ground border border-light-outline-variant">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant">Model used</span>
                    <span
                      id="forecast-model-label"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      7-day moving average
                    </span>
                  </div>
                  <p
                    id="forecast-model-explanation"
                    className="font-body text-body-md text-light-on-surface-variant"
                  >
                    Limited history: calculated from 6 days of recorded requests since operations began. Treat
                    this figure as a short-horizon guide rather than a seasonal baseline.
                  </p>
                  <p
                    id="forecast-fallback-quiet-note"
                    hidden
                    className="font-body text-body-md text-on-high-container pt-xs border-t border-light-outline-variant"
                  >
                    Few days of recorded demand: fewer than 3 active request days were found, so this uses a
                    simple daily average fallback.
                  </p>
                </div>
              </div>
              <dl className="p-md grid grid-cols-2 sm:grid-cols-5 gap-md">
                <div className="flex flex-col gap-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Predicted quantity
                  </dt>
                  <dd id="meta-qty" className="font-label text-label-md text-light-on-surface tabular-nums">
                    480 L
                  </dd>
                </div>
                <div className="flex flex-col gap-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Unit</dt>
                  <dd id="meta-unit" className="font-label text-label-md text-light-on-surface">
                    L (Litres)
                  </dd>
                </div>
                <div className="flex flex-col gap-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Target day</dt>
                  <dd
                    id="meta-target-day"
                    className="font-label text-label-md text-light-on-surface tabular-nums"
                  >
                    27 Dec 2026
                  </dd>
                </div>
                <div className="flex flex-col gap-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Model</dt>
                  <dd id="meta-model" className="font-label text-label-md text-light-on-surface">
                    7-day moving average
                  </dd>
                </div>
                <div className="flex flex-col gap-xs">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Days with demand</dt>
                  <dd id="meta-days" className="font-label text-label-md text-light-on-surface tabular-nums">
                    6 of 7 days
                  </dd>
                </div>
              </dl>
            </section>
            <section
              aria-label="Planning guidance"
              className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-light-on-surface-variant shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  inventory
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Planning reference only — no automatic stock reservation
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    AidNexus never reserves warehouse stock from a forecast. Compare this estimate with
                    verified unmet demand before matching.
                  </span>
                </div>
              </div>
              <Link
                className="inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                to="/shortages-and-analytics"
              >
                <span>Open current shortages</span>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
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
