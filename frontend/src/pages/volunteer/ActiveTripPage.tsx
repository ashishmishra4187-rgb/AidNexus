import { Link } from 'react-router-dom'
import { setup } from './ActiveTripPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ActiveTripPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                className="inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="Back to My assignments"
                to="/my-assignments"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_back
                </span>
              </Link>
              <h1 className="font-headline text-title-lg text-light-on-surface tabular-nums truncate">
                D-61 · Active trip
              </h1>
            </div>
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md border border-light-primary/25 shrink-0">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
              <span>In transit</span>
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-6xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-lg items-start">
            <section aria-label="Trip route map" className="relative flex flex-col">
              <div className="relative w-full h-[340px] lg:h-[560px] rounded-lg border border-light-outline-variant bg-map-land overflow-hidden">
                <svg
                  viewBox="0 0 420 340"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full"
                  role="img"
                  aria-label="Verified route from East Depot square marker to Yamuna Vihar destination pin"
                >
                  <rect x="0" y="0" width="420" height="340" fill="#FAFDFE" />
                  <path d="M0 95 L420 120" stroke="#D8E5E9" strokeWidth="4" fill="none" />
                  <path d="M130 0 L150 340" stroke="#D8E5E9" strokeWidth="4" fill="none" />
                  <path d="M290 0 L265 340" stroke="#D8E5E9" strokeWidth="4" fill="none" />
                  <path d="M0 245 Q 190 215, 420 265" stroke="#BFD8E6" strokeWidth="22" fill="none" />
                  <path
                    d="M76 230 L 175 162 L 245 148 L 336 96"
                    stroke="#102D40"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <rect
                    x="68"
                    y="222"
                    width="16"
                    height="16"
                    fill="#FFFFFF"
                    stroke="#102D40"
                    strokeWidth="3"
                  />
                  <rect
                    x="44"
                    y="246"
                    width="84"
                    height="22"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#CEDBDF"
                    strokeWidth="1"
                  />
                  <text
                    x="86"
                    y="261"
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    fill="#102D40"
                  >
                    East Depot
                  </text>
                  <path
                    d="M336 68 C327.7 68 321 74.7 321 83 C321 93.8 336 108 336 108 C336 108 351 93.8 351 83 C351 74.7 344.3 68 336 68 Z"
                    fill="#006F66"
                  />
                  <circle cx="336" cy="83" r="5" fill="#FFFFFF" />
                  <rect
                    x="284"
                    y="40"
                    width="104"
                    height="22"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#CEDBDF"
                    strokeWidth="1"
                  />
                  <text
                    x="336"
                    y="55"
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="700"
                    fill="#102D40"
                  >
                    Yamuna Vihar
                  </text>
                </svg>
                <div className="absolute top-3 left-3 right-16 pointer-events-none">
                  <span
                    id="map-position-pill"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-md bg-light-surface border border-light-outline-variant font-label text-label-sm text-light-on-surface tabular-nums"
                  >
                    <span
                      className="material-symbols-outlined text-[16px] text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <span id="map-position-text">Position waiting for update</span>
                  </span>
                </div>
                <button
                  type="button"
                  id="recenter-btn"
                  aria-label="Recenter map on route"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    my_location
                  </span>
                </button>
              </div>
            </section>
            <aside
              aria-label="Trip summary and actions"
              className="bg-light-surface border border-light-outline-variant rounded-t-lg lg:rounded-lg p-md lg:p-lg flex flex-col gap-md -mt-2 lg:mt-0 relative z-10"
            >
              <div className="flex flex-col gap-xs pb-sm border-b border-light-outline-variant">
                <div className="flex items-center justify-between gap-sm">
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                    <span>In transit</span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    DEMO-07 · 60 L water
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  East Depot to Yamuna Vihar
                </h2>
                <p
                  id="sheet-position-status"
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                >
                  Waiting for GPS position update
                </p>
              </div>
              <div
                id="active-sharing-banner"
                hidden
                className="p-sm rounded-md bg-success-container border border-light-primary/25 flex items-center justify-between gap-sm"
              >
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-success-container">
                    Sharing live position
                  </span>
                  <span className="font-label text-label-sm text-on-success-container tabular-nums">
                    Last location sent at 14:16 IST
                  </span>
                </div>
                <button
                  type="button"
                  id="stop-sharing-btn"
                  className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  Stop
                </button>
              </div>
              <div
                id="gps-permission-box"
                hidden
                role="dialog"
                aria-labelledby="gps-perm-title"
                className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm"
              >
                <h3 id="gps-perm-title" className="font-headline text-label-lg text-light-on-surface">
                  Share current GPS position?
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  AidNexus shares your position only while D-61 is in transit so the coordinator knows when
                  water will arrive. You can stop anytime.
                </p>
                <div className="flex flex-col sm:flex-row gap-sm pt-xs">
                  <button
                    type="button"
                    id="gps-allow-btn"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Allow & share
                  </button>
                  <button
                    type="button"
                    id="gps-cancel-btn"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <button
                  type="button"
                  id="share-position-btn"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary"
                    aria-hidden="true"
                  >
                    share_location
                  </span>
                  <span>Share position</span>
                </button>
                <Link
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/record-delivery"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    fact_check
                  </span>
                  <span>Record delivery</span>
                </Link>
              </div>
              <div className="pt-md mt-xs border-t border-light-outline-variant flex flex-col gap-sm">
                <button
                  type="button"
                  id="report-failure-trigger"
                  className="w-full inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md text-critical hover:bg-critical-container/50 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-critical"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    report_problem
                  </span>
                  <span>Report failure</span>
                </button>
                <div
                  id="report-failure-confirm"
                  hidden
                  role="alertdialog"
                  aria-labelledby="failure-confirm-title"
                  className="p-md rounded-md bg-critical-container border border-critical/30 flex flex-col gap-sm"
                >
                  <h3
                    id="failure-confirm-title"
                    className="font-headline text-label-lg text-on-critical-container"
                  >
                    Confirm trip failure?
                  </h3>
                  <p className="font-body text-body-md text-on-critical-container">
                    This stops transit for D-61 and notifies the coordinator that the delivery could not be
                    completed.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-sm">
                    <button
                      type="button"
                      id="confirm-failure-btn"
                      className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-critical text-light-on-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-critical"
                    >
                      Confirm failure
                    </button>
                    <button
                      type="button"
                      id="cancel-failure-btn"
                      className="flex-1 inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      Keep trip active
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <section
            id="variant-gps-routing-failed"
            hidden
            role="alert"
            className="mt-lg bg-critical-container border border-critical/30 rounded-lg p-md flex flex-col gap-sm"
          >
            <div className="flex items-center gap-sm text-on-critical-container">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                gps_off
              </span>
              <h2 className="font-headline text-title-lg">GPS and route map unavailable</h2>
            </div>
            <p className="font-body text-body-md text-on-critical-container">
              Live routing could not load. Use the destination coordinates below to navigate without an
              unverified detour.
            </p>
            <div className="p-sm rounded-md bg-light-surface border border-light-outline-variant flex items-center justify-between gap-sm font-label text-label-md text-light-on-surface tabular-nums">
              <span>Yamuna Vihar Sector 4</span>
              <span className="font-semibold">28.7024° N, 77.2768° E</span>
            </div>
          </section>
        </main>
        <nav
          aria-label="Volunteer primary navigation"
          className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-xs grid grid-cols-4">
            <Link
              aria-current="page"
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/my-assignments"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                assignment
              </span>
              <span>Tasks</span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/request-assistance"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                add_circle_outline
              </span>
              <span>Field request</span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/offline-queue"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                sync
              </span>
              <span>Sync</span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/home-dashboard"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                account_circle
              </span>
              <span>Account</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
