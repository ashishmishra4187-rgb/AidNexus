import { Link } from 'react-router-dom'
export default function CitizenHomePage() {
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl pr-sm rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
            <div className="flex items-center gap-sm">
              <span className="hidden sm:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface">
                <span
                  className="material-symbols-outlined text-body-md text-light-primary"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Yamuna Vihar
                </span>
              </span>
              <button
                type="button"
                aria-label="Open account menu for Asha Verma"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-body-lg"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                  Asha Verma
                </span>
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-lg pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-7 flex flex-col gap-lg min-w-0">
              <section aria-labelledby="citizen-home-heading" className="flex flex-col gap-md">
                <h1
                  id="citizen-home-heading"
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="display-lg-mobile"
                >
                  What do you need today?
                </h1>
                <Link
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/request-assistance"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    add_circle
                  </span>
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Request assistance
                  </span>
                </Link>
              </section>
              <section aria-labelledby="active-request-heading" className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="active-request-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Active request
                  </h2>
                  <Link
                    className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                    to="/my-requests"
                  >
                    Older requests
                  </Link>
                </div>
                <Link
                  id="card-r104"
                  aria-label="Open timeline for request R-104, drinking water, 100 L, 50 people, Yamuna Vihar, Waiting for review, High urgency"
                  className="block bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/request-timeline"
                >
                  <div className="flex items-start justify-between gap-md">
                    <div className="flex flex-col gap-xs min-w-0">
                      <span
                        className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-md"
                      >
                        R-104
                      </span>
                      <span
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Waiting for review
                      </span>
                    </div>
                    <span
                      data-component-id="badge-high"
                      data-component-type="badge"
                      data-component-variant="warning"
                      role="status"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container shrink-0"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        warning
                      </span>
                      <span className="font-label text-label-sm" data-design-text-token="label-sm">
                        High urgency
                      </span>
                    </span>
                  </div>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty mt-sm"
                    data-design-text-token="body-md"
                  >
                    A local coordinator will review your request and match it with nearby supplies.
                  </p>
                  <div className="mt-md pt-md border-t border-light-outline-variant flex items-center justify-between gap-md">
                    <div className="flex flex-wrap items-center gap-x-md gap-y-xs min-w-0">
                      <span
                        className="inline-flex items-center gap-xs font-label text-label-md text-light-on-surface tabular-nums"
                        data-design-text-token="label-md"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg text-light-primary"
                          aria-hidden="true"
                        >
                          water_drop
                        </span>
                        <span>100 L</span>
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Drinking water
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="body-md"
                      >
                        50 people
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Yamuna Vihar
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-body-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </div>
                </Link>
              </section>
              <section aria-label="Quick shortcuts" className="lg:hidden grid grid-cols-2 gap-sm">
                <Link
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/shelter-finder"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    night_shelter
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Find shelters
                  </span>
                </Link>
                <Link
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/my-requests"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    assignment
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    My requests
                  </span>
                </Link>
              </section>
              <section aria-labelledby="pending-receipt-heading" className="flex flex-col gap-sm">
                <h2
                  id="pending-receipt-heading"
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Pending receipt
                </h2>
                <div className="bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-md">
                  <div className="flex items-start justify-between gap-md">
                    <div className="flex flex-col gap-xs min-w-0">
                      <span
                        className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-md"
                      >
                        R-098
                      </span>
                      <p
                        className="font-body text-body-lg text-light-on-surface"
                        data-design-text-token="body-lg"
                      >
                        Hygiene kits · 20 kits at Yamuna Vihar
                      </p>
                    </div>
                    <span
                      data-component-id="badge-success"
                      data-component-type="badge"
                      data-component-variant="success"
                      role="status"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container shrink-0"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-label text-label-sm" data-design-text-token="label-sm">
                        Dropped off
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-surface text-light-primary rounded-md border border-light-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      inventory
                    </span>
                    <span className="font-label text-label-md" data-design-text-token="label-md">
                      Confirm delivery
                    </span>
                  </button>
                </div>
              </section>
              <section aria-labelledby="recent-notifications-heading" className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="recent-notifications-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Recent notifications
                  </h2>
                  <Link
                    className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                    to="/notifications"
                  >
                    All alerts
                  </Link>
                </div>
                <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
                  <Link
                    className="flex items-start gap-md p-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/notifications"
                  >
                    <span
                      className="material-symbols-outlined text-body-lg text-light-primary mt-xs shrink-0"
                      aria-hidden="true"
                    >
                      local_shipping
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-body text-body-md text-light-on-surface text-pretty"
                        data-design-text-token="body-md"
                      >
                        R-098 hygiene kits dropped off at Yamuna Vihar point.
                      </p>
                    </div>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums shrink-0"
                      data-design-text-token="body-md"
                    >
                      14:15 IST
                    </span>
                  </Link>
                  <Link
                    className="flex items-start gap-md p-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/notifications"
                  >
                    <span
                      className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-xs shrink-0"
                      aria-hidden="true"
                    >
                      night_shelter
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-body text-body-md text-light-on-surface text-pretty"
                        data-design-text-token="body-md"
                      >
                        East Yamuna Shelter updated space for 40 more residents.
                      </p>
                    </div>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums shrink-0"
                      data-design-text-token="body-md"
                    >
                      13:40 IST
                    </span>
                  </Link>
                </div>
              </section>
              <section
                id="variant-first-use"
                aria-labelledby="first-use-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-center text-center gap-md"
              >
                <svg width="72" height="56" viewBox="0 0 72 56" fill="none" aria-hidden="true">
                  <rect
                    x="10"
                    y="10"
                    width="52"
                    height="36"
                    rx="8"
                    fill="#FAFDFE"
                    stroke="#102D40"
                    strokeWidth="1.75"
                  />
                  <path d="M22 24H50" stroke="#CEDBDF" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M22 32H40" stroke="#CEDBDF" strokeWidth="1.75" strokeLinecap="round" />
                  <circle cx="52" cy="40" r="10" fill="#E8F3F0" stroke="#006F66" strokeWidth="1.75" />
                  <path d="M52 36V44M48 40H56" stroke="#006F66" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
                <div className="flex flex-col gap-xs max-w-prose">
                  <h2
                    id="first-use-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    No active requests yet
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Example: Request 100 L of drinking water or dry rations for your household or block when
                    local supply routes are cut off.
                  </p>
                </div>
              </section>
            </div>
            <aside
              aria-label="Shortcuts and local context"
              className="hidden lg:flex lg:col-span-5 flex-col gap-lg"
            >
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Quick shortcuts
                </h2>
                <div className="grid grid-cols-2 gap-sm">
                  <Link
                    className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/shelter-finder"
                  >
                    <span
                      className="material-symbols-outlined text-body-lg text-light-primary"
                      aria-hidden="true"
                    >
                      night_shelter
                    </span>
                    <span className="font-label text-label-md" data-design-text-token="label-md">
                      Find shelters
                    </span>
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/my-requests"
                  >
                    <span
                      className="material-symbols-outlined text-body-lg text-light-primary"
                      aria-hidden="true"
                    >
                      assignment
                    </span>
                    <span className="font-label text-label-md" data-design-text-token="label-md">
                      My requests
                    </span>
                  </Link>
                </div>
              </div>
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Nearby shelter status
                </h2>
                <div className="flex flex-col gap-sm pt-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <span
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      North Relief Point
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      1.8 km
                    </span>
                  </div>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Open · Drinking water and dry shelter available
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </main>
        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
        >
          <div className="max-w-lg mx-auto grid grid-cols-4">
            <Link
              aria-current="page"
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/citizen-home"
            >
              <span
                className="material-symbols-outlined text-body-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                home
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Home
              </span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/my-requests"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                assignment
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Requests
              </span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/shelter-finder"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                night_shelter
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Shelters
              </span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/notifications"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                notifications
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Alerts
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
