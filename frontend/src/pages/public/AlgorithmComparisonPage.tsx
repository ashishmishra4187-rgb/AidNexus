import { Link } from 'react-router-dom'
import { setup } from './AlgorithmComparisonPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function AlgorithmComparisonPage() {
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
                className="inline-flex items-center shrink-0 whitespace-nowrap min-h-2xl px-sm sm:px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/scenario-launcher"
              >
                Scenario
              </Link>
              <Link
                aria-current="page"
                className="inline-flex items-center shrink-0 whitespace-nowrap min-h-2xl px-sm sm:px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
              id="comparison-menu-toggle"
              aria-haspopup="true"
              aria-expanded="false"
              aria-label="Open simulation options"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                more_vert
              </span>
            </button>
            <div
              id="comparison-menu-dropdown"
              hidden
              role="menu"
              className="absolute right-0 mt-xs w-60 rounded-md bg-light-surface border border-light-outline-variant p-xs z-40"
            >
              <Link
                role="menuitem"
                className="w-full text-left flex items-center gap-sm min-h-2xl px-md rounded-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/scenario-launcher"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  play_circle
                </span>
                <span>Return to scenario launcher</span>
              </Link>
            </div>
          </div>
        </header>
        <div
          role="region"
          aria-label="Simulation status"
          className="w-full bg-light-secondary text-light-on-secondary px-md lg:px-xl py-sm"
        >
          <div className="max-w-[1208px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-xs">
            <div className="flex flex-wrap items-center gap-sm">
              <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface text-light-on-surface font-label text-label-sm">
                Saved simulation
              </span>
              <span className="font-body text-body-md">
                10 saved synthetic scenarios · Equal test inputs across both solvers
              </span>
            </div>
            <span className="font-label text-label-sm text-light-on-secondary/90 shrink-0">
              Synthetic fixture benchmark
            </span>
          </div>
        </div>
        <main
          id="comparison"
          className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full mx-auto"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-md">
            <div className="flex flex-col gap-xs max-w-prose">
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Algorithm comparison
              </h1>
              <p
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Nearest-first baseline versus OR-Tools optimization across ten saved synthetic scenarios.
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-xs"
              role="group"
              aria-label="Comparison view states"
            >
              <button
                type="button"
                data-variant="saved"
                aria-pressed="true"
                className="variant-btn inline-flex items-center min-h-2xl px-md rounded-md border border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Saved results
              </button>
              <button
                type="button"
                data-variant="method"
                aria-pressed="false"
                className="variant-btn inline-flex items-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Method open
              </button>
              <button
                type="button"
                data-variant="unavailable"
                aria-pressed="false"
                className="variant-btn inline-flex items-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                No saved run
              </button>
            </div>
          </div>
          <section
            id="unavailable-state"
            hidden
            aria-label="No saved simulation results"
            className="rounded-lg bg-light-surface border border-light-outline-variant p-lg lg:p-xl flex flex-col gap-md"
          >
            <div className="flex items-start gap-md">
              <span
                className="material-symbols-outlined text-light-on-surface-variant shrink-0"
                style={{ fontSize: '28px' }}
                aria-hidden="true"
              >
                analytics
              </span>
              <div className="flex flex-col gap-xs">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  No saved simulation loaded
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                  Saved benchmark results are unavailable in this state. Live rerun is omitted until a solver
                  backend is connected; restore the saved synthetic benchmark to view the 10-scenario
                  comparison.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                id="restore-saved-btn"
                className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Show saved simulation
              </button>
            </div>
          </section>
          <div id="saved-comparison-content" className="flex flex-col gap-lg">
            <section
              aria-labelledby="hero-metric-label"
              className="rounded-lg bg-light-surface border border-light-outline-variant p-md sm:p-lg lg:p-xl flex flex-col gap-lg"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-md pb-md border-b border-light-outline-variant">
                <div className="flex flex-wrap items-baseline gap-x-md gap-y-xs">
                  <span className="font-headline text-display-lg-mobile sm:text-display-lg font-bold text-light-primary tabular-nums tracking-tight">
                    21.5%
                  </span>
                  <h2
                    id="hero-metric-label"
                    className="font-headline text-title-lg sm:text-headline-lg text-light-on-surface tracking-tight"
                  >
                    Lower quantity-weighted distance
                  </h2>
                </div>
                <span className="inline-flex items-center self-start md:self-center gap-xs px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md shrink-0">
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    check_circle
                  </span>
                  <span>Saved simulation · 10 scenarios</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div className="flex flex-wrap items-center gap-lg">
                  <div className="flex items-center gap-sm">
                    <span
                      className="w-4 h-4 rounded-xs bg-light-on-surface-variant inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-md text-light-on-surface">
                      Nearest-first (baseline)
                    </span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span
                      className="w-4 h-4 rounded-xs bg-light-primary inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-md text-light-on-surface">OR-Tools</span>
                  </div>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Both bars start at 0 unit-km
                </span>
              </div>
              <div
                className="flex flex-col gap-lg"
                role="img"
                aria-label="Comparison bar chart starting at zero: Nearest-first is 323,768.7 unit-km and OR-Tools is 254,287.0 unit-km, which is 21.5% lower."
              >
                <div className="flex flex-col sm:grid sm:grid-cols-[150px_1fr_300px] sm:items-center gap-xs sm:gap-md">
                  <div className="flex items-baseline justify-between sm:block">
                    <span className="font-headline text-body-lg font-semibold text-light-on-surface">
                      Nearest-first
                    </span>
                    <span className="sm:hidden font-headline text-body-lg font-semibold text-light-on-surface tabular-nums">
                      323,768.7 unit-km
                    </span>
                  </div>
                  <div className="flex items-center border-l-2 border-light-on-surface bg-light-surface-ground h-12 rounded-r-sm overflow-hidden">
                    <div
                      className="h-full bg-light-on-surface-variant rounded-r-sm"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <span className="hidden sm:inline-block font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
                    323,768.7 unit-km
                  </span>
                </div>
                <div className="flex flex-col sm:grid sm:grid-cols-[150px_1fr_300px] sm:items-center gap-xs sm:gap-md">
                  <div className="flex items-baseline justify-between sm:block">
                    <div className="flex items-center gap-sm">
                      <span className="font-headline text-body-lg font-semibold text-light-on-surface">
                        OR-Tools
                      </span>
                      <span className="sm:hidden inline-flex items-center px-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                        21.5% lower
                      </span>
                    </div>
                    <span className="sm:hidden font-headline text-body-lg text-light-primary font-bold tabular-nums">
                      254,287.0 unit-km
                    </span>
                  </div>
                  <div className="flex items-center border-l-2 border-light-on-surface bg-light-surface-ground h-12 rounded-r-sm overflow-hidden">
                    <div className="h-full bg-light-primary rounded-r-sm" style={{ width: '78.54%' }} />
                  </div>
                  <div className="hidden sm:flex items-center gap-sm whitespace-nowrap">
                    <span className="font-headline text-title-lg text-light-primary font-bold tabular-nums">
                      254,287.0 unit-km
                    </span>
                    <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                      21.5% lower
                    </span>
                  </div>
                </div>
                <div className="hidden sm:grid sm:grid-cols-[150px_1fr_300px] gap-md pt-xs">
                  <div />
                  <div className="flex items-center justify-between text-label-sm font-label text-light-on-surface-variant tabular-nums">
                    <span>0 unit-km</span>
                    <span>323,768.7 unit-km</span>
                  </div>
                  <div />
                </div>
                <div className="flex sm:hidden items-center justify-between text-label-sm font-label text-light-on-surface-variant tabular-nums">
                  <span>0 unit-km</span>
                  <span>323,768.7 unit-km</span>
                </div>
              </div>
              <div className="rounded-md bg-light-surface-ground border border-light-outline-variant px-md py-sm flex items-center gap-sm">
                <span
                  className="material-symbols-outlined text-light-primary shrink-0"
                  style={{ fontSize: '20px' }}
                  aria-hidden="true"
                >
                  straighten
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  Moving 10 units over 3 km contributes 30 unit-km.
                </p>
              </div>
            </section>
            <section
              aria-label="Equal fulfilment totals across both algorithms"
              className="grid grid-cols-1 md:grid-cols-2 gap-md"
            >
              <article className="rounded-lg bg-light-surface border border-light-outline-variant p-md sm:p-lg flex flex-col gap-md">
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Total units allocated
                  </h2>
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm">
                    Unchanged
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  <div className="rounded-md bg-light-surface-ground border border-light-outline-variant p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Nearest-first
                    </span>
                    <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      30,000 of 50,000 units
                    </span>
                  </div>
                  <div className="rounded-md bg-light-primary-container/50 border border-light-outline-variant p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-primary-container">OR-Tools</span>
                    <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      30,000 of 50,000 units
                    </span>
                  </div>
                </div>
              </article>
              <article className="rounded-lg bg-light-surface border border-light-outline-variant p-md sm:p-lg flex flex-col gap-md">
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Critical units served
                  </h2>
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    100% equal
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  <div className="rounded-md bg-light-surface-ground border border-light-outline-variant p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Nearest-first
                    </span>
                    <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      12,500 of 12,500 critical units
                    </span>
                  </div>
                  <div className="rounded-md bg-light-primary-container/50 border border-light-outline-variant p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-light-on-primary-container">OR-Tools</span>
                    <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      12,500 of 12,500 critical units
                    </span>
                  </div>
                </div>
              </article>
            </section>
            <section
              aria-label="Method and test inputs"
              className="rounded-lg bg-light-surface border border-light-outline-variant overflow-hidden"
            >
              <button
                type="button"
                id="method-toggle-btn"
                aria-expanded="false"
                aria-controls="method-details-panel"
                className="w-full min-h-2xl px-md sm:px-lg py-md flex items-center justify-between gap-md text-left hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              >
                <div className="flex items-center gap-sm">
                  <span
                    className="material-symbols-outlined text-light-primary"
                    style={{ fontSize: '20px' }}
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span className="font-headline text-title-lg text-light-on-surface">
                    Method & equal test inputs
                  </span>
                </div>
                <span
                  id="method-toggle-icon"
                  className="material-symbols-outlined text-light-on-surface-variant transition-transform"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div
                id="method-details-panel"
                hidden
                className="px-md sm:px-lg pb-lg pt-sm border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-3 gap-md"
              >
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-body-lg font-semibold text-light-on-surface">
                    Quantity-weighted distance
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Calculated as allocated quantity multiplied by straight-line kilometres between each
                    warehouse and request coordinate, summed across all 10 scenarios.
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-body-lg font-semibold text-light-on-surface">
                    Equal test inputs
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Both algorithms received the exact same 10 synthetic scenario snapshots: identical request
                    quantities, priority levels, warehouse inventories, and coordinates.
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-body-lg font-semibold text-light-on-surface">
                    Scope & saved simulation
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    These figures are saved simulation outputs measuring straight-line unit-km only. They do
                    not measure road network paths, travel time, or fuel usage.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
