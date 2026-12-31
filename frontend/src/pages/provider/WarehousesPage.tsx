import { Link } from 'react-router-dom'
import { setup } from './WarehousesPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function WarehousesPage() {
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
                Depot Manager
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/warehouses"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/allocation-inbox"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                fact_check
              </span>
              <span>Allocations</span>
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
                Yamuna Relief Foundation · Provider sites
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
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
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
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <h1
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="display-lg-mobile"
                >
                  Warehouses
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Select a depot by name or map marker to inspect its position and stock.
                </p>
              </div>
              <button
                type="button"
                id="add-warehouse-btn"
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                data-design-text-token="label-lg"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  add
                </span>
                <span>Add warehouse</span>
              </button>
            </div>
            <div
              id="warehouse-saved-banner"
              role="status"
              hidden
              className="bg-success-container border border-light-outline-variant rounded-md p-md flex items-center gap-sm"
            >
              <span
                className="material-symbols-outlined text-body-lg text-on-success-container shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <p
                id="warehouse-saved-text"
                className="font-body text-body-md text-on-success-container"
                data-design-text-token="body-md"
              >
                Warehouse saved.
              </p>
            </div>
            <section
              id="variant-no-sites"
              aria-label="No warehouses registered"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md max-w-xl"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-body-lg text-light-primary mt-xs shrink-0"
                  aria-hidden="true"
                >
                  warehouse
                </span>
                <div className="flex flex-col gap-xs">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    No warehouses registered yet
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Add your first depot with its coordinates so stock balances and dispatch routes can be
                    tracked.
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="add-first-site-btn"
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-lg"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  add
                </span>
                <span>Add first warehouse</span>
              </button>
            </section>
            <div id="warehouses-split-view" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section aria-label="Warehouse list" className="lg:col-span-5 flex flex-col gap-sm min-w-0">
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Sites
                  </h2>
                  <span
                    id="site-count-label"
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-md"
                  >
                    3 depots
                  </span>
                </div>
                <div id="warehouse-list" className="flex flex-col gap-sm">
                  <div
                    className="warehouse-card bg-light-surface border border-light-outline-variant border-l-4 border-l-light-primary rounded-md p-md flex flex-col gap-sm transition-colors duration-state-change ease-state-change"
                    data-site-id="east-depot"
                  >
                    <button
                      type="button"
                      data-site-id="east-depot"
                      aria-pressed="true"
                      className="warehouse-select-btn w-full text-left flex items-start gap-md rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="site-badge w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums flex items-center justify-center shrink-0">
                        1
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center justify-between gap-xs">
                          <span
                            className="font-headline text-title-lg text-light-on-surface"
                            data-design-text-token="title-lg"
                          >
                            East Depot
                          </span>
                          <span
                            className="selected-pill inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            Selected
                          </span>
                        </div>
                        <span
                          className="font-label text-label-md text-light-on-surface-variant"
                          data-design-text-token="label-md"
                        >
                          Yamuna Relief Foundation
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          Yamuna Vihar · 28.7024, 77.2741
                        </span>
                      </div>
                    </button>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                      <Link
                        className="inline-flex items-center gap-xs min-h-2xl px-sm rounded-sm font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                        to="/stock-ledger?warehouse=east-depot"
                      >
                        <span>View filtered stock</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="warehouse-card bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm transition-colors duration-state-change ease-state-change"
                    data-site-id="north-warehouse"
                  >
                    <button
                      type="button"
                      data-site-id="north-warehouse"
                      aria-pressed="false"
                      className="warehouse-select-btn w-full text-left flex items-start gap-md rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="site-badge w-8 h-8 rounded-full bg-light-surface-ground border border-light-outline-variant text-light-on-surface font-label text-label-md tabular-nums flex items-center justify-center shrink-0">
                        2
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center justify-between gap-xs">
                          <span
                            className="font-headline text-title-lg text-light-on-surface"
                            data-design-text-token="title-lg"
                          >
                            North Warehouse
                          </span>
                          <span
                            className="selected-pill hidden items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            Selected
                          </span>
                        </div>
                        <span
                          className="font-label text-label-md text-light-on-surface-variant"
                          data-design-text-token="label-md"
                        >
                          Yamuna Relief Foundation
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          Seelampur · 28.6658, 77.2662
                        </span>
                      </div>
                    </button>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                      <Link
                        className="inline-flex items-center gap-xs min-h-2xl px-sm rounded-sm font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                        to="/stock-ledger?warehouse=north-warehouse"
                      >
                        <span>View filtered stock</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="warehouse-card bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm transition-colors duration-state-change ease-state-change"
                    data-site-id="south-hub"
                  >
                    <button
                      type="button"
                      data-site-id="south-hub"
                      aria-pressed="false"
                      className="warehouse-select-btn w-full text-left flex items-start gap-md rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="site-badge w-8 h-8 rounded-full bg-light-surface-ground border border-light-outline-variant text-light-on-surface font-label text-label-md tabular-nums flex items-center justify-center shrink-0">
                        3
                      </span>
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex flex-wrap items-center justify-between gap-xs">
                          <span
                            className="font-headline text-title-lg text-light-on-surface"
                            data-design-text-token="title-lg"
                          >
                            South Hub
                          </span>
                          <span
                            className="selected-pill hidden items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            Selected
                          </span>
                        </div>
                        <span
                          className="font-label text-label-md text-light-on-surface-variant"
                          data-design-text-token="label-md"
                        >
                          East Delhi Aid Trust
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          Mayur Vihar · 28.6091, 77.2945
                        </span>
                      </div>
                    </button>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                      <Link
                        className="inline-flex items-center gap-xs min-h-2xl px-sm rounded-sm font-label text-label-md text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                        to="/stock-ledger?warehouse=south-hub"
                      >
                        <span>View filtered stock</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
              <section
                aria-label="Warehouse positions map"
                className="lg:col-span-7 flex flex-col gap-sm min-w-0"
              >
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Map
                </h2>
                <div className="relative w-full h-72 sm:h-96 lg:h-[540px] rounded-md border border-light-outline-variant bg-map-land overflow-hidden">
                  <div className="absolute top-sm left-sm z-10 px-sm py-xs rounded-sm bg-light-surface border border-light-outline-variant">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      © OpenStreetMap contributors
                    </span>
                  </div>
                  <svg
                    id="warehouses-map-svg"
                    viewBox="0 0 640 480"
                    className="w-full h-full block"
                    role="img"
                    aria-label="Map showing numbered warehouse pins"
                  >
                    <rect width="640" height="480" fill="#FAFDFE" />
                    <path
                      d="M0 370 C140 330, 260 400, 410 355 C520 325, 585 350, 640 335 L640 480 L0 480 Z"
                      fill="#BFD8E6"
                    />
                    <g stroke="#D8E5E9" strokeWidth="6" fill="none" strokeLinecap="round">
                      <path d="M0 120 L640 100" />
                      <path d="M0 245 L640 265" />
                      <path d="M150 0 L130 480" />
                      <path d="M330 0 L355 480" />
                      <path d="M510 0 L490 480" />
                    </g>
                    <g
                      className="map-warehouse-pin cursor-pointer"
                      data-site-id="east-depot"
                      transform="translate(340, 150)"
                      role="button"
                      tabIndex={0}
                      aria-label="1 East Depot, Selected"
                    >
                      <circle className="pin-ring" r="24" fill="#006F66" fillOpacity="0.18" />
                      <circle className="pin-bg" r="16" fill="#006F66" stroke="#FFFFFF" strokeWidth="2" />
                      <text
                        className="pin-num"
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                        fontWeight="700"
                      >
                        1
                      </text>
                    </g>
                    <g
                      className="map-warehouse-pin cursor-pointer"
                      data-site-id="north-warehouse"
                      transform="translate(215, 235)"
                      role="button"
                      tabIndex={0}
                      aria-label="2 North Warehouse"
                    >
                      <circle className="pin-ring" r="24" fill="#006F66" fillOpacity="0" />
                      <circle className="pin-bg" r="16" fill="#FFFFFF" stroke="#102D40" strokeWidth="2" />
                      <text
                        className="pin-num"
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                        fontWeight="700"
                      >
                        2
                      </text>
                    </g>
                    <g
                      className="map-warehouse-pin cursor-pointer"
                      data-site-id="south-hub"
                      transform="translate(470, 295)"
                      role="button"
                      tabIndex={0}
                      aria-label="3 South Hub"
                    >
                      <circle className="pin-ring" r="24" fill="#006F66" fillOpacity="0" />
                      <circle className="pin-bg" r="16" fill="#FFFFFF" stroke="#102D40" strokeWidth="2" />
                      <text
                        className="pin-num"
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                        fontWeight="700"
                      >
                        3
                      </text>
                    </g>
                  </svg>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
      <div
        id="warehouse-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        hidden
        className="fixed inset-0 z-40 flex justify-end bg-light-on-surface/40"
      >
        <div className="w-full lg:w-[500px] h-full bg-light-surface border-l border-light-outline-variant flex flex-col overflow-y-auto">
          <div className="sticky top-0 z-10 h-header-h px-md lg:px-lg bg-light-surface border-b border-light-outline-variant flex items-center justify-between gap-md shrink-0">
            <h2
              id="drawer-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Add warehouse
            </h2>
            <button
              type="button"
              id="close-drawer-btn"
              aria-label="Close add warehouse drawer"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <form id="add-warehouse-form" noValidate className="flex-1 p-md lg:p-lg flex flex-col gap-md">
            <div className="p-md rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Parent organization (fixed)
              </span>
              <span
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Yamuna Relief Foundation
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <label
                  htmlFor="drawer-name-input"
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Warehouse name{' '}
                  <span className="text-critical" aria-hidden="true">
                    *
                  </span>
                </label>
                <span
                  id="drawer-char-count"
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                >
                  150 left
                </span>
              </div>
              <input
                id="drawer-name-input"
                type="text"
                maxLength={150}
                placeholder="e.g. West Relief Depot"
                className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
              <p
                id="drawer-name-error"
                role="alert"
                hidden
                className="font-body text-body-md text-critical"
                data-design-text-token="body-md"
              >
                Enter a warehouse name.
              </p>
            </div>
            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <span
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Pin location
                </span>
                <button
                  type="button"
                  id="toggle-drawer-map-btn"
                  className="lg:hidden inline-flex items-center gap-xs min-h-2xl px-sm font-label text-label-md text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span id="toggle-drawer-map-label">Hide map</span>
                </button>
              </div>
              <div id="drawer-map-container" className="flex flex-col gap-sm">
                <div className="relative w-full h-48 rounded-md border border-light-outline-variant bg-map-land overflow-hidden">
                  <svg
                    id="drawer-map-svg"
                    viewBox="0 0 400 200"
                    className="w-full h-full block cursor-crosshair"
                    role="img"
                    aria-label="Center map to place warehouse pin"
                  >
                    <rect width="400" height="200" fill="#FAFDFE" />
                    <g stroke="#D8E5E9" strokeWidth="4" fill="none">
                      <path d="M0 70 L400 60" />
                      <path d="M0 140 L400 150" />
                      <path d="M120 0 L110 200" />
                      <path d="M270 0 L280 200" />
                    </g>
                    <g transform="translate(200, 100)" stroke="#102D40" strokeWidth="1.5">
                      <line x1="-10" y1="0" x2="10" y2="0" />
                      <line x1="0" y1="-10" x2="0" y2="10" />
                    </g>
                    <g id="drawer-pin" transform="translate(200, 100)">
                      <circle r="12" fill="#006F66" stroke="#FFFFFF" strokeWidth="2" />
                    </g>
                  </svg>
                </div>
                <button
                  type="button"
                  id="place-pin-here-btn"
                  className="w-full inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    add_location_alt
                  </span>
                  <span>Place pin here</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-sm">
              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="drawer-lat-input"
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Latitude{' '}
                  <span className="text-critical" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="drawer-lat-input"
                  type="text"
                  inputMode="decimal"
                  defaultValue="28.6950"
                  className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="drawer-lng-input"
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Longitude{' '}
                  <span className="text-critical" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="drawer-lng-input"
                  type="text"
                  inputMode="decimal"
                  defaultValue="77.2610"
                  className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                />
              </div>
            </div>
            <p
              id="drawer-coord-error"
              role="alert"
              hidden
              className="font-body text-body-md text-critical"
              data-design-text-token="body-md"
            >
              Enter valid decimal coordinates (latitude -90 to 90, longitude -180 to 180).
            </p>
            <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Site preview
              </span>
              <div className="flex items-center gap-sm">
                <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums flex items-center justify-center shrink-0">
                  4
                </span>
                <div className="flex flex-col min-w-0">
                  <span
                    id="drawer-preview-name"
                    className="font-label text-label-md text-light-on-surface truncate"
                  >
                    New warehouse
                  </span>
                  <span
                    id="drawer-preview-coords"
                    className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                  >
                    Yamuna Relief Foundation · 28.6950, 77.2610
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-sm mt-auto flex items-center justify-end gap-sm border-t border-light-outline-variant">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Save warehouse
              </button>
            </div>
          </form>
        </div>
      </div>
      <div
        id="discard-confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="discard-title"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md bg-light-on-surface/50"
      >
        <div className="w-full max-w-sm bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
          <h3
            id="discard-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Discard unsaved warehouse?
          </h3>
          <p
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            You have entered details for a new warehouse. Closing now will lose these changes.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-sm">
            <button
              type="button"
              id="keep-editing-btn"
              className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Keep editing
            </button>
            <button
              type="button"
              id="discard-changes-btn"
              className="min-h-2xl px-md py-sm rounded-md border border-critical bg-critical text-light-on-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-critical"
            >
              Discard changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
