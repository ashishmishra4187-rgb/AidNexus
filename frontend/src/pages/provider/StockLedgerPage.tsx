import { Link } from 'react-router-dom'
import { setup } from './StockLedgerPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function StockLedgerPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/stock-ledger"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                Yamuna Relief Foundation · Read-only register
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
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
                  Stock ledger
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Available stock equals On hand minus Reserved and shows what can still be promised to new
                  requests.
                </p>
              </div>
              <Link
                id="receive-stock-btn"
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                data-design-text-token="label-lg"
                to="/receive-stock"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  add_box
                </span>
                <span>Receive stock</span>
              </Link>
            </div>
            <section
              aria-label="Ledger filters and key"
              className="bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-md"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="filter-warehouse"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    Warehouse
                  </label>
                  <select
                    id="filter-warehouse"
                    className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="all"
                  >
                    <option value="all">All warehouses</option>
                    <option value="east-depot">East Depot</option>
                    <option value="north-warehouse">North Warehouse</option>
                    <option value="south-hub">South Hub</option>
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="filter-resource"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    Resource
                  </label>
                  <select
                    id="filter-resource"
                    className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="all"
                  >
                    <option value="all">All resources</option>
                    <option value="water">Drinking water</option>
                    <option value="blankets">Blankets</option>
                    <option value="ors">Oral rehydration salts</option>
                    <option value="tarpaulins">Tarpaulins</option>
                  </select>
                </div>
              </div>
              <div className="pt-sm border-t border-light-outline-variant flex flex-wrap items-center gap-lg">
                <span
                  className="inline-flex items-center gap-sm font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <span className="w-4 h-2.5 rounded-sm bg-light-primary inline-block" aria-hidden="true" />
                  Available (can still be promised)
                </span>
                <span
                  className="inline-flex items-center gap-sm font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  <span
                    className="w-4 h-2.5 rounded-sm hatched-reserved border border-light-outline-variant inline-block"
                    aria-hidden="true"
                  />
                  Reserved (committed to approved allocations)
                </span>
                <span
                  className="inline-flex items-center gap-sm font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  <span
                    className="w-4 h-2.5 rounded-sm bg-light-surface-muted border border-light-outline-variant inline-block"
                    aria-hidden="true"
                  />
                  Zero on hand (empty track)
                </span>
              </div>
            </section>
            <section
              id="variant-no-stock-results"
              aria-label="No matching stock"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md"
            >
              <p
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                No stock records match the selected warehouse and resource filters.
              </p>
              <button
                type="button"
                id="reset-stock-filters-btn"
                className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Reset filters
              </button>
            </section>
            <section
              aria-label="Stock ledger table"
              className="hidden lg:block bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-ground">
                      <th
                        scope="col"
                        className="px-lg py-md font-label text-label-md text-light-on-surface-variant"
                      >
                        Resource
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface-variant"
                      >
                        Unit
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface-variant text-right min-w-[104px]"
                      >
                        On hand
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface-variant text-right min-w-[104px]"
                      >
                        Reserved
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface text-right min-w-[112px]"
                      >
                        Available
                      </th>
                      <th
                        scope="col"
                        className="px-lg py-md font-label text-label-md text-light-on-surface-variant text-right"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody id="desktop-ledger-body" className="divide-y divide-light-outline-variant">
                    <tr
                      className="ledger-row hover:bg-light-surface-ground cursor-pointer focus-within:bg-light-surface-ground"
                      data-warehouse="east-depot"
                      data-resource="water"
                      data-row-id="east-water"
                    >
                      <td className="px-lg py-md align-top">
                        <button
                          type="button"
                          className="row-detail-trigger text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                          data-row-id="east-water"
                        >
                          <span className="block font-headline text-body-lg font-semibold text-light-on-surface">
                            Drinking water
                          </span>
                          <span className="block font-body text-body-md text-light-on-surface-variant">
                            East Depot
                          </span>
                        </button>
                      </td>
                      <td className="px-md py-md align-top font-body text-body-md text-light-on-surface-variant">
                        L
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface tabular-nums">
                        300
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface-variant tabular-nums">
                        60
                      </td>
                      <td className="px-md py-md align-top text-right">
                        <span className="block font-headline text-title-lg font-bold text-light-on-surface tabular-nums">
                          240
                        </span>
                        <div
                          className="mt-xs w-full h-2 rounded-full bg-light-surface-muted overflow-hidden flex"
                          aria-label="240 L available, 60 L reserved out of 300 L on hand"
                        >
                          <div className="h-full bg-light-primary" style={{ width: '80%' }} />
                          <div
                            className="h-full hatched-reserved border-l border-light-surface"
                            style={{ width: '20%' }}
                          />
                        </div>
                      </td>
                      <td className="px-lg py-md align-top text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            check_circle
                          </span>
                          Available
                        </span>
                      </td>
                    </tr>
                    <tr
                      className="ledger-row hover:bg-light-surface-ground cursor-pointer"
                      data-warehouse="north-warehouse"
                      data-resource="blankets"
                      data-row-id="north-blankets"
                    >
                      <td className="px-lg py-md align-top">
                        <button
                          type="button"
                          className="row-detail-trigger text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                          data-row-id="north-blankets"
                        >
                          <span className="block font-headline text-body-lg font-semibold text-light-on-surface">
                            Blankets
                          </span>
                          <span className="block font-body text-body-md text-light-on-surface-variant">
                            North Warehouse
                          </span>
                        </button>
                      </td>
                      <td className="px-md py-md align-top font-body text-body-md text-light-on-surface-variant">
                        units
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface tabular-nums">
                        140
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface-variant tabular-nums">
                        140
                      </td>
                      <td className="px-md py-md align-top text-right">
                        <span className="block font-headline text-title-lg font-bold text-light-on-surface tabular-nums">
                          0
                        </span>
                        <div
                          className="mt-xs w-full h-2 rounded-full bg-light-surface-muted overflow-hidden flex"
                          aria-label="0 units available, 140 units reserved"
                        >
                          <div className="h-full hatched-reserved" style={{ width: '100%' }} />
                        </div>
                      </td>
                      <td className="px-lg py-md align-top text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            lock
                          </span>
                          Fully reserved
                        </span>
                      </td>
                    </tr>
                    <tr
                      className="ledger-row hover:bg-light-surface-ground cursor-pointer"
                      data-warehouse="south-hub"
                      data-resource="ors"
                      data-row-id="south-ors"
                    >
                      <td className="px-lg py-md align-top">
                        <button
                          type="button"
                          className="row-detail-trigger text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                          data-row-id="south-ors"
                        >
                          <span className="block font-headline text-body-lg font-semibold text-light-on-surface">
                            Oral rehydration salts
                          </span>
                          <span className="block font-body text-body-md text-light-on-surface-variant">
                            South Hub
                          </span>
                        </button>
                      </td>
                      <td className="px-md py-md align-top font-body text-body-md text-light-on-surface-variant">
                        packets
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface tabular-nums">
                        420
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface-variant tabular-nums">
                        0
                      </td>
                      <td className="px-md py-md align-top text-right">
                        <span className="block font-headline text-title-lg font-bold text-light-on-surface tabular-nums">
                          420
                        </span>
                        <div
                          className="mt-xs w-full h-2 rounded-full bg-light-surface-muted overflow-hidden flex"
                          aria-label="420 packets available, 0 reserved"
                        >
                          <div className="h-full bg-light-primary" style={{ width: '100%' }} />
                        </div>
                      </td>
                      <td className="px-lg py-md align-top text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            check_circle
                          </span>
                          Available
                        </span>
                      </td>
                    </tr>
                    <tr
                      className="ledger-row hover:bg-light-surface-ground cursor-pointer"
                      data-warehouse="east-depot"
                      data-resource="tarpaulins"
                      data-row-id="east-tarpaulins"
                    >
                      <td className="px-lg py-md align-top">
                        <button
                          type="button"
                          className="row-detail-trigger text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                          data-row-id="east-tarpaulins"
                        >
                          <span className="block font-headline text-body-lg font-semibold text-light-on-surface">
                            Tarpaulins
                          </span>
                          <span className="block font-body text-body-md text-light-on-surface-variant">
                            East Depot
                          </span>
                        </button>
                      </td>
                      <td className="px-md py-md align-top font-body text-body-md text-light-on-surface-variant">
                        units
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface-variant tabular-nums">
                        0
                      </td>
                      <td className="px-md py-md align-top text-right font-body text-body-lg text-light-on-surface-variant tabular-nums">
                        0
                      </td>
                      <td className="px-md py-md align-top text-right">
                        <span className="block font-headline text-title-lg font-bold text-light-on-surface-variant tabular-nums">
                          0
                        </span>
                        <div
                          className="mt-xs w-full h-2 rounded-full bg-light-surface-muted border border-light-outline-variant"
                          aria-label="Zero on hand"
                        />
                      </td>
                      <td className="px-lg py-md align-top text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            remove_circle_outline
                          </span>
                          Zero stock
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section aria-label="Stock ledger cards" className="lg:hidden flex flex-col gap-sm">
              <button
                type="button"
                className="mobile-ledger-card row-detail-trigger w-full text-left bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-warehouse="east-depot"
                data-resource="water"
                data-row-id="east-water"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Drinking water
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      East Depot
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    Available
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-sm pt-xs">
                  <span
                    className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums"
                    data-design-text-token="display-lg-mobile"
                  >
                    240 L
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">Available</span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden flex"
                  aria-hidden="true"
                >
                  <div className="h-full bg-light-primary" style={{ width: '80%' }} />
                  <div
                    className="h-full hatched-reserved border-l border-light-surface"
                    style={{ width: '20%' }}
                  />
                </div>
                <div className="flex items-center justify-between gap-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                  <span>On hand: 300 L</span>
                  <span>Reserved: 60 L</span>
                </div>
              </button>
              <button
                type="button"
                className="mobile-ledger-card row-detail-trigger w-full text-left bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-warehouse="north-warehouse"
                data-resource="blankets"
                data-row-id="north-blankets"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Blankets
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      North Warehouse
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      lock
                    </span>
                    Fully reserved
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-sm pt-xs">
                  <span
                    className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums"
                    data-design-text-token="display-lg-mobile"
                  >
                    0 units
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">Available</span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden flex"
                  aria-hidden="true"
                >
                  <div className="h-full hatched-reserved" style={{ width: '100%' }} />
                </div>
                <div className="flex items-center justify-between gap-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                  <span>On hand: 140 units</span>
                  <span>Reserved: 140 units</span>
                </div>
              </button>
              <button
                type="button"
                className="mobile-ledger-card row-detail-trigger w-full text-left bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-warehouse="south-hub"
                data-resource="ors"
                data-row-id="south-ors"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Oral rehydration salts
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      South Hub
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    Available
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-sm pt-xs">
                  <span
                    className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums"
                    data-design-text-token="display-lg-mobile"
                  >
                    420 packets
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">Available</span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden flex"
                  aria-hidden="true"
                >
                  <div className="h-full bg-light-primary" style={{ width: '100%' }} />
                </div>
                <div className="flex items-center justify-between gap-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                  <span>On hand: 420 packets</span>
                  <span>Reserved: 0 packets</span>
                </div>
              </button>
              <button
                type="button"
                className="mobile-ledger-card row-detail-trigger w-full text-left bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-warehouse="east-depot"
                data-resource="tarpaulins"
                data-row-id="east-tarpaulins"
              >
                <div className="flex items-start justify-between gap-sm">
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Tarpaulins
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      East Depot
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      remove_circle_outline
                    </span>
                    Zero stock
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-sm pt-xs">
                  <span
                    className="font-headline text-display-lg-mobile font-bold text-light-on-surface-variant tabular-nums"
                    data-design-text-token="display-lg-mobile"
                  >
                    0 units
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">Available</span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-light-surface-muted border border-light-outline-variant"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                  <span>On hand: 0 units</span>
                  <span>Reserved: 0 units</span>
                </div>
              </button>
            </section>
            <nav aria-label="Ledger pagination" className="flex items-center justify-between gap-md pt-xs">
              <button
                type="button"
                disabled
                className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface-variant opacity-50 cursor-not-allowed font-label text-label-md"
              >
                Previous
              </button>
              <span
                className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                data-design-text-token="label-md"
              >
                Page 1 of 2
              </span>
              <button
                type="button"
                className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Next
              </button>
            </nav>
          </main>
        </div>
      </div>
      <div
        id="row-detail-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-drawer-title"
        hidden
        className="fixed inset-0 z-40 flex justify-end bg-light-on-surface/40"
      >
        <div className="w-full sm:w-[440px] h-full bg-light-surface border-l border-light-outline-variant flex flex-col overflow-y-auto">
          <div className="sticky top-0 z-10 h-header-h px-md lg:px-lg bg-light-surface border-b border-light-outline-variant flex items-center justify-between gap-md shrink-0">
            <h2
              id="detail-drawer-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Stock detail
            </h2>
            <button
              type="button"
              id="close-detail-btn"
              aria-label="Close stock detail"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div className="p-md lg:p-lg flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <span id="detail-warehouse" className="font-label text-label-md text-light-on-surface-variant">
                East Depot
              </span>
              <h3 id="detail-resource" className="font-headline text-headline-lg text-light-on-surface">
                Drinking water
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-sm">
              <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">On hand</span>
                <span
                  id="detail-onhand"
                  className="font-headline text-title-lg text-light-on-surface tabular-nums"
                >
                  300 L
                </span>
              </div>
              <div className="p-sm rounded-sm bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Reserved</span>
                <span
                  id="detail-reserved"
                  className="font-headline text-title-lg text-light-on-surface-variant tabular-nums"
                >
                  60 L
                </span>
              </div>
              <div className="p-sm rounded-sm bg-light-primary-container border border-light-outline-variant flex flex-col gap-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">Available</span>
                <span
                  id="detail-available"
                  className="font-headline text-title-lg font-bold text-light-on-primary-container tabular-nums"
                >
                  240 L
                </span>
              </div>
            </div>
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Balances are read-only here and update only through stock receipts or approved allocations.
            </p>
            <div className="pt-sm border-t border-light-outline-variant flex flex-col gap-sm">
              <span className="font-label text-label-md text-light-on-surface">Recent ledger entries</span>
              <ul className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-md">
                <li className="p-sm flex items-center justify-between gap-sm">
                  <span className="font-body text-body-md text-light-on-surface">Reserved for A-204</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    −60 L
                  </span>
                </li>
                <li className="p-sm flex items-center justify-between gap-sm">
                  <span className="font-body text-body-md text-light-on-surface">Receipt RCV-118</span>
                  <span className="font-label text-label-md text-light-primary tabular-nums">+300 L</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
