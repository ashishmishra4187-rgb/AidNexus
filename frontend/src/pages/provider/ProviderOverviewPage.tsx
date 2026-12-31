import { Link } from 'react-router-dom'
import { setup } from './ProviderOverviewPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ProviderOverviewPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/provider-overview"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
              <span
                id="nav-allocations-count"
                className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums"
                data-design-text-token="label-sm"
              >
                3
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
                className="hidden lg:inline font-label text-label-md text-light-on-surface-variant tabular-nums"
                data-design-text-token="label-md"
              >
                Shift start · 14:25 IST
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
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
              className="min-h-2xl px-md flex items-center justify-between rounded-md text-light-on-surface font-label text-label-md"
              to="/allocation-inbox"
            >
              <span>Allocations</span>
              <span className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums">
                3
              </span>
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/outgoing-deliveries"
            >
              Deliveries
            </Link>
          </nav>
          <main className="flex-1 w-full max-w-6xl mx-auto px-md lg:px-xl py-lg flex flex-col gap-lg">
            <section
              aria-label="Organization context"
              className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md"
            >
              <div className="flex flex-col gap-xs min-w-0 flex-1">
                <label
                  htmlFor="org-select"
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Selected organization
                </label>
                <div className="flex flex-wrap items-center gap-sm">
                  <select
                    id="org-select"
                    className="min-h-2xl pl-md pr-xl py-xs bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-headline text-title-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="yamuna-relief"
                  >
                    <option value="yamuna-relief">Yamuna Relief Foundation</option>
                    <option value="east-delhi-trust">East Delhi Aid Trust</option>
                    <option value="seva-water">Seva Water Network</option>
                  </select>
                  <span
                    id="org-verification-badge"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-md"
                    data-design-text-token="label-md"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      verified
                    </span>
                    <span id="org-verification-text">Verified</span>
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-sm shrink-0">
                <Link
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  data-design-text-token="label-md"
                  to="/receive-stock"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    add_box
                  </span>
                  <span>Receive stock</span>
                </Link>
                <Link
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  data-design-text-token="label-md"
                  to="/fleet"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <span>View fleet</span>
                </Link>
              </div>
            </section>
            <section
              id="variant-no-org"
              aria-label="No organization registered"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-body-lg text-light-primary mt-xs shrink-0"
                  aria-hidden="true"
                >
                  apartment
                </span>
                <div className="flex flex-col gap-xs">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    No provider organization yet
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Register your relief organization to manage depot stock, review allocations, and dispatch
                    deliveries.
                  </p>
                </div>
              </div>
              <Link
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-lg"
                to="/register-organization"
              >
                Register organization
              </Link>
            </section>
            <section
              id="variant-awaiting-verification"
              aria-label="Organization awaiting verification"
              hidden
              className="bg-medium-container border border-light-outline-variant rounded-md p-md lg:p-lg flex items-start gap-sm"
            >
              <span
                className="material-symbols-outlined text-body-lg text-on-medium-container mt-xs shrink-0"
                aria-hidden="true"
              >
                hourglass_top
              </span>
              <div className="flex flex-col gap-xs">
                <h2
                  className="font-headline text-title-lg text-on-medium-container"
                  data-design-text-token="title-lg"
                >
                  Awaiting verification
                </h2>
                <p
                  className="font-body text-body-md text-on-medium-container text-pretty"
                  data-design-text-token="body-md"
                >
                  District coordinators are checking your organization registration. Once verified, incoming
                  allocations and dispatch actions will appear here.
                </p>
              </div>
            </section>
            <div id="main-operational-workspace" className="flex flex-col gap-lg">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <h1
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="display-lg-mobile"
                >
                  What needs my decision?
                </h1>
                <Link
                  id="review-allocations-cta"
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm rounded-md border border-light-primary bg-light-surface text-light-primary hover:bg-light-primary-container font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  data-design-text-token="label-lg"
                  to={'/allocation-inbox?org=yamuna-relief&status=awaiting-acceptance'}
                >
                  <span>Review allocations</span>
                  <span
                    id="cta-waiting-count"
                    className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums"
                  >
                    3
                  </span>
                </Link>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
                <div className="lg:col-span-8 flex flex-col gap-lg min-w-0">
                  <section
                    aria-label="Approvals awaiting acceptance"
                    className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                  >
                    <div className="px-md lg:px-lg py-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-sm">
                      <div className="flex items-center gap-sm">
                        <h2
                          className="font-headline text-title-lg text-light-on-surface"
                          data-design-text-token="title-lg"
                        >
                          Approvals awaiting acceptance
                        </h2>
                        <span
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm tabular-nums"
                          data-design-text-token="label-sm"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            pending_actions
                          </span>
                          <Link
                            id="awaiting-count-link"
                            className="hover:underline"
                            to={'/allocation-inbox?org=yamuna-relief&status=awaiting-acceptance'}
                          >
                            3 awaiting
                          </Link>
                        </span>
                      </div>
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Oldest first
                      </span>
                    </div>
                    <div className="p-md lg:p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md bg-light-surface">
                      <div className="flex flex-col gap-xs min-w-0">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span
                            id="oldest-alloc-id"
                            className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                            data-design-text-token="label-md"
                          >
                            Allocation A-204
                          </span>
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              schedule
                            </span>
                            Awaiting acceptance
                          </span>
                        </div>
                        <p
                          id="oldest-alloc-item"
                          className="font-headline text-title-lg text-light-on-surface tabular-nums"
                          data-design-text-token="title-lg"
                        >
                          120 L of drinking water
                        </p>
                        <p
                          id="oldest-alloc-meta"
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          For Yamuna Vihar (R-104) · Approved 11:45 IST · From East Depot
                        </p>
                      </div>
                      <Link
                        id="oldest-review-btn"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
                        data-design-text-token="label-lg"
                        to="/allocation-inbox"
                      >
                        <span>Review</span>
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </section>
                  <section
                    aria-label="Deliveries"
                    className="order-3 lg:order-2 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                  >
                    <div className="px-md lg:px-lg py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                      <div className="flex items-center gap-sm">
                        <h2
                          className="font-headline text-title-lg text-light-on-surface"
                          data-design-text-token="title-lg"
                        >
                          Deliveries
                        </h2>
                        <Link
                          id="active-deliveries-link"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums hover:underline"
                          data-design-text-token="label-sm"
                          to={'/outgoing-deliveries?org=yamuna-relief&status=active'}
                        >
                          1 in transit
                        </Link>
                      </div>
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Recent trips
                      </span>
                    </div>
                    <ul className="divide-y divide-light-outline-variant">
                      <li className="px-md lg:px-lg py-md flex flex-wrap items-center justify-between gap-sm">
                        <div className="flex flex-col gap-xs min-w-0">
                          <span
                            className="font-label text-label-md text-light-on-surface tabular-nums"
                            data-design-text-token="label-md"
                          >
                            D-58 · Drinking water · 60 L
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                            data-design-text-token="body-md"
                          >
                            East Depot → Yamuna Vihar · Departed 13:50 IST
                          </span>
                        </div>
                        <span
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            local_shipping
                          </span>
                          In transit
                        </span>
                      </li>
                      <li className="px-md lg:px-lg py-md flex flex-wrap items-center justify-between gap-sm">
                        <div className="flex flex-col gap-xs min-w-0">
                          <span
                            className="font-label text-label-md text-light-on-surface tabular-nums"
                            data-design-text-token="label-md"
                          >
                            D-57 · Drinking water · 100 L
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                            data-design-text-token="body-md"
                          >
                            East Depot → Shahdara · Arrived 12:15 IST
                          </span>
                        </div>
                        <span
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            check_circle
                          </span>
                          Delivered
                        </span>
                      </li>
                      <li className="px-md lg:px-lg py-md flex flex-wrap items-center justify-between gap-sm">
                        <div className="flex flex-col gap-xs min-w-0">
                          <span
                            className="font-label text-label-md text-light-on-surface tabular-nums"
                            data-design-text-token="label-md"
                          >
                            D-56 · Blankets · 40 units
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                            data-design-text-token="body-md"
                          >
                            North Warehouse → Seelampur · Arrived 10:30 IST
                          </span>
                        </div>
                        <span
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            check_circle
                          </span>
                          Delivered
                        </span>
                      </li>
                    </ul>
                    <div className="px-md lg:px-lg py-sm bg-light-surface-ground border-t border-light-outline-variant">
                      <Link
                        id="view-all-deliveries-link"
                        className="inline-flex items-center gap-xs min-h-2xl font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                        to="/outgoing-deliveries?org=yamuna-relief"
                      >
                        <span>View all deliveries</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </section>
                </div>
                <section
                  aria-label="Stock balances"
                  className="lg:col-span-4 bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md min-w-0"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Stock
                    </h2>
                    <Link
                      id="all-stock-link"
                      className="font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/stock-ledger?org=yamuna-relief"
                    >
                      All depots
                    </Link>
                  </div>
                  <div className="rounded-md border border-light-outline-variant bg-light-surface-ground p-md flex flex-col gap-sm">
                    <div className="flex items-center justify-between gap-sm">
                      <span
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        East Depot
                      </span>
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Drinking water
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-sm pt-xs">
                      <Link
                        className="flex flex-col gap-xs p-sm rounded-sm bg-light-surface border border-light-outline-variant hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        to={'/stock-ledger?org=yamuna-relief&depot=east-depot&state=on-hand'}
                      >
                        <span
                          id="east-depot-on-hand"
                          className="font-headline text-title-lg text-light-on-surface tabular-nums"
                          data-design-text-token="title-lg"
                        >
                          300 L
                        </span>
                        <span
                          className="font-label text-label-sm text-light-on-surface-variant"
                          data-design-text-token="label-sm"
                        >
                          On hand
                        </span>
                      </Link>
                      <Link
                        className="flex flex-col gap-xs p-sm rounded-sm bg-light-surface border border-light-outline-variant hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        to={'/stock-ledger?org=yamuna-relief&depot=east-depot&state=reserved'}
                      >
                        <span
                          id="east-depot-reserved"
                          className="font-headline text-title-lg text-light-on-surface tabular-nums"
                          data-design-text-token="title-lg"
                        >
                          60 L
                        </span>
                        <span
                          className="font-label text-label-sm text-light-on-surface-variant"
                          data-design-text-token="label-sm"
                        >
                          Reserved
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="flex flex-col divide-y divide-light-outline-variant">
                    <Link
                      className="py-sm flex items-center justify-between gap-sm hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      to={'/stock-ledger?org=yamuna-relief&depot=north-warehouse'}
                    >
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        North Warehouse · Blankets
                      </span>
                      <span
                        id="north-wh-stock"
                        className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-md"
                      >
                        140 units
                      </span>
                    </Link>
                    <Link
                      className="py-sm flex items-center justify-between gap-sm hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      to={'/stock-ledger?org=yamuna-relief&depot=south-hub'}
                    >
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        South Hub · ORS packets
                      </span>
                      <span
                        id="south-hub-stock"
                        className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-md"
                      >
                        420 packets
                      </span>
                    </Link>
                  </div>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
