import { Link } from 'react-router-dom'
import { setup } from './ScenarioLauncherPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ScenarioLauncherPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col bg-light-surface-ground">
        <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-xl flex items-center justify-between gap-sm sm:gap-md">
          <div className="flex items-center gap-sm sm:gap-lg min-w-0 flex-1">
            <Link
              className="inline-flex items-center gap-xs sm:gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
              aria-label="AidNexus home"
              to="/welcome"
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
            <nav
              aria-label="Simulation navigation"
              className="flex items-center gap-xs sm:gap-sm min-w-0 overflow-x-auto"
            >
              <Link
                aria-current="page"
                className="inline-flex items-center shrink-0 whitespace-nowrap min-h-2xl px-sm sm:px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/scenario-launcher"
              >
                Scenario
              </Link>
              <Link
                className="inline-flex items-center shrink-0 whitespace-nowrap min-h-2xl px-sm sm:px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/algorithm-comparison"
              >
                Comparison
              </Link>
              <Link
                className="inline-flex items-center shrink-0 whitespace-nowrap min-h-2xl px-sm sm:px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/welcome"
              >
                Exit demo
              </Link>
            </nav>
          </div>
          <div className="relative shrink-0">
            <button
              type="button"
              id="reset-menu-toggle"
              aria-haspopup="true"
              aria-expanded="false"
              aria-label="Open scenario reset menu"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                more_vert
              </span>
            </button>
            <div
              id="reset-menu-dropdown"
              hidden
              role="menu"
              className="absolute right-0 mt-xs w-56 rounded-md bg-light-surface border border-light-outline-variant p-xs z-40"
            >
              <button
                type="button"
                id="open-reset-confirm-btn"
                role="menuitem"
                className="w-full text-left flex items-center gap-sm min-h-2xl px-md rounded-sm text-critical hover:bg-critical-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  restart_alt
                </span>
                <span>Reset demo data</span>
              </button>
            </div>
          </div>
        </header>
        <div
          role="region"
          aria-label="Practice environment notice"
          className="w-full bg-light-secondary text-light-on-secondary px-md lg:px-xl py-sm"
        >
          <div className="max-w-[1208px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-xs">
            <div className="flex items-center gap-sm">
              <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface text-light-on-surface font-label text-label-sm">
                Practice environment
              </span>
              <span className="font-body text-body-md">
                Isolated from real operations · Proposed demo interface using local fixtures. No real alerts
                are sent.
              </span>
            </div>
            <span
              id="env-status-pill"
              className="font-label text-label-sm text-light-on-secondary/90 shrink-0"
            >
              Status: Ready to load
            </span>
          </div>
        </div>
        <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
            <div className="flex flex-col gap-xs max-w-prose">
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Delhi Monsoon Relief Exercise
              </h1>
              <p
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Seeded practice exercise with 100 fictional requests, 10 warehouses, and limited supply.
                Isolated from live AidNexus operations.
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-xs"
              role="group"
              aria-label="Scenario setup state"
            >
              <button
                type="button"
                data-launcher-state="prelaunch"
                aria-pressed="true"
                className="min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Pre-launch
              </button>
              <button
                type="button"
                data-launcher-state="loading"
                aria-pressed="false"
                className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Loading
              </button>
              <button
                type="button"
                data-launcher-state="ready"
                aria-pressed="false"
                className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Ready
              </button>
              <button
                type="button"
                data-launcher-state="failed"
                aria-pressed="false"
                className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Failed setup
              </button>
            </div>
          </div>
          <div
            id="banner-loading"
            hidden
            role="status"
            className="p-md rounded-lg bg-light-secondary-container border border-light-outline-variant flex items-center gap-sm"
          >
            <span className="material-symbols-outlined text-light-on-secondary-container" aria-hidden="true">
              hourglass_top
            </span>
            <span className="font-label text-label-md text-light-on-secondary-container">
              Loading fixture data for Delhi Monsoon Relief Exercise (100 synthetic requests, 10
              warehouses)...
            </span>
          </div>
          <div
            id="banner-failed"
            hidden
            role="alert"
            className="p-md rounded-lg bg-critical-container border border-critical flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
          >
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-critical shrink-0 mt-0.5" aria-hidden="true">
                error
              </span>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-critical-container">Failed setup</span>
                <span className="font-body text-body-md text-on-critical-container">
                  Isolated fixture seed could not initialize. Live operations are unaffected. Retry loading
                  the demo scenario.
                </span>
              </div>
            </div>
            <button
              type="button"
              id="retry-load-btn"
              className="min-h-2xl px-md rounded-md border border-critical bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
            >
              Retry setup
            </button>
          </div>
          <section
            id="reset-confirm-panel"
            hidden
            role="alertdialog"
            aria-labelledby="reset-confirm-heading"
            className="p-lg rounded-lg bg-light-surface border border-critical flex flex-col gap-md"
          >
            <div className="flex flex-col gap-xs">
              <h2 id="reset-confirm-heading" className="font-headline text-title-lg text-critical">
                Reset Delhi Monsoon Relief Exercise?
              </h2>
              <p className="font-body text-body-md text-light-on-surface">
                This resets <strong>demo data only</strong> for <strong>Delhi Monsoon Relief Exercise</strong>{' '}
                back to the initial 100 synthetic requests and 10 warehouses. Real operational records are
                never touched.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <button
                type="button"
                id="confirm-reset-btn"
                className="min-h-2xl px-lg rounded-md bg-critical text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Confirm demo reset
              </button>
              <button
                type="button"
                id="cancel-reset-btn"
                className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Cancel
              </button>
            </div>
          </section>
          <section
            aria-labelledby="heading-map-preview"
            className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
          >
            <div className="px-md py-md border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <h2
                  id="heading-map-preview"
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Delhi exercise preview
                </h2>
                <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm tabular-nums">
                  100 requests · 10 warehouses · Limited supply
                </span>
              </div>
              <button
                type="button"
                id="toggle-mobile-map"
                aria-expanded="false"
                aria-controls="map-thumbnail-body"
                className="lg:hidden inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span id="toggle-mobile-map-label">Show map preview</span>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  expand_more
                </span>
              </button>
            </div>
            <div id="map-thumbnail-body" className="hidden lg:block">
              <div className="w-full h-[240px] bg-map-land overflow-hidden relative">
                <svg
                  viewBox="0 0 1120 240"
                  className="w-full h-full block"
                  role="img"
                  aria-label="Wide Delhi map thumbnail showing Yamuna river, 10 warehouse squares, and a cluster of fictional requests"
                >
                  <rect width="1120" height="240" fill="#FAFDFE" />
                  <path
                    d="M680 0 C655 80, 705 160, 645 240 L725 240 C785 160, 735 80, 760 0 Z"
                    fill="#BFD8E6"
                  />
                  <path d="M0 120 L1120 120" stroke="#D8E5E9" strokeWidth="6" />
                  <path d="M320 0 L320 240" stroke="#D8E5E9" strokeWidth="5" />
                  <path d="M880 0 L880 240" stroke="#D8E5E9" strokeWidth="4" />
                  <rect x="140" y="60" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="260" y="165" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="370" y="45" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="440" y="180" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="560" y="75" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="780" y="55" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="830" y="150" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="920" y="95" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="990" y="175" width="14" height="14" rx="2" fill="#102D40" />
                  <rect x="1040" y="65" width="14" height="14" rx="2" fill="#102D40" />
                  <circle cx="485" cy="115" r="22" fill="#006F66" opacity="0.18" />
                  <circle cx="485" cy="115" r="14" fill="#006F66" />
                  <text
                    x="485"
                    y="119"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="700"
                  >
                    42
                  </text>
                  <circle cx="305" cy="105" r="18" fill="#832600" opacity="0.18" />
                  <circle cx="305" cy="105" r="12" fill="#832600" />
                  <text
                    x="305"
                    y="109"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    fontWeight="700"
                  >
                    34
                  </text>
                  <circle cx="755" cy="135" r="18" fill="#102D40" opacity="0.18" />
                  <circle cx="755" cy="135" r="12" fill="#102D40" />
                  <text
                    x="755"
                    y="139"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    fontWeight="700"
                  >
                    24
                  </text>
                  <rect x="16" y="196" width="380" height="30" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                  <rect x="28" y="205" width="12" height="12" rx="2" fill="#102D40" />
                  <text
                    x="46"
                    y="215"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                  >
                    10 Warehouses
                  </text>
                  <circle cx="155" cy="211" r="6" fill="#006F66" />
                  <text
                    x="167"
                    y="215"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                  >
                    100 Fictional request cluster
                  </text>
                </svg>
              </div>
            </div>
            <div className="px-md py-md bg-light-surface-ground border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
              <p className="font-body text-body-md text-light-on-surface">
                <strong>Presenter cue:</strong> Load the exercise before judges arrive, then step through
                verification, matching, dispatch, and offline receipt.
              </p>
              <div className="flex flex-wrap items-center gap-sm shrink-0">
                <button
                  type="button"
                  id="launch-primary-btn"
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Load demo scenario</span>
                </button>
                <Link
                  id="continue-exercise-link"
                  hidden
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/command-center"
                >
                  <span>Continue exercise</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  id="open-command-center-link"
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/command-center"
                >
                  <span>Open command center</span>
                </Link>
              </div>
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <section
              aria-labelledby="heading-guided-sequence"
              className="lg:col-span-8 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <h2
                    id="heading-guided-sequence"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Guided walkthrough
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Jump to any step or return to this guide without resetting progress.
                  </span>
                </div>
              </div>
              <ol className="divide-y divide-light-outline-variant">
                <li className="p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                  <div className="flex items-start gap-md">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
                      1
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">Verification</span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Verify Delhi Relief Collective and review resident request R-104.
                      </span>
                    </div>
                  </div>
                  <Link
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                    to="/request-review"
                  >
                    Open verification
                  </Link>
                </li>
                <li className="p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                  <div className="flex items-start gap-md">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
                      2
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">Matching</span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Reserve 100 L drinking water across East Depot (60 L) and North Depot (40 L).
                      </span>
                    </div>
                  </div>
                  <Link
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                    to="/matching-workspace"
                  >
                    Open matching
                  </Link>
                </li>
                <li className="p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                  <div className="flex items-start gap-md">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
                      3
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">Dispatch</span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Assign Priya Sharma and DL-01-AN-402 to deliver A-61 as D-61.
                      </span>
                    </div>
                  </div>
                  <Link
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                    to="/assign-delivery"
                  >
                    Open dispatch
                  </Link>
                </li>
                <li className="p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
                  <div className="flex items-start gap-md">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
                      4
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">Offline receipt</span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Sync queued offline delivery events and confirm citizen receipt.
                      </span>
                    </div>
                  </div>
                  <Link
                    className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
                    to="/offline-queue"
                  >
                    Open offline queue
                  </Link>
                </li>
              </ol>
            </section>
            <aside
              aria-labelledby="heading-synthetic-records"
              className="lg:col-span-4 p-md rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                  science
                </span>
                <h2
                  id="heading-synthetic-records"
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Synthetic records
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Every resident name, organization, vehicle registration, and request in this exercise is
                synthetic fixture data.
              </p>
              <ul className="flex flex-col gap-xs text-body-md text-light-on-surface-variant list-disc pl-5">
                <li>Isolated from live AidNexus databases.</li>
                <li>Proposed demo interface using fixtures until isolated seeding is connected.</li>
                <li>Notifications and alerts are simulated locally and never sent externally.</li>
              </ul>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
