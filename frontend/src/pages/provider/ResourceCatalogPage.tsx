import { Link } from 'react-router-dom'
import { setup } from './ResourceCatalogPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ResourceCatalogPage() {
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
                Shift Lead
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Administrator
            </span>
          </div>
          <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/provider-overview"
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
              to="/my-requests"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inbox
              </span>
              <span>Requests</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/resource-catalog"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                  Resources
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Resource catalog
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col gap-xs max-w-prose">
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Resource catalog
              </h1>
              <p
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Define the exact unit people will request and how much each unit weighs. A litre of water and
                a sealed case travel differently.
              </p>
            </div>
            <div
              id="save-success-banner"
              hidden
              role="status"
              className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p id="save-success-text" className="font-body text-body-md" data-design-text-token="body-md">
                  Resource added to catalog.
                </p>
              </div>
              <button
                type="button"
                id="dismiss-success-btn"
                aria-label="Dismiss confirmation"
                className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-on-success-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section aria-label="Catalog resources" className="lg:col-span-7 flex flex-col gap-lg min-w-0">
                <div className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div>
                      <h2
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Consumables
                      </h2>
                      <p
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Issued once and used on site.
                      </p>
                    </div>
                    <span
                      id="consumables-count"
                      className="shrink-0 whitespace-nowrap px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      4 items
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-ground">
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Resource
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Unit
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Handling
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold text-right"
                          >
                            Weight
                          </th>
                        </tr>
                      </thead>
                      <tbody id="consumables-tbody" className="divide-y divide-light-outline-variant" />
                    </table>
                  </div>
                </div>
                <div className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div>
                      <h2
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Reusable equipment
                      </h2>
                      <p
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Tracked for return after the response phase.
                      </p>
                    </div>
                    <span
                      id="reusable-count"
                      className="shrink-0 whitespace-nowrap px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      3 items
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-ground">
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Resource
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Unit
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold"
                          >
                            Handling
                          </th>
                          <th
                            scope="col"
                            className="py-sm px-sm sm:px-md font-label text-label-sm text-light-on-surface-variant font-semibold text-right"
                          >
                            Weight
                          </th>
                        </tr>
                      </thead>
                      <tbody id="reusable-tbody" className="divide-y divide-light-outline-variant" />
                    </table>
                  </div>
                </div>
              </section>
              <section
                id="create-resource-panel"
                aria-labelledby="create-resource-heading"
                className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                  <h2
                    id="create-resource-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Create resource
                  </h2>
                  <button
                    type="button"
                    id="clear-form-btn"
                    className="inline-flex items-center min-h-2xl px-sm rounded-md text-light-primary hover:bg-light-surface-ground font-label text-label-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Clear form
                  </button>
                </div>
                <form id="create-resource-form" noValidate className="p-md flex flex-col gap-md">
                  <div
                    id="form-error-summary"
                    hidden
                    role="alert"
                    className="p-md rounded-md bg-critical-container border border-light-outline-variant text-on-critical-container flex items-start gap-sm"
                  >
                    <span
                      className="material-symbols-outlined shrink-0 mt-xs"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      error
                    </span>
                    <p
                      id="form-error-summary-text"
                      className="font-body text-body-md"
                      data-design-text-token="body-md"
                    >
                      Complete all required fields and enter a weight greater than 0 g.
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="resource-name"
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Name
                    </label>
                    <input
                      id="resource-name"
                      name="name"
                      type="text"
                      defaultValue="Drinking water"
                      autoComplete="off"
                      className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      id="name-error"
                      hidden
                      className="font-label text-label-sm text-critical"
                      data-design-text-token="label-sm"
                    >
                      Enter a resource name.
                    </p>
                    <div
                      id="similar-name-notice"
                      className="mt-xs p-sm rounded-md bg-medium-container border border-light-outline-variant text-on-medium-container flex items-start gap-sm"
                    >
                      <span
                        className="material-symbols-outlined shrink-0"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        info
                      </span>
                      <p
                        id="similar-name-text"
                        className="font-body text-body-md"
                        data-design-text-token="body-md"
                      >
                        "Drinking water" is already in the catalog. Check existing entries before adding
                        another.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="resource-unit"
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Unit
                    </label>
                    <input
                      id="resource-unit"
                      name="unit"
                      type="text"
                      defaultValue="L"
                      autoComplete="off"
                      className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Choose the unit people will request. Example: L, pack or item.
                    </p>
                    <p
                      id="unit-error"
                      hidden
                      className="font-label text-label-sm text-critical"
                      data-design-text-token="label-sm"
                    >
                      Enter a request unit such as L, pack, or item.
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="resource-weight"
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Weight per unit
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="resource-weight"
                        name="weightGrams"
                        type="number"
                        min="1"
                        step="1"
                        defaultValue="1000"
                        inputMode="numeric"
                        aria-describedby="weight-conversion-hint"
                        className="w-full min-h-2xl pl-md pr-xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <span
                        className="pointer-events-none absolute right-md font-label text-label-md text-light-on-surface-variant font-semibold"
                        aria-hidden="true"
                      >
                        g
                      </span>
                    </div>
                    <p
                      id="weight-conversion-hint"
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      1,000 g = 1 kg per unit · 60 units weigh 60 kg
                    </p>
                    <p
                      id="weight-error"
                      hidden
                      className="font-label text-label-sm text-critical"
                      data-design-text-token="label-sm"
                    >
                      Enter a positive weight greater than 0 g.
                    </p>
                  </div>
                  <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex items-start justify-between gap-md">
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="resource-reusable"
                        className="font-label text-label-md text-light-on-surface font-semibold cursor-pointer"
                        data-design-text-token="label-md"
                      >
                        Reusable equipment
                      </label>
                      <p
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Reusable items may need to come back after issue.
                      </p>
                    </div>
                    <button
                      type="button"
                      id="resource-reusable"
                      role="switch"
                      aria-checked="false"
                      aria-label="Reusable equipment"
                      className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border border-light-outline-variant bg-light-surface-muted transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        id="reusable-thumb"
                        className="pointer-events-none inline-block h-5 w-5 translate-x-1 rounded-full bg-light-on-surface-variant transition-transform"
                      />
                    </button>
                  </div>
                  <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end gap-sm">
                    <button
                      type="submit"
                      id="submit-resource-btn"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>Review and save</span>
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </main>
        </div>
      </div>
      <div
        id="confirm-unit-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div id="confirm-unit-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-unit-title"
          className="relative z-10 w-full max-w-[440px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col gap-xs">
            <h2
              id="confirm-unit-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Confirm unit before saving
            </h2>
            <p
              id="confirm-unit-body"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              People will request Drinking water in L (1,000 g per unit).
            </p>
          </div>
          <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">Resource</span>
              <span
                id="confirm-summary-name"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                Drinking water
              </span>
            </div>
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">Request unit</span>
              <span
                id="confirm-summary-unit"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                L
              </span>
            </div>
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">60-unit load</span>
              <span
                id="confirm-summary-weight"
                className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
              >
                60 kg
              </span>
            </div>
          </div>
          <div className="flex items-center justify-end gap-sm pt-sm">
            <button
              type="button"
              id="confirm-unit-cancel"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Edit details
            </button>
            <button
              type="button"
              id="confirm-unit-save"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm and save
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
              to="/provider-overview"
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
              to="/my-requests"
            >
              Requests
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
