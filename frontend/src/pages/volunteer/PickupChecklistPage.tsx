import VolunteerNav from '../../layouts/VolunteerNav'
import { Link } from 'react-router-dom'
import { setup } from './PickupChecklistPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function PickupChecklistPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-sm">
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
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums truncate">
                  D-61 · Pickup
                </span>
              </div>
            </div>
            <span
              id="header-status-badge"
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md border border-light-outline-variant shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                assignment
              </span>
              <span id="header-status-text">Assigned</span>
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-md pb-[168px] lg:pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-6 flex flex-col gap-md min-w-0">
              <section
                aria-label="Pickup and destination"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-xs"
              >
                <div className="flex items-center gap-sm">
                  <span
                    className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    warehouse
                  </span>
                  <h1 className="font-headline text-title-lg text-light-on-surface">East Depot</h1>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant pl-8">
                  Destination: Yamuna Vihar
                </p>
              </section>
              <section
                aria-label="Vehicle and load to verify"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex flex-col gap-xs pb-sm border-b border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Assigned vehicle
                  </span>
                  <div className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">
                    DEMO-07
                  </div>
                </div>
                <div className="flex flex-col gap-xs pb-sm border-b border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Load to verify
                  </span>
                  <div className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">
                    60 L of drinking water
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-sm font-label text-label-md text-light-on-surface tabular-nums">
                  <span>Assignment D-61</span>
                  <span>Quantity: 60 · Unit: L</span>
                </div>
                <div className="flex items-center justify-between gap-sm px-sm py-xs rounded-sm bg-light-surface-ground border border-light-outline-variant font-label text-label-md text-light-on-surface tabular-nums">
                  <span>Delivered so far</span>
                  <span id="delivered-qty-value" className="font-semibold">
                    0 L delivered
                  </span>
                </div>
              </section>
              <section
                id="stage-assigned-checklist"
                aria-labelledby="checklist-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2 id="checklist-heading" className="font-headline text-title-lg text-light-on-surface">
                    Pickup checks
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant">Local check</span>
                </div>
                <label
                  htmlFor="check-vehicle"
                  className="flex items-center gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary"
                >
                  <input
                    type="checkbox"
                    id="check-vehicle"
                    className="w-6 h-6 rounded-sm border-2 border-light-on-surface text-light-primary focus:ring-light-primary shrink-0"
                  />
                  <span className="font-label text-label-lg text-light-on-surface">
                    I checked the vehicle
                  </span>
                </label>
                <label
                  htmlFor="check-load"
                  className="flex items-center gap-md min-h-2xl p-md rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-surface-ground cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary"
                >
                  <input
                    type="checkbox"
                    id="check-load"
                    className="w-6 h-6 rounded-sm border-2 border-light-on-surface text-light-primary focus:ring-light-primary shrink-0"
                  />
                  <span className="font-label text-label-lg text-light-on-surface">I checked the load</span>
                </label>
                <p
                  id="dispatch-disabled-reason"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  Select both checks above to enable Mark dispatched.
                </p>
              </section>
              <section
                id="stage-dispatched-panel"
                hidden
                aria-labelledby="dispatched-heading"
                className="bg-light-surface border-2 border-light-primary rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center gap-sm text-on-success-container bg-success-container px-md py-sm rounded-md">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span id="dispatched-heading" className="font-label text-label-lg">
                    Marked dispatched · 0 L delivered
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  DEMO-07 is loaded with 60 L of drinking water at East Depot. Start transit when you leave
                  the yard for Yamuna Vihar.
                </p>
                <button
                  type="button"
                  id="start-transit-btn"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    directions_car
                  </span>
                  <span>Start transit</span>
                </button>
              </section>
              <section
                id="confirm-action-panel"
                hidden
                role="alertdialog"
                aria-labelledby="confirm-action-title"
                className="bg-light-surface border-2 border-light-on-surface rounded-lg p-md flex flex-col gap-md"
              >
                <h2 id="confirm-action-title" className="font-headline text-title-lg text-light-on-surface">
                  Confirm dispatch of D-61?
                </h2>
                <p id="confirm-action-body" className="font-body text-body-md text-light-on-surface">
                  Vehicle DEMO-07 · 60 L drinking water · 0 L delivered.
                </p>
                <div className="flex flex-col sm:flex-row gap-sm">
                  <button
                    type="button"
                    id="confirm-action-yes"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Confirm dispatch
                  </button>
                  <button
                    type="button"
                    id="confirm-action-cancel"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Cancel
                  </button>
                </div>
              </section>
              <section
                id="variant-version-changed"
                hidden
                role="alert"
                className="bg-critical-container border border-critical/30 rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center gap-sm text-on-critical-container">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    sync_problem
                  </span>
                  <h2 className="font-headline text-title-lg">Task updated since you opened it</h2>
                </div>
                <p className="font-body text-body-md text-on-critical-container">
                  The assignment version changed on the server. Reload D-61 before marking dispatch or
                  starting transit.
                </p>
                <button
                  type="button"
                  id="reload-task-btn"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    refresh
                  </span>
                  <span>Reload task</span>
                </button>
              </section>
            </div>
            <aside
              aria-label="Route preview"
              className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-[88px] flex-col gap-md bg-light-surface border border-light-outline-variant rounded-lg p-lg"
            >
              <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                <h2 className="font-headline text-title-lg text-light-on-surface">Route preview</h2>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ~6.4 km
                </span>
              </div>
              <div className="rounded-md border border-light-outline-variant bg-map-land p-sm">
                <svg
                  viewBox="0 0 420 200"
                  className="w-full h-[200px] rounded-sm"
                  role="img"
                  aria-label="Static route preview from East Depot to Yamuna Vihar"
                >
                  <rect x="0" y="0" width="420" height="200" fill="#FAFDFE" />
                  <path d="M0 140 Q 160 120, 420 155" stroke="#BFD8E6" strokeWidth="18" fill="none" />
                  <path
                    d="M70 110 L 195 72 L 345 96"
                    stroke="#006F66"
                    strokeWidth="3"
                    strokeDasharray="6 5"
                    fill="none"
                  />
                  <circle cx="70" cy="110" r="8" fill="#102D40" />
                  <circle cx="345" cy="96" r="8" fill="#006F66" />
                  <text
                    x="44"
                    y="88"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fill="#102D40"
                    fontWeight="600"
                  >
                    East Depot
                  </text>
                  <text
                    x="275"
                    y="76"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fill="#006F66"
                    fontWeight="600"
                  >
                    Yamuna Vihar
                  </text>
                </svg>
              </div>
              <div className="flex flex-col gap-sm text-body-md text-light-on-surface">
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Pickup</span>
                  <span className="font-semibold">East Depot · Mayur Vihar Phase 1</span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Destination</span>
                  <span className="font-semibold">Yamuna Vihar · Sector 4</span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Delivered quantity</span>
                  <span className="font-semibold tabular-nums">0 L</span>
                </div>
              </div>
            </aside>
          </div>
        </main>
        <div
          id="fixed-dispatch-bar"
          className="fixed bottom-[64px] inset-x-0 z-20 bg-light-surface border-t border-light-outline-variant px-md py-sm lg:static lg:border-t-0 lg:bg-transparent lg:max-w-5xl lg:mx-auto lg:w-full lg:px-xl lg:pb-xl"
        >
          <div className="lg:max-w-[460px]">
            <button
              type="button"
              id="mark-dispatched-btn"
              disabled
              className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-surface-muted text-light-on-surface-variant border border-light-outline-variant font-label text-label-lg cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Mark dispatched</span>
            </button>
          </div>
        </div>
        <VolunteerNav />
      </div>
    </div>
  )
}
