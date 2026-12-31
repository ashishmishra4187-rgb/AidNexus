import { Link } from 'react-router-dom'
export default function HomeDashboardPage() {
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Primary navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/citizen-home"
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
            <span
              data-component-id="badge-demo"
              data-component-type="badge"
              data-component-variant="status"
              role="status"
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface-variant"
            >
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Demo
              </span>
            </span>
          </div>
          <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <div className="flex flex-col">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Signed-in role
              </span>
              <span
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Resident
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                person
              </span>
              Verified
            </span>
          </div>
          <nav aria-label="Dashboard sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/citizen-home"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                home
              </span>
              <span>Home</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/request-assistance"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                edit_note
              </span>
              <span>Request help</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/my-requests"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                assignment
              </span>
              <span>My requests</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/shelter-finder"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                location_on
              </span>
              <span>Shelters</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/screens"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                more_horiz
              </span>
              <span>More</span>
            </Link>
          </nav>
          <div className="p-md border-t border-light-outline-variant">
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Delhi Flood Exercise · IST (24h)
            </p>
          </div>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-lg flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                className="lg:hidden inline-flex items-center gap-xs min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="AidNexus home"
                to="/citizen-home"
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
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
              <span className="hidden sm:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-body-md text-light-primary"
                  aria-hidden="true"
                >
                  info
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Demonstration only
                </span>
              </span>
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <button
                data-component-id="button-icon"
                data-component-type="button"
                data-component-variant="icon"
                type="button"
                aria-label="Notifications (2 unread)"
                className="relative inline-flex items-center justify-center min-h-2xl min-w-2xl bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  notifications
                </span>
                <span
                  data-component-id="badge-numeric"
                  data-component-type="badge"
                  data-component-variant="numeric"
                  aria-hidden="true"
                  className="absolute -top-xs -right-xs px-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
                  data-design-text-token="label-sm"
                >
                  2
                </span>
              </button>
              <button
                type="button"
                aria-label="Account: Asha Verma"
                className="inline-flex items-center gap-sm min-h-2xl px-sm sm:px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                  Asha Verma
                </span>
              </button>
            </div>
          </header>
          <div className="sm:hidden bg-light-surface border-b border-light-outline-variant px-md py-sm">
            <div role="region" aria-label="Demonstration notice" className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                info
              </span>
              <p
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                <strong
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Demonstration only.
                </strong>{' '}
                Sample data for Delhi flood exercise.
              </p>
            </div>
          </div>
          <main className="flex-1 w-full max-w-7xl mx-auto px-md lg:px-lg py-lg pb-3xl lg:pb-xl flex flex-col gap-lg">
            <section
              aria-labelledby="page-title"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-md"
            >
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-sm">
                  <h1
                    id="page-title"
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    Home
                  </h1>
                  <span
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm"
                    data-design-text-token="label-sm"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      science
                    </span>
                    Demo data
                  </span>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                  data-design-text-token="body-md"
                >
                  Zone: Central Yamuna Sector · Updated 14:30 IST
                </p>
              </div>
              <div className="flex items-center gap-sm">
                <Link
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/request-assistance"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    add_circle
                  </span>
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Request help
                  </span>
                </Link>
              </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <div className="lg:col-span-8 flex flex-col gap-lg">
                <section
                  aria-labelledby="requests-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-sm border-b border-light-outline-variant pb-md">
                    <div className="flex items-center gap-sm">
                      <h2
                        id="requests-heading"
                        className="font-title text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        My active requests
                      </h2>
                      <span
                        className="px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Demo
                      </span>
                    </div>
                    <Link
                      className="inline-flex items-center min-h-2xl px-sm font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/my-requests"
                    >
                      View all
                    </Link>
                  </div>
                  <article className="border border-light-outline-variant rounded-md p-md flex flex-col gap-md bg-light-surface">
                    <div className="flex flex-wrap items-center justify-between gap-sm">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums"
                          data-design-text-token="label-md"
                        >
                          REQ-4821
                        </span>
                        <span
                          data-component-id="badge-critical"
                          data-component-type="badge"
                          data-component-variant="error"
                          role="status"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            error
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Critical urgency
                          </span>
                        </span>
                      </div>
                      <span
                        role="status"
                        className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-body-md text-light-primary"
                          aria-hidden="true"
                        >
                          local_shipping
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          Dispatched
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                      <div className="flex flex-col gap-xs">
                        <h3
                          className="font-label text-label-lg text-light-on-surface"
                          data-design-text-token="label-lg"
                        >
                          Drinking water · 20 litres
                        </h3>
                        <p
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          Household of 4 · Submitted 14:15 IST · North Relief Point (1.2 km)
                        </p>
                      </div>
                      <Link
                        className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                        data-design-text-token="label-md"
                        to="/request-timeline"
                      >
                        Track request
                      </Link>
                    </div>
                  </article>
                  <article className="border border-light-outline-variant rounded-md p-md flex flex-col gap-md bg-light-surface">
                    <div className="flex flex-wrap items-center justify-between gap-sm">
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className="font-label text-label-md text-light-on-surface tabular-nums"
                          data-design-text-token="label-md"
                        >
                          REQ-4790
                        </span>
                        <span
                          data-component-id="badge-medium"
                          data-component-type="badge"
                          data-component-variant="warning"
                          role="status"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            schedule
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Medium urgency
                          </span>
                        </span>
                      </div>
                      <span
                        data-component-id="badge-success"
                        data-component-type="badge"
                        data-component-variant="success"
                        role="status"
                        className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          check_circle
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          Delivered
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                      <div className="flex flex-col gap-xs">
                        <h3
                          className="font-label text-label-lg text-light-on-surface"
                          data-design-text-token="label-lg"
                        >
                          Dry rations · 5 kg
                        </h3>
                        <p
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          Household of 4 · Delivered 11:40 IST · Central Camp B (2.4 km)
                        </p>
                      </div>
                      <Link
                        className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                        data-design-text-token="label-md"
                        to="/request-timeline"
                      >
                        View receipt
                      </Link>
                    </div>
                  </article>
                </section>
                <section
                  aria-labelledby="shelters-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-sm border-b border-light-outline-variant pb-md">
                    <div className="flex items-center gap-sm">
                      <h2
                        id="shelters-heading"
                        className="font-title text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Nearby shelters and relief points
                      </h2>
                      <span
                        className="px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Demo
                      </span>
                    </div>
                    <Link
                      className="inline-flex items-center min-h-2xl px-sm font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/shelter-finder"
                    >
                      All shelters
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md items-stretch">
                    <article className="h-full border border-light-outline-variant rounded-md p-md flex flex-col justify-between gap-md">
                      <div className="flex flex-col gap-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <h3
                            className="font-label text-label-lg text-light-on-surface"
                            data-design-text-token="label-lg"
                          >
                            North Relief Point
                          </h3>
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              check_circle
                            </span>
                            Open
                          </span>
                        </div>
                        <p
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          1.2 km · Drinking water (400 litres) · Checked 14:10 IST
                        </p>
                      </div>
                      <Link
                        className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                        data-design-text-token="label-md"
                        to="/shelter-finder"
                      >
                        View details
                      </Link>
                    </article>
                    <article className="h-full border border-light-outline-variant rounded-md p-md flex flex-col justify-between gap-md">
                      <div className="flex flex-col gap-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <h3
                            className="font-label text-label-lg text-light-on-surface"
                            data-design-text-token="label-lg"
                          >
                            East Yamuna Shelter
                          </h3>
                          <span
                            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                            data-design-text-token="label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              check_circle
                            </span>
                            Open
                          </span>
                        </div>
                        <p
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          2.8 km · Dry rations (120 kg) · Shelter space available
                        </p>
                      </div>
                      <Link
                        className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                        data-design-text-token="label-md"
                        to="/shelter-finder"
                      >
                        View details
                      </Link>
                    </article>
                  </div>
                </section>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-lg">
                <section
                  aria-labelledby="quick-action-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
                >
                  <h2
                    id="quick-action-heading"
                    className="font-title text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Need shelter or water now?
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-lg"
                  >
                    Check open relief points near Central Yamuna Sector or submit a new supply request.
                  </p>
                  <Link
                    data-component-id="button-secondary"
                    data-component-type="button"
                    data-component-variant="secondary"
                    className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/shelter-finder"
                  >
                    <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                      location_on
                    </span>
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      Find shelters
                    </span>
                  </Link>
                </section>
                <section
                  aria-labelledby="updates-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <h2
                      id="updates-heading"
                      className="font-title text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Recent updates
                    </h2>
                    <span
                      className="px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Demo
                    </span>
                  </div>
                  <ul className="flex flex-col gap-md">
                    <li className="flex items-start gap-sm border-t border-light-outline-variant pt-md">
                      <span
                        className="material-symbols-outlined text-light-primary shrink-0 mt-xs"
                        aria-hidden="true"
                      >
                        local_shipping
                      </span>
                      <div className="flex flex-col gap-xs">
                        <span
                          className="font-label text-label-md text-light-on-surface"
                          data-design-text-token="label-md"
                        >
                          REQ-4821 assigned to volunteer team
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          14:22 IST · North Relief Point
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-sm border-t border-light-outline-variant pt-md">
                      <span
                        className="material-symbols-outlined text-light-primary shrink-0 mt-xs"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <div className="flex flex-col gap-xs">
                        <span
                          className="font-label text-label-md text-light-on-surface"
                          data-design-text-token="label-md"
                        >
                          REQ-4790 marked delivered
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          11:40 IST · 5 kg dry rations
                        </span>
                      </div>
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </main>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-light-surface border-t border-light-outline-variant px-xs py-xs grid grid-cols-5 gap-xs"
        >
          <Link
            aria-current="page"
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm bg-light-primary-container text-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/citizen-home"
          >
            <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Home
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/request-assistance"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              edit_note
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Request
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/my-requests"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              assignment
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Requests
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/shelter-finder"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              location_on
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Shelters
            </span>
          </Link>
          <Link
            className="flex flex-col items-center justify-center min-h-2xl rounded-sm text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            to="/screens"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              more_horiz
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              More
            </span>
          </Link>
        </nav>
      </div>
    </div>
  )
}
