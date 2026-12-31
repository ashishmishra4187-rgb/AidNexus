import { Link } from 'react-router-dom'
import { setup } from './AssignDeliveryPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function AssignDeliveryPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/delivery-monitor"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                  Dispatch
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Assign delivery
                </span>
              </div>
            </div>
            <button
              type="button"
              id="refresh-choices-header"
              aria-label="Refresh volunteer and vehicle availability"
              className="inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
            >
              <span
                className="material-symbols-outlined text-light-on-surface-variant"
                style={{ fontSize: '18px' }}
                aria-hidden="true"
              >
                refresh
              </span>
              <span className="hidden sm:inline">Refresh choices</span>
            </button>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
              <div className="flex flex-col gap-xs max-w-prose">
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Assign delivery
                </h1>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Confirm the accepted load, pair a volunteer with an eligible vehicle, and verify the
                  dispatch slip before release.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Dispatch state">
                <button
                  type="button"
                  data-state-btn="ready"
                  aria-pressed="true"
                  className="min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Ready (A-61)
                </button>
                <button
                  type="button"
                  data-state-btn="unaccepted"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Missing acceptance
                </button>
                <button
                  type="button"
                  data-state-btn="vehicle-taken"
                  aria-pressed="false"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Vehicle taken
                </button>
              </div>
            </div>
            <div
              id="banner-vehicle-taken"
              hidden
              role="alert"
              className="p-md rounded-lg bg-high-container border border-high flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-high shrink-0 mt-0.5" aria-hidden="true">
                  warning
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-high-container">
                    Vehicle no longer available
                  </span>
                  <span className="font-body text-body-md text-on-high-container">
                    DL-01-AN-402 was just assigned to another dispatch. Refresh choices to select an available
                    vehicle.
                  </span>
                </div>
              </div>
              <button
                type="button"
                id="banner-refresh-btn"
                className="min-h-2xl px-md rounded-md border border-high bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
              >
                Refresh choices
              </button>
            </div>
            <div
              id="banner-missing-acceptance"
              hidden
              role="alert"
              className="p-md rounded-lg bg-critical-container border border-critical flex items-start gap-sm"
            >
              <span className="material-symbols-outlined text-critical shrink-0 mt-0.5" aria-hidden="true">
                block
              </span>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-critical-container">
                  Provider acceptance required
                </span>
                <span className="font-body text-body-md text-on-critical-container">
                  Allocation A-62 is still Reserved and has not been accepted by East Depot. Assignment is
                  disabled until acceptance is recorded.
                </span>
              </div>
            </div>
            <section
              id="panel-success-d61"
              hidden
              aria-live="polite"
              className="p-lg rounded-lg bg-light-primary-container border border-light-primary flex flex-col lg:flex-row lg:items-center lg:justify-between gap-md"
            >
              <div className="flex items-start gap-md">
                <span
                  className="material-symbols-outlined text-light-primary shrink-0 mt-0.5"
                  style={{ fontSize: '24px' }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-xs">
                  <div className="flex flex-wrap items-center gap-sm">
                    <h2 className="font-headline text-title-lg text-light-on-primary-container tabular-nums">
                      Delivery D-61 assigned
                    </h2>
                    <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-sm">
                      Assigned · Awaiting pickup
                    </span>
                  </div>
                  <p
                    id="success-summary-line"
                    className="font-body text-body-md text-light-on-primary-container"
                  >
                    A-61 (60 L Drinking water, 60 kg) from East Depot to Civil Lines (R-104) assigned to Priya
                    Sharma in DL-01-AN-402.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-sm shrink-0">
                <Link
                  className="inline-flex items-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/delivery-monitor"
                >
                  <span>Open D-61 in delivery monitor</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <button
                  type="button"
                  id="reset-to-assign-btn"
                  className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Back to slip
                </button>
              </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <div className="lg:col-span-7 flex flex-col gap-lg">
                <section
                  aria-labelledby="heading-accepted-load"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                        1
                      </span>
                      <h2
                        id="heading-accepted-load"
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Accepted load
                      </h2>
                    </div>
                    <span
                      id="load-status-badge"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '16px' }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>Accepted</span>
                    </span>
                  </div>
                  <div className="p-md flex flex-col gap-md">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs">
                      <div className="flex items-baseline gap-sm flex-wrap">
                        <span
                          id="alloc-ref-display"
                          className="font-headline text-title-lg text-light-on-surface tabular-nums"
                        >
                          A-61
                        </span>
                        <span className="font-body text-body-lg text-light-on-surface">
                          60 L Drinking water
                        </span>
                      </div>
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        Sample load: 60 kg
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm border-t border-light-outline-variant">
                      <div className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Pickup site
                        </span>
                        <span className="font-label text-label-md text-light-on-surface">East Depot</span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          Gate 2, Yamuna Vihar · Bay 4
                        </span>
                      </div>
                      <div className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Destination preview
                        </span>
                        <span className="font-label text-label-md text-light-on-surface tabular-nums">
                          Civil Lines · R-104
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          50 people · High urgency
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
                <section
                  aria-labelledby="heading-volunteer"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                        2
                      </span>
                      <h2
                        id="heading-volunteer"
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Who is going
                      </h2>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      3 volunteers on shift
                    </span>
                  </div>
                  <div
                    className="p-md flex flex-col gap-sm"
                    role="radiogroup"
                    aria-labelledby="heading-volunteer"
                  >
                    <label className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-primary bg-light-primary-container/30 cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary">
                      <div className="flex items-center gap-md min-w-0">
                        <input
                          type="radio"
                          name="volunteer"
                          defaultValue="Priya Sharma"
                          data-phone="+91 98104 22190"
                          defaultChecked
                          className="w-5 h-5 text-light-primary border-light-outline-variant focus:ring-light-primary"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-label text-label-md text-light-on-surface">Priya Sharma</span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            At East Depot · 0 active trips
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shrink-0">
                        Ready
                      </span>
                    </label>
                    <label className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary">
                      <div className="flex items-center gap-md min-w-0">
                        <input
                          type="radio"
                          name="volunteer"
                          defaultValue="Vikram Patel"
                          data-phone="+91 98112 77405"
                          className="w-5 h-5 text-light-primary border-light-outline-variant focus:ring-light-primary"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-label text-label-md text-light-on-surface">Vikram Patel</span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            1.2 km from East Depot · 0 active trips
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm shrink-0">
                        Available
                      </span>
                    </label>
                    <label className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary">
                      <div className="flex items-center gap-md min-w-0">
                        <input
                          type="radio"
                          name="volunteer"
                          defaultValue="Meera Nair"
                          data-phone="+91 98188 30914"
                          className="w-5 h-5 text-light-primary border-light-outline-variant focus:ring-light-primary"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-label text-label-md text-light-on-surface">Meera Nair</span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            Returning from North Depot · ETA 10 min
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm shrink-0">
                        Standby
                      </span>
                    </label>
                  </div>
                </section>
                <section
                  aria-labelledby="heading-vehicle"
                  className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                        3
                      </span>
                      <h2
                        id="heading-vehicle"
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        What they will drive
                      </h2>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      2 eligible · 2 unsuitable
                    </span>
                  </div>
                  <div className="p-md flex flex-col gap-md">
                    <div className="flex flex-col gap-sm" role="radiogroup" aria-labelledby="heading-vehicle">
                      <label
                        id="vehicle-card-402"
                        className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-primary bg-light-primary-container/30 cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary"
                      >
                        <div className="flex items-center gap-md min-w-0">
                          <input
                            type="radio"
                            name="vehicle"
                            defaultValue="DL-01-AN-402"
                            data-type="Pickup van"
                            data-capacity="500"
                            defaultChecked
                            className="w-5 h-5 text-light-primary border-light-outline-variant focus:ring-light-primary shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md text-light-on-surface tabular-nums">
                              DL-01-AN-402
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              Pickup van · Parked at East Depot
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                          500 kg cap
                        </span>
                      </label>
                      <label
                        id="vehicle-card-118"
                        className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary"
                      >
                        <div className="flex items-center gap-md min-w-0">
                          <input
                            type="radio"
                            name="vehicle"
                            defaultValue="DL-04-AN-118"
                            data-type="Cargo tricycle"
                            data-capacity="120"
                            className="w-5 h-5 text-light-primary border-light-outline-variant focus:ring-light-primary shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md text-light-on-surface tabular-nums">
                              DL-04-AN-118
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              Cargo tricycle · Parked at East Depot
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                          120 kg cap
                        </span>
                      </label>
                      <div className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface-muted opacity-80">
                        <div className="flex items-center gap-md min-w-0">
                          <input
                            type="radio"
                            name="vehicle"
                            defaultValue="DL-02-AN-209"
                            disabled
                            className="w-5 h-5 text-light-on-surface-variant border-light-outline-variant cursor-not-allowed shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                              DL-02-AN-209
                            </span>
                            <span className="font-body text-body-md text-critical">
                              Disabled: 60 kg load exceeds 40 kg scooter box capacity by 20 kg.
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                          40 kg cap
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface-muted opacity-80">
                        <div className="flex items-center gap-md min-w-0">
                          <input
                            type="radio"
                            name="vehicle"
                            defaultValue="DL-09-AN-881"
                            disabled
                            className="w-5 h-5 text-light-on-surface-variant border-light-outline-variant cursor-not-allowed shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                              DL-09-AN-881
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              Disabled: Already assigned to D-58 (in transit until 15:40 IST).
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                          1,200 kg cap
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm border-t border-light-outline-variant">
                      <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm">
                        <div className="flex items-center justify-between gap-sm">
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            Capacity check
                          </span>
                          <span
                            id="capacity-ratio-label"
                            className="font-label text-label-sm text-light-on-surface tabular-nums"
                          >
                            60 kg / 500 kg
                          </span>
                        </div>
                        <div
                          className="w-full h-2 rounded-full bg-light-outline-variant overflow-hidden"
                          role="progressbar"
                          aria-valuenow={60}
                          aria-valuemin={0}
                          aria-valuemax={500}
                          aria-label="Vehicle payload capacity used"
                        >
                          <div
                            id="capacity-bar-fill"
                            className="h-full bg-light-primary rounded-full"
                            style={{ width: '12%' }}
                          />
                        </div>
                        <span
                          id="capacity-remaining-label"
                          className="font-label text-label-md text-light-on-surface tabular-nums"
                        >
                          440 kg remaining
                        </span>
                      </div>
                      <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          Route estimate
                        </span>
                        <span className="font-label text-label-md text-light-on-surface tabular-nums">
                          4.8 km · ~16 min
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          East Depot → Civil Lines (clear of active closures)
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <aside
                aria-labelledby="heading-dispatch-slip"
                className="lg:col-span-5 lg:sticky lg:top-20 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                  <div className="flex flex-col">
                    <h2
                      id="heading-dispatch-slip"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Dispatch slip
                    </h2>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Read aloud to confirm before release
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    receipt_long
                  </span>
                </div>
                <div className="p-md flex flex-col gap-md">
                  <dl className="flex flex-col gap-sm text-body-md">
                    <div className="flex items-start justify-between gap-md py-xs border-b border-light-outline-variant">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Allocation</dt>
                      <dd
                        id="slip-allocation"
                        className="font-label text-label-md text-light-on-surface text-right tabular-nums"
                      >
                        A-61 (Accepted)
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-md py-xs border-b border-light-outline-variant">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Warehouse</dt>
                      <dd className="font-label text-label-md text-light-on-surface text-right">
                        East Depot · Gate 2, Yamuna Vihar
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-md py-xs border-b border-light-outline-variant">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Destination</dt>
                      <dd className="font-label text-label-md text-light-on-surface text-right tabular-nums">
                        Civil Lines · R-104 (50 people)
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-md py-xs border-b border-light-outline-variant">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Load</dt>
                      <dd className="font-label text-label-md text-light-on-surface text-right tabular-nums">
                        60 L Drinking water (60 kg)
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-md py-xs border-b border-light-outline-variant">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Volunteer</dt>
                      <dd
                        id="slip-volunteer"
                        className="font-label text-label-md text-light-on-surface text-right"
                      >
                        Priya Sharma
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-md py-xs">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">Vehicle</dt>
                      <dd
                        id="slip-vehicle"
                        className="font-label text-label-md text-light-on-surface text-right tabular-nums"
                      >
                        DL-01-AN-402 · Pickup van (440 kg remaining)
                      </dd>
                    </div>
                  </dl>
                  <p id="assign-disabled-reason" hidden className="font-body text-body-md text-critical">
                    Assignment unavailable: resolve the highlighted issue above before dispatching.
                  </p>
                  <button
                    type="button"
                    id="assign-delivery-btn"
                    className="w-full min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                  >
                    Assign delivery
                  </button>
                  <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                    Creates delivery D-61 and notifies the assigned volunteer.
                  </p>
                </div>
              </aside>
            </div>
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
          <nav
            aria-label="Mobile workspace sections"
            className="flex-1 p-md flex flex-col gap-xs overflow-y-auto"
          >
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/command-center"
            >
              Overview
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/operations-map"
            >
              Map
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/review-queue"
            >
              Requests
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/matching-workspace"
            >
              Matching
            </Link>
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              to="/delivery-monitor"
            >
              Dispatch
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/resource-catalog"
            >
              Resources
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/users-and-permissions"
            >
              People
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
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
