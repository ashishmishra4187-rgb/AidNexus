import { Link } from 'react-router-dom'
import { setup } from './ReceiveStockPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ReceiveStockPage() {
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
                Storekeeper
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
              <Link
                className="hidden lg:inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/stock-ledger"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span data-design-text-token="label-md">Back to stock ledger</span>
              </Link>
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
          <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl py-lg flex flex-col gap-lg">
            <div className="flex flex-col gap-xs max-w-2xl">
              <h1
                className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                data-design-text-token="display-lg-mobile"
              >
                Receive stock
              </h1>
              <p
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                data-design-text-token="body-lg"
              >
                Enter only the amount arriving today. It will be added to the depot's current on-hand balance.
              </p>
            </div>
            <section
              id="variant-lost-response"
              role="alert"
              aria-label="Receipt confirmation lost"
              hidden
              className="bg-critical-container border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md max-w-3xl"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-body-lg text-critical mt-xs shrink-0"
                  aria-hidden="true"
                >
                  cloud_off
                </span>
                <div className="flex flex-col gap-xs">
                  <h2
                    className="font-headline text-title-lg text-on-critical-container"
                    data-design-text-token="title-lg"
                  >
                    We did not get a confirmation
                  </h2>
                  <p
                    className="font-body text-body-md text-on-critical-container text-pretty"
                    data-design-text-token="body-md"
                  >
                    Check the stock ledger first so you do not add this delivery twice.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-sm shrink-0">
                <Link
                  className="inline-flex items-center justify-center min-h-2xl px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/stock-ledger"
                >
                  Check ledger
                </Link>
                <button
                  type="button"
                  id="retry-receipt-btn"
                  className="inline-flex items-center justify-center min-h-2xl px-md py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Retry
                </button>
              </div>
            </section>
            <section
              id="variant-saved"
              role="status"
              aria-label="Stock received"
              hidden
              className="bg-success-container border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md max-w-3xl"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-body-lg text-on-success-container mt-xs shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-xs">
                  <h2
                    id="saved-title"
                    className="font-headline text-title-lg text-on-success-container"
                    data-design-text-token="title-lg"
                  >
                    Added 50 L to East Depot
                  </h2>
                  <p
                    id="saved-reloaded-text"
                    className="font-body text-body-md text-on-success-container tabular-nums"
                    data-design-text-token="body-md"
                  >
                    Reloaded balances: 350 L on hand · 60 L reserved · 290 L available.
                  </p>
                </div>
              </div>
              <Link
                className="inline-flex items-center justify-center min-h-2xl px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                to="/stock-ledger"
              >
                View stock ledger
              </Link>
            </section>
            <form
              id="receive-stock-form"
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start"
            >
              <section
                aria-label="Incoming delivery details"
                className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md min-w-0"
              >
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="warehouse-select"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    Warehouse
                  </label>
                  <select
                    id="warehouse-select"
                    className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="east-depot"
                  >
                    <option value="east-depot">East Depot</option>
                    <option value="north-warehouse">North Warehouse</option>
                    <option value="south-hub">South Hub</option>
                  </select>
                </div>
                <div
                  id="verify-qty-notice"
                  role="status"
                  hidden
                  className="p-md rounded-sm bg-medium-container border border-light-outline-variant flex items-start gap-sm"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-on-medium-container shrink-0"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <p
                    className="font-body text-body-md text-on-medium-container"
                    data-design-text-token="body-md"
                  >
                    Warehouse changed. Verify the quantity arriving at this site to update the preview.
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="resource-select"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    Resource
                  </label>
                  <select
                    id="resource-select"
                    className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="water"
                  >
                    <option value="water">Drinking water (L)</option>
                    <option value="blankets">Blankets (units)</option>
                    <option value="ors">Oral rehydration salts (packets)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <label
                      htmlFor="qty-input"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Quantity received
                    </label>
                    <span
                      id="catalog-unit-badge"
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Catalog unit: L
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="qty-input"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      step="1"
                      defaultValue="50"
                      aria-describedby="qty-helper qty-error"
                      className="w-full min-h-2xl pl-md pr-16 py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-headline text-title-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <span
                      id="input-unit-addon"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-md flex items-center font-label text-label-md text-light-on-surface-variant"
                    >
                      L
                    </span>
                  </div>
                  <p
                    id="qty-helper"
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Enter the positive whole-number amount unloaded today.
                  </p>
                  <p
                    id="qty-error"
                    role="alert"
                    hidden
                    className="font-body text-body-md text-critical"
                    data-design-text-token="body-md"
                  >
                    Enter a whole number of 1 or more.
                  </p>
                </div>
              </section>
              <section
                aria-label="Before and after balance preview"
                className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md min-w-0"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Balance preview
                  </h2>
                  <span
                    id="preview-depot-label"
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    East Depot
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-sm pb-xs border-b border-light-outline-variant">
                  <span
                    className="col-span-4 font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Balance
                  </span>
                  <span
                    className="col-span-4 text-right font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Current
                  </span>
                  <span
                    className="col-span-4 text-right font-label text-label-sm text-light-on-surface"
                    data-design-text-token="label-sm"
                  >
                    After receipt
                  </span>
                </div>
                <div className="flex flex-col divide-y divide-light-outline-variant">
                  <div className="py-sm grid grid-cols-12 items-center gap-sm">
                    <span className="col-span-4 font-body text-body-md text-light-on-surface">On hand</span>
                    <span
                      id="cur-onhand"
                      className="col-span-4 text-right font-body text-body-lg text-light-on-surface-variant tabular-nums"
                    >
                      300 L
                    </span>
                    <div className="col-span-4 text-right">
                      <span
                        id="after-onhand"
                        className="inline-block px-sm py-xs rounded-sm bg-light-primary-container font-headline text-body-lg font-bold text-light-on-primary-container tabular-nums"
                      >
                        350 L
                      </span>
                    </div>
                  </div>
                  <div className="py-sm grid grid-cols-12 items-center gap-sm">
                    <span className="col-span-4 font-body text-body-md text-light-on-surface">Reserved</span>
                    <span
                      id="cur-reserved"
                      className="col-span-4 text-right font-body text-body-lg text-light-on-surface-variant tabular-nums"
                    >
                      60 L
                    </span>
                    <span
                      id="after-reserved"
                      className="col-span-4 text-right font-body text-body-lg text-light-on-surface-variant tabular-nums"
                    >
                      60 L
                    </span>
                  </div>
                  <div className="py-sm grid grid-cols-12 items-center gap-sm">
                    <span className="col-span-4 font-label text-label-md text-light-on-surface">
                      Available
                    </span>
                    <span
                      id="cur-available"
                      className="col-span-4 text-right font-body text-body-lg text-light-on-surface-variant tabular-nums"
                    >
                      240 L
                    </span>
                    <div className="col-span-4 text-right">
                      <span
                        id="after-available"
                        className="inline-block px-sm py-xs rounded-sm bg-light-primary-container font-headline text-body-lg font-bold text-light-on-primary-container tabular-nums"
                      >
                        290 L
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  id="submit-receipt-btn"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  data-design-text-token="label-lg"
                >
                  Add 50 L to East Depot
                </button>
              </section>
            </form>
          </main>
        </div>
      </div>
      <div
        id="confirm-receipt-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md bg-light-on-surface/50"
      >
        <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
          <h2
            id="confirm-dialog-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Confirm stock receipt
          </h2>
          <p
            id="confirm-dialog-body"
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            Add 50 L of drinking water to East Depot? On hand will rise from 300 L to 350 L.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-sm">
            <button
              type="button"
              id="cancel-confirm-btn"
              className="min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              id="final-confirm-btn"
              className="min-h-2xl px-lg py-sm rounded-md border border-light-primary bg-light-primary text-light-on-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm and save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
