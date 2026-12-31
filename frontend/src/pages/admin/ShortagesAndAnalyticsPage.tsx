import MobileWorkspaceNav from '../../layouts/MobileWorkspaceNav'
import WorkspaceNav from '../../layouts/WorkspaceNav'
import { Link } from 'react-router-dom'
import { setup } from './ShortagesAndAnalyticsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ShortagesAndAnalyticsPage() {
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
                  Shortages and analytics
                </span>
              </div>
            </div>
            <Link
              className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity shrink-0"
              to="/matching-workspace"
            >
              <span>Open matching workspace</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Shortages and analytics
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Unmet demand by resource and comparable unit, confirmed delivery share, and verified request
                  locations.
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-xs"
                role="group"
                aria-label="Report sample state"
              >
                <button
                  type="button"
                  data-report-state="standard"
                  aria-pressed="true"
                  className="min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Active shift (100 total)
                </button>
                <button
                  type="button"
                  data-report-state="no-denominator"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  No denominator
                </button>
              </div>
            </div>
            <section
              aria-label="Summary metrics"
              className="order-2 lg:order-1 grid grid-cols-1 md:grid-cols-3 gap-md"
            >
              <div className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Total requests
                  </span>
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm">
                    All categories
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span
                    id="kpi-total-requests"
                    className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                  >
                    100
                  </span>
                  <span
                    id="kpi-total-fraction"
                    className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                  >
                    32 confirmed · 68 open or in progress
                  </span>
                </div>
                <p className="font-label text-label-sm text-light-on-surface-variant pt-xs border-t border-light-outline-variant">
                  Includes all verified and awaiting requests in the current 24-hour window.
                </p>
              </div>
              <div className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-sm relative">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Confirmed share
                  </span>
                  <button
                    type="button"
                    id="formula-tooltip-btn"
                    aria-label="Show confirmed share formula"
                    aria-expanded="false"
                    aria-controls="formula-tooltip-box"
                    className="inline-flex items-center justify-center min-w-2xl min-h-2xl -mr-sm -my-sm rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '20px' }}
                      aria-hidden="true"
                    >
                      info
                    </span>
                  </button>
                </div>
                <div
                  id="formula-tooltip-box"
                  hidden
                  role="tooltip"
                  className="p-sm rounded-md bg-light-secondary text-light-on-secondary font-body text-body-md"
                >
                  Formula: confirmed ÷ total requests. With 0 total requests, share is shown as Unavailable.
                </div>
                <div className="flex flex-col gap-xs">
                  <span
                    id="kpi-confirmed-pct"
                    className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                  >
                    32%
                  </span>
                  <span
                    id="kpi-confirmed-fraction"
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                  >
                    32 out of 100
                  </span>
                </div>
                <p className="font-label text-label-sm text-light-on-surface-variant pt-xs border-t border-light-outline-variant">
                  Share of requests with citizen or shelter receipt confirmed.
                </p>
              </div>
              <div className="p-md rounded-lg bg-light-surface border border-critical flex flex-col justify-between gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-md text-critical">Open critical requests</span>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '14px' }}
                      aria-hidden="true"
                    >
                      warning
                    </span>
                    <span>Critical</span>
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span
                    id="kpi-critical-count"
                    className="font-headline text-headline-lg text-critical tabular-nums"
                  >
                    8
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Tracked separately
                  </span>
                </div>
                <p className="font-label text-label-sm text-light-on-surface-variant pt-xs border-t border-light-outline-variant">
                  Kept separate because critical requests can overlap with water, shelter, or kit categories.
                </p>
              </div>
            </section>
            <section
              aria-label="Resource filter"
              className="order-3 lg:order-2 p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex flex-wrap items-center gap-sm">
                <label htmlFor="resource-filter" className="font-label text-label-md text-light-on-surface">
                  Filter by resource:
                </label>
                <select
                  id="resource-filter"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <option value="all">All resources (5)</option>
                  <option value="litres">Litres only (Water & ORS)</option>
                  <option value="items">Individual items only (Kits, Tarpaulins, Blankets)</option>
                </select>
              </div>
              <p id="filter-scope-note" className="font-label text-label-sm text-light-on-surface-variant">
                Affects: Unmet amounts table and unit bar charts below. Summary KPIs above always show all
                requests.
              </p>
            </section>
            <section
              aria-labelledby="heading-unmet-table"
              className="order-1 lg:order-3 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2
                    id="heading-unmet-table"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Unmet amounts by resource and unit
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Sorted by largest unresolved shortage first. Each row shows verified demand minus
                    allocated stock.
                  </span>
                </div>
                <Link
                  className="font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                  to="/matching-workspace"
                >
                  Resolve in Matching →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-ground">
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant"
                      >
                        <button
                          type="button"
                          data-sort="resource"
                          className="inline-flex items-center gap-xs min-h-2xl font-label text-label-sm text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span>Resource</span>
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            unfold_more
                          </span>
                        </button>
                      </th>
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant"
                      >
                        Unit
                      </th>
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant text-right"
                      >
                        Requested
                      </th>
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant text-right"
                      >
                        Allocated
                      </th>
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant text-right"
                      >
                        <button
                          type="button"
                          data-sort="unmet"
                          className="inline-flex items-center gap-xs min-h-2xl font-label text-label-sm text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <span>Unmet amount</span>
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '16px' }}
                            aria-hidden="true"
                          >
                            arrow_downward
                          </span>
                        </button>
                      </th>
                      <th
                        scope="col"
                        className="px-md py-sm font-label text-label-sm text-light-on-surface-variant"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody id="unmet-table-body" className="divide-y divide-light-outline-variant">
                    <tr data-group="litres" className="hover:bg-light-surface-ground">
                      <td className="px-md py-md font-label text-label-md text-light-on-surface">
                        Drinking water
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant">
                        L (Litres)
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface text-right tabular-nums">
                        1,200 L
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">
                        780 L
                      </td>
                      <td className="px-md py-md font-label text-label-md text-high text-right tabular-nums">
                        420 L
                      </td>
                      <td className="px-md py-md">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '14px' }}
                            aria-hidden="true"
                          >
                            warning
                          </span>
                          <span>Shortage</span>
                        </span>
                      </td>
                    </tr>
                    <tr data-group="litres" className="hover:bg-light-surface-ground">
                      <td className="px-md py-md font-label text-label-md text-light-on-surface">
                        ORS oral rehydration
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant">
                        L (Litres)
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface text-right tabular-nums">
                        300 L
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">
                        160 L
                      </td>
                      <td className="px-md py-md font-label text-label-md text-high text-right tabular-nums">
                        140 L
                      </td>
                      <td className="px-md py-md">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '14px' }}
                            aria-hidden="true"
                          >
                            warning
                          </span>
                          <span>Shortage</span>
                        </span>
                      </td>
                    </tr>
                    <tr data-group="items" className="hover:bg-light-surface-ground">
                      <td className="px-md py-md font-label text-label-md text-light-on-surface">
                        Hygiene kits
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant">
                        item
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface text-right tabular-nums">
                        180 items
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">
                        115 items
                      </td>
                      <td className="px-md py-md font-label text-label-md text-high text-right tabular-nums">
                        65 items
                      </td>
                      <td className="px-md py-md">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '14px' }}
                            aria-hidden="true"
                          >
                            warning
                          </span>
                          <span>Shortage</span>
                        </span>
                      </td>
                    </tr>
                    <tr data-group="items" className="hover:bg-light-surface-ground">
                      <td className="px-md py-md font-label text-label-md text-light-on-surface">
                        Tarpaulins (reusable)
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant">
                        item
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface text-right tabular-nums">
                        90 items
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">
                        66 items
                      </td>
                      <td className="px-md py-md font-label text-label-md text-medium text-right tabular-nums">
                        24 items
                      </td>
                      <td className="px-md py-md">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm">
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '14px' }}
                            aria-hidden="true"
                          >
                            schedule
                          </span>
                          <span>Low gap</span>
                        </span>
                      </td>
                    </tr>
                    <tr data-group="items" className="hover:bg-light-surface-ground">
                      <td className="px-md py-md font-label text-label-md text-light-on-surface">
                        Thermal blankets
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant">
                        item
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface text-right tabular-nums">
                        120 items
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">
                        120 items
                      </td>
                      <td className="px-md py-md font-label text-label-md text-light-primary text-right tabular-nums">
                        0 items
                      </td>
                      <td className="px-md py-md">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                          <span
                            className="material-symbols-outlined"
                            style={{ fontSize: '14px' }}
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>Covered</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <div className="order-4 grid grid-cols-1 lg:grid-cols-2 gap-lg">
              <section
                id="chart-group-litres"
                aria-labelledby="heading-chart-litres"
                className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-md"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs">
                    <h2
                      id="heading-chart-litres"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Unmet liquids (Litres)
                    </h2>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Comparable unit group: L only. Bars are not mixed with item counts.
                    </span>
                  </div>
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                    Unit: L
                  </span>
                </div>
                <div
                  className="flex flex-col gap-md"
                  role="img"
                  aria-label="Horizontal bar chart of unmet litres: Drinking water 420 L, ORS oral rehydration 140 L"
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">Drinking water</span>
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-6 rounded-sm bg-light-surface-ground border border-light-outline-variant overflow-hidden">
                        <div className="h-full bg-light-secondary rounded-sm" style={{ width: '84%' }} />
                      </div>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                        420 L
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      ORS oral rehydration
                    </span>
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-6 rounded-sm bg-light-surface-ground border border-light-outline-variant overflow-hidden">
                        <div className="h-full bg-light-secondary rounded-sm" style={{ width: '28%' }} />
                      </div>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                        140 L
                      </span>
                    </div>
                  </div>
                </div>
                <details className="pt-sm border-t border-light-outline-variant">
                  <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                    Accessible data table (Litres)
                  </summary>
                  <table className="w-full text-left border-collapse mt-sm">
                    <thead>
                      <tr className="border-b border-light-outline-variant">
                        <th
                          scope="col"
                          className="py-xs font-label text-label-sm text-light-on-surface-variant"
                        >
                          Resource
                        </th>
                        <th
                          scope="col"
                          className="py-xs font-label text-label-sm text-light-on-surface-variant text-right"
                        >
                          Unmet (L)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      <tr>
                        <td className="py-xs font-body text-body-md text-light-on-surface">Drinking water</td>
                        <td className="py-xs font-body text-body-md text-light-on-surface text-right tabular-nums">
                          420 L
                        </td>
                      </tr>
                      <tr>
                        <td className="py-xs font-body text-body-md text-light-on-surface">
                          ORS oral rehydration
                        </td>
                        <td className="py-xs font-body text-body-md text-light-on-surface text-right tabular-nums">
                          140 L
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </details>
              </section>
              <section
                id="chart-group-items"
                aria-labelledby="heading-chart-items"
                className="p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-md"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs">
                    <h2
                      id="heading-chart-items"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Unmet equipment & kits (Items)
                    </h2>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Comparable unit group: individual items only.
                    </span>
                  </div>
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                    Unit: item
                  </span>
                </div>
                <div
                  className="flex flex-col gap-md"
                  role="img"
                  aria-label="Horizontal bar chart of unmet items: Hygiene kits 65 items, Tarpaulins 24 items, Thermal blankets 0 items"
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">Hygiene kits</span>
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-6 rounded-sm bg-light-surface-ground border border-light-outline-variant overflow-hidden">
                        <div className="h-full bg-light-secondary rounded-sm" style={{ width: '78%' }} />
                      </div>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                        65 items
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Tarpaulins (reusable)
                    </span>
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-6 rounded-sm bg-light-surface-ground border border-light-outline-variant overflow-hidden">
                        <div className="h-full bg-light-secondary rounded-sm" style={{ width: '29%' }} />
                      </div>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                        24 items
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">Thermal blankets</span>
                    <div className="flex items-center gap-sm">
                      <div className="flex-1 h-6 rounded-sm bg-light-surface-ground border border-light-outline-variant overflow-hidden">
                        <div className="h-full bg-light-primary rounded-sm" style={{ width: '0%' }} />
                      </div>
                      <span className="font-label text-label-md text-light-primary tabular-nums shrink-0">
                        0 items
                      </span>
                    </div>
                  </div>
                </div>
                <details className="pt-sm border-t border-light-outline-variant">
                  <summary className="font-label text-label-sm text-light-primary cursor-pointer min-h-2xl inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                    Accessible data table (Items)
                  </summary>
                  <table className="w-full text-left border-collapse mt-sm">
                    <thead>
                      <tr className="border-b border-light-outline-variant">
                        <th
                          scope="col"
                          className="py-xs font-label text-label-sm text-light-on-surface-variant"
                        >
                          Resource
                        </th>
                        <th
                          scope="col"
                          className="py-xs font-label text-label-sm text-light-on-surface-variant text-right"
                        >
                          Unmet (items)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      <tr>
                        <td className="py-xs font-body text-body-md text-light-on-surface">Hygiene kits</td>
                        <td className="py-xs font-body text-body-md text-light-on-surface text-right tabular-nums">
                          65 items
                        </td>
                      </tr>
                      <tr>
                        <td className="py-xs font-body text-body-md text-light-on-surface">
                          Tarpaulins (reusable)
                        </td>
                        <td className="py-xs font-body text-body-md text-light-on-surface text-right tabular-nums">
                          24 items
                        </td>
                      </tr>
                      <tr>
                        <td className="py-xs font-body text-body-md text-light-on-surface">
                          Thermal blankets
                        </td>
                        <td className="py-xs font-body text-body-md text-light-on-surface text-right tabular-nums">
                          0 items
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </details>
              </section>
            </div>
            <section
              aria-labelledby="heading-geo-map"
              className="order-5 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2
                    id="heading-geo-map"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Request locations
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Points indicate verified request locations. Local ward-level shortage data is not
                    disaggregated separately.
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" aria-hidden="true" />
                  <span>Request location</span>
                </span>
              </div>
              <div className="w-full h-[220px] bg-map-land overflow-hidden">
                <svg
                  viewBox="0 0 900 220"
                  className="w-full h-full block"
                  role="img"
                  aria-label="Delhi map showing verified request locations across Civil Lines, Yamuna Bank, and Shahdara"
                >
                  <rect width="900" height="220" fill="#FAFDFE" />
                  <path
                    d="M560 0 C540 70, 580 140, 535 220 L595 220 C640 140, 600 70, 620 0 Z"
                    fill="#BFD8E6"
                  />
                  <path d="M0 110 L900 110" stroke="#D8E5E9" strokeWidth="5" />
                  <path d="M260 0 L260 220" stroke="#D8E5E9" strokeWidth="4" />
                  <path d="M720 0 L720 220" stroke="#D8E5E9" strokeWidth="4" />
                  <circle cx="240" cy="85" r="8" fill="#102D40" stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x="240"
                    y="68"
                    textAnchor="middle"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Civil Lines (Request location)
                  </text>
                  <circle cx="490" cy="145" r="8" fill="#102D40" stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x="490"
                    y="170"
                    textAnchor="middle"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Yamuna Bank (Request location)
                  </text>
                  <circle cx="715" cy="90" r="8" fill="#102D40" stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x="715"
                    y="73"
                    textAnchor="middle"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Shahdara (Request location)
                  </text>
                </svg>
              </div>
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
