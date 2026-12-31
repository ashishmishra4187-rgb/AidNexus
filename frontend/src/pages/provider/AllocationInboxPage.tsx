import { Link } from 'react-router-dom'
import { setup } from './AllocationInboxPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function AllocationInboxPage() {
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
              aria-current="page"
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/allocation-inbox"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  fact_check
                </span>
                <span>Allocations</span>
              </span>
              <span className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums">
                2
              </span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/outgoing-deliveries"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                route
              </span>
              <span>Deliveries</span>
            </Link>
          </nav>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button
                type="button"
                id="mobile-nav-toggle"
                aria-label="Open workspace navigation"
                aria-expanded="false"
                className="lg:hidden inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  menu
                </span>
              </button>
              <Link
                className="lg:hidden inline-flex items-center gap-xs min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="AidNexus home"
                to="/provider-overview"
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
                  className="font-headline text-title-lg text-light-on-surface tracking-tight"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
              <span
                className="hidden lg:inline font-label text-label-md text-light-on-surface-variant"
                data-design-text-token="label-md"
              >
                Yamuna Relief Foundation · Allocation decisions
              </span>
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <Link
                aria-label="Notifications"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/notifications"
              >
                <span
                  className="material-symbols-outlined text-body-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  notifications
                </span>
              </Link>
              <button
                type="button"
                aria-label="Open account menu for Priya Nair"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-body-lg"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                  Priya Nair
                </span>
              </button>
            </div>
          </header>
          <nav
            id="mobile-workspace-nav"
            aria-label="Mobile workspace sections"
            hidden
            className="lg:hidden bg-light-surface border-b border-light-outline-variant px-md py-sm flex flex-col gap-xs"
          >
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/provider-overview"
            >
              Overview
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/register-organization"
            >
              Organization
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/warehouses"
            >
              Warehouses
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/stock-ledger"
            >
              Stock
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/fleet"
            >
              Fleet
            </Link>
            <Link
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              to="/allocation-inbox"
            >
              Allocations
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/outgoing-deliveries"
            >
              Deliveries
            </Link>
          </nav>
          <main className="flex-1 w-full max-w-6xl mx-auto px-md lg:px-xl py-lg flex flex-col gap-lg">
            <div className="flex flex-col gap-md">
              <h1
                className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                data-design-text-token="display-lg-mobile"
              >
                Allocation inbox
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div
                  role="tablist"
                  aria-label="Allocation status groups"
                  className="inline-flex flex-wrap gap-xs bg-light-surface p-xs rounded-md border border-light-outline-variant"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected="true"
                    data-group="approved"
                    className="group-tab min-h-2xl px-md rounded-sm font-label text-label-md bg-light-primary text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Approved (2)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-group="accepted"
                    className="group-tab min-h-2xl px-md rounded-sm font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Accepted (1)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-group="issued"
                    className="group-tab min-h-2xl px-md rounded-sm font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Issued (1)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    data-group="all"
                    className="group-tab min-h-2xl px-md rounded-sm font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    All (5)
                  </button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section aria-label="Allocations queue" className="lg:col-span-7 flex flex-col gap-sm min-w-0">
                <div
                  id="allocations-list"
                  className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden"
                >
                  <button
                    type="button"
                    data-alloc-id="A-61"
                    data-group="approved"
                    aria-pressed="true"
                    className="alloc-row w-full text-left p-md lg:p-lg flex items-start justify-between gap-md bg-light-primary-container border-l-4 border-l-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                          A-61
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          R-104
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        East Depot · Drinking water
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-xs shrink-0">
                      <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                        60 L
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          pending_actions
                        </span>
                        Approved
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-alloc-id="A-59"
                    data-group="approved"
                    aria-pressed="false"
                    className="alloc-row w-full text-left p-md lg:p-lg flex items-start justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                          A-59
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          R-102
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        North Warehouse · Blankets
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-xs shrink-0">
                      <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                        40 units
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          pending_actions
                        </span>
                        Approved
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-alloc-id="A-58"
                    data-group="accepted"
                    aria-pressed="false"
                    hidden
                    className="alloc-row w-full text-left p-md lg:p-lg flex items-start justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                          A-58
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          R-099
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        East Depot · Drinking water
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-xs shrink-0">
                      <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                        100 L
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          check_circle
                        </span>
                        Accepted
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-alloc-id="A-55"
                    data-group="issued"
                    aria-pressed="false"
                    hidden
                    className="alloc-row w-full text-left p-md lg:p-lg flex items-start justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                          A-55
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          R-091
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface">
                        South Hub · Oral rehydration salts
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-xs shrink-0">
                      <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                        80 packets
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          local_shipping
                        </span>
                        Issued
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    data-alloc-id="A-52"
                    data-group="released"
                    aria-pressed="false"
                    hidden
                    className="alloc-row w-full text-left p-md lg:p-lg flex items-start justify-between gap-md bg-light-surface-ground opacity-75 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span className="font-headline text-title-lg text-light-on-surface-variant tabular-nums">
                          A-52
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          R-088
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        East Depot · Drinking water
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-xs shrink-0">
                      <span className="font-headline text-title-lg text-light-on-surface-variant tabular-nums">
                        50 L
                      </span>
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          block
                        </span>
                        Released (inactive)
                      </span>
                    </div>
                  </button>
                </div>
              </section>
              <aside
                id="allocation-detail-panel"
                aria-label="Allocation decision panel"
                className="hidden lg:flex lg:col-span-5 flex-col bg-light-surface border border-light-outline-variant rounded-md p-lg gap-md"
              >
                <div className="lg:hidden flex items-center justify-between gap-md pb-sm border-b border-light-outline-variant">
                  <span className="font-headline text-title-lg text-light-on-surface">Allocation detail</span>
                  <button
                    type="button"
                    id="close-mobile-detail-btn"
                    aria-label="Back to allocation queue"
                    className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
                <div
                  id="variant-stale-record"
                  role="alert"
                  hidden
                  className="p-md rounded-md bg-critical-container border border-light-outline-variant flex flex-col gap-sm"
                >
                  <p
                    className="font-body text-body-md text-on-critical-container"
                    data-design-text-token="body-md"
                  >
                    Another operator changed this allocation. Reload to see its current status.
                  </p>
                  <button
                    type="button"
                    id="reload-stale-btn"
                    className="self-start min-h-2xl px-md py-xs rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    Reload record
                  </button>
                </div>
                <div className="flex flex-col gap-xs">
                  <span
                    id="detail-status-pill"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm self-start"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      pending_actions
                    </span>
                    Approved
                  </span>
                  <h2
                    id="detail-commitment"
                    className="font-headline text-title-lg text-light-on-surface text-balance"
                    data-design-text-token="title-lg"
                  >
                    Set aside 60 L of drinking water at East Depot
                  </h2>
                </div>
                <dl className="grid grid-cols-2 gap-sm">
                  <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Allocation reference
                    </dt>
                    <dd
                      id="detail-alloc-ref"
                      className="font-headline text-body-lg font-semibold text-light-on-surface tabular-nums"
                    >
                      A-61
                    </dd>
                  </div>
                  <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      Request reference
                    </dt>
                    <dd
                      id="detail-req-ref"
                      className="font-headline text-body-lg font-semibold text-light-on-surface tabular-nums"
                    >
                      R-104
                    </dd>
                  </div>
                  <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">Warehouse</dt>
                    <dd
                      id="detail-warehouse"
                      className="font-body text-body-md font-semibold text-light-on-surface"
                    >
                      East Depot
                    </dd>
                  </div>
                  <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <dt className="font-label text-label-sm text-light-on-surface-variant">Amount</dt>
                    <dd
                      id="detail-amount"
                      className="font-headline text-body-lg font-semibold text-light-on-surface tabular-nums"
                    >
                      60 L
                    </dd>
                  </div>
                </dl>
                <p
                  id="detail-explanation"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Accepting sets aside this stock and makes the allocation eligible for coordinator dispatch
                  assignment.
                </p>
                <div id="detail-accept-action" className="pt-xs">
                  <button
                    type="button"
                    id="accept-alloc-btn"
                    className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    data-design-text-token="label-lg"
                  >
                    Accept 60 L allocation
                  </button>
                </div>
                <div
                  id="detail-accepted-state"
                  hidden
                  className="p-md rounded-md bg-success-container border border-light-outline-variant flex flex-col gap-sm"
                >
                  <div className="flex items-center gap-xs text-on-success-container">
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      hourglass_top
                    </span>
                    <span className="font-label text-label-md">Waiting for coordinator assignment</span>
                  </div>
                  <Link
                    className="inline-flex items-center gap-xs font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    to="/outgoing-deliveries"
                  >
                    <span>View outgoing deliveries</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
      <div
        id="confirm-accept-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-accept-title"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md bg-light-on-surface/50"
      >
        <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
          <h2
            id="confirm-accept-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Confirm allocation acceptance
          </h2>
          <p
            id="confirm-accept-body"
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            Set aside 60 L of drinking water at East Depot for R-104? This makes A-61 eligible for dispatch
            assignment.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-sm">
            <button
              type="button"
              id="cancel-accept-btn"
              className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              id="final-accept-btn"
              className="min-h-2xl px-lg py-sm rounded-md border border-light-primary bg-light-primary text-light-on-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm acceptance
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
