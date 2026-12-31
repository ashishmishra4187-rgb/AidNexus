import { Link } from 'react-router-dom'
import { setup } from './FleetPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function FleetPage() {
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
                Dispatcher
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/fleet"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                Dispatch vehicles & cargo capacity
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
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
            <div className="flex flex-col gap-md">
              <h1
                className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                data-design-text-token="display-lg-mobile"
              >
                Fleet
              </h1>
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col sm:flex-row sm:items-end justify-between gap-md">
                <div className="flex flex-col gap-xs flex-1 min-w-0">
                  <label
                    htmlFor="fleet-org-filter"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    Organization
                  </label>
                  <select
                    id="fleet-org-filter"
                    className="w-full sm:max-w-sm min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    defaultValue="all"
                  >
                    <option value="all">All organizations</option>
                    <option value="yamuna-relief">Yamuna Relief Foundation</option>
                    <option value="east-delhi-trust">East Delhi Aid Trust</option>
                  </select>
                </div>
                <button
                  type="button"
                  id="add-vehicle-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
                  data-design-text-token="label-lg"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    add
                  </span>
                  <span>Add vehicle</span>
                </button>
              </div>
            </div>
            <div
              id="variant-save-failed"
              role="alert"
              hidden
              className="bg-critical-container border border-light-outline-variant rounded-md p-md flex items-start gap-sm"
            >
              <span
                className="material-symbols-outlined text-body-lg text-critical mt-xs shrink-0"
                aria-hidden="true"
              >
                error
              </span>
              <p
                className="font-body text-body-md text-on-critical-container"
                data-design-text-token="body-md"
              >
                Could not save the new vehicle. The existing fleet list has not been changed.
              </p>
            </div>
            <section
              id="variant-fleet-empty"
              aria-label="No vehicles"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md"
            >
              <p
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                No vehicles registered for this organization yet.
              </p>
              <button
                type="button"
                id="add-first-vehicle-btn"
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Add first vehicle
              </button>
            </section>
            <section
              aria-label="Vehicle list"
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
                        Registration
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface-variant"
                      >
                        Organization
                      </th>
                      <th
                        scope="col"
                        className="px-md py-md font-label text-label-md text-light-on-surface-variant text-right"
                      >
                        Capacity (kg)
                      </th>
                      <th
                        scope="col"
                        className="px-lg py-md font-label text-label-md text-light-on-surface-variant text-right"
                      >
                        Availability
                      </th>
                    </tr>
                  </thead>
                  <tbody id="desktop-fleet-body" className="divide-y divide-light-outline-variant">
                    <tr
                      className="fleet-row hover:bg-light-surface-ground transition-colors"
                      data-org="yamuna-relief"
                    >
                      <td className="px-lg py-md font-headline text-title-lg text-light-on-surface tracking-wider break-words max-w-xs">
                        DEMO-07
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface">
                        Yamuna Relief Foundation
                      </td>
                      <td className="px-md py-md text-right font-headline text-title-lg text-light-on-surface tabular-nums">
                        500 kg
                      </td>
                      <td className="px-lg py-md text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            check_circle
                          </span>
                          Available
                        </span>
                      </td>
                    </tr>
                    <tr
                      className="fleet-row hover:bg-light-surface-ground transition-colors"
                      data-org="yamuna-relief"
                    >
                      <td className="px-lg py-md font-headline text-title-lg text-light-on-surface tracking-wider break-words max-w-xs">
                        DL-01-REL-442
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface">
                        Yamuna Relief Foundation
                      </td>
                      <td className="px-md py-md text-right font-headline text-title-lg text-light-on-surface tabular-nums">
                        1,200 kg
                      </td>
                      <td className="px-lg py-md text-right">
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            local_shipping
                          </span>
                          On route
                        </span>
                      </td>
                    </tr>
                    <tr
                      className="fleet-row hover:bg-light-surface-ground transition-colors"
                      data-org="east-delhi-trust"
                    >
                      <td className="px-lg py-md font-headline text-title-lg text-light-on-surface tracking-wider break-words max-w-xs">
                        UP-14-VAN-09
                      </td>
                      <td className="px-md py-md font-body text-body-md text-light-on-surface">
                        East Delhi Aid Trust
                      </td>
                      <td className="px-md py-md text-right font-headline text-title-lg text-light-on-surface tabular-nums">
                        800 kg
                      </td>
                      <td className="px-lg py-md text-right" />
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section
              id="mobile-fleet-list"
              aria-label="Vehicle cards"
              className="lg:hidden flex flex-col gap-sm"
            >
              <div
                className="mobile-fleet-card bg-light-surface border border-light-outline-variant rounded-md p-md flex items-center justify-between gap-md"
                data-org="yamuna-relief"
              >
                <div className="flex flex-col gap-xs min-w-0">
                  <span className="font-headline text-title-lg text-light-on-surface tracking-wider break-words">
                    DEMO-07
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Yamuna Relief Foundation
                  </span>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm self-start">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    Available
                  </span>
                </div>
                <span
                  className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums shrink-0"
                  data-design-text-token="display-lg-mobile"
                >
                  500 kg
                </span>
              </div>
              <div
                className="mobile-fleet-card bg-light-surface border border-light-outline-variant rounded-md p-md flex items-center justify-between gap-md"
                data-org="yamuna-relief"
              >
                <div className="flex flex-col gap-xs min-w-0">
                  <span className="font-headline text-title-lg text-light-on-surface tracking-wider break-words">
                    DL-01-REL-442
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Yamuna Relief Foundation
                  </span>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm self-start">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      local_shipping
                    </span>
                    On route
                  </span>
                </div>
                <span
                  className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums shrink-0"
                  data-design-text-token="display-lg-mobile"
                >
                  1,200 kg
                </span>
              </div>
              <div
                className="mobile-fleet-card bg-light-surface border border-light-outline-variant rounded-md p-md flex items-center justify-between gap-md"
                data-org="east-delhi-trust"
              >
                <div className="flex flex-col gap-xs min-w-0">
                  <span className="font-headline text-title-lg text-light-on-surface tracking-wider break-words">
                    UP-14-VAN-09
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    East Delhi Aid Trust
                  </span>
                </div>
                <span
                  className="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums shrink-0"
                  data-design-text-token="display-lg-mobile"
                >
                  800 kg
                </span>
              </div>
            </section>
          </main>
        </div>
      </div>
      <div
        id="vehicle-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-drawer-title"
        hidden
        className="fixed inset-0 z-40 flex justify-end bg-light-on-surface/40"
      >
        <div className="w-full lg:w-[480px] h-full bg-light-surface border-l border-light-outline-variant flex flex-col overflow-y-auto">
          <div className="sticky top-0 z-10 h-header-h px-md lg:px-lg bg-light-surface border-b border-light-outline-variant flex items-center justify-between gap-md shrink-0">
            <h2
              id="vehicle-drawer-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Add vehicle
            </h2>
            <button
              type="button"
              id="close-vehicle-drawer-btn"
              aria-label="Close add vehicle drawer"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <form id="add-vehicle-form" noValidate className="flex-1 p-md lg:p-lg flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="drawer-org-select"
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Organization
              </label>
              <select
                id="drawer-org-select"
                className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                defaultValue="yamuna-relief"
              >
                <option value="yamuna-relief">Yamuna Relief Foundation</option>
                <option value="east-delhi-trust">East Delhi Aid Trust</option>
                <option value="unavailable-org">Seva Water Network (Awaiting verification)</option>
              </select>
              <p
                id="drawer-org-error"
                role="alert"
                hidden
                className="font-body text-body-md text-critical"
                data-design-text-token="body-md"
              >
                This organization is awaiting verification and cannot register vehicles yet.
              </p>
            </div>
            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <label
                  htmlFor="drawer-reg-input"
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Registration
                </label>
                <span
                  id="reg-char-count"
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                >
                  40 left
                </span>
              </div>
              <input
                id="drawer-reg-input"
                type="text"
                maxLength={40}
                placeholder="e.g. DEMO-08"
                className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tracking-wider focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
              <p
                id="drawer-reg-error"
                role="alert"
                hidden
                className="font-body text-body-md text-critical"
                data-design-text-token="body-md"
              >
                Enter a vehicle registration.
              </p>
            </div>
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="drawer-cap-input"
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Maximum load in kg
              </label>
              <input
                id="drawer-cap-input"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                placeholder="500"
                aria-describedby="cap-hint drawer-cap-error"
                className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
              <p
                id="cap-hint"
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                Enter cargo weight only
              </p>
              <p
                id="drawer-cap-error"
                role="alert"
                hidden
                className="font-body text-body-md text-critical"
                data-design-text-token="body-md"
              >
                Enter a positive whole number in kg.
              </p>
            </div>
            <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">Summary</span>
              <span
                id="drawer-summary-reg"
                className="font-headline text-title-lg text-light-on-surface tracking-wider break-words"
              >
                —
              </span>
              <span
                id="drawer-summary-meta"
                className="font-body text-body-md text-light-on-surface-variant tabular-nums"
              >
                Yamuna Relief Foundation · — kg
              </span>
            </div>
            <div className="pt-sm mt-auto border-t border-light-outline-variant">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Save vehicle
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
