import VolunteerNav from '../../layouts/VolunteerNav'
import { Link } from 'react-router-dom'
import { setup } from './MyAssignmentsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function MyAssignmentsPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl pr-xs rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus volunteer tasks"
              to="/my-assignments"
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
              <span
                id="header-online-badge"
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-md border border-light-primary/25"
              >
                <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true" />
                <span>Online</span>
              </span>
              <span
                id="header-offline-badge"
                hidden
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-md border border-medium/30"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  cloud_off
                </span>
                <span>Offline</span>
              </span>
              <button
                type="button"
                aria-label="Account menu for Rohan Verma"
                className="inline-flex items-center justify-center min-h-2xl min-w-[48px] px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-body-lg"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md">Rohan Verma</span>
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <section
            aria-label="Connection and sync status"
            className="mb-lg bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-wrap items-center justify-between gap-md"
          >
            <div className="flex flex-col gap-xs">
              <span className="font-headline text-label-lg text-light-on-surface">
                Rohan Verma · Field shift
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                2 pending updates waiting to sync
              </span>
            </div>
            <Link
              className="inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/offline-queue"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                sync
              </span>
              <span>Sync queue (2)</span>
            </Link>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-6 flex flex-col gap-lg min-w-0">
              <div className="flex items-center justify-between gap-md">
                <h1
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface"
                  data-design-text-token="display-lg-mobile"
                >
                  My assignments
                </h1>
                <button
                  type="button"
                  id="refresh-tasks-btn"
                  className="inline-flex items-center justify-center min-w-[48px] min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  aria-label="Refresh assignments"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    refresh
                  </span>
                </button>
              </div>
              <section aria-labelledby="lead-assignment-heading">
                <h2 id="lead-assignment-heading" className="sr-only">
                  Next assignment
                </h2>
                <article
                  data-task-id="D-61"
                  className="task-card bg-light-surface border-2 border-light-primary rounded-lg p-md flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      D-61
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        assignment
                      </span>
                      <span>Assigned</span>
                    </span>
                  </div>
                  <div className="font-headline text-title-lg text-light-on-surface">60 L drinking water</div>
                  <div className="flex flex-col py-xs" aria-label="Route from East Depot to Yamuna Vihar">
                    <div className="flex items-center gap-sm">
                      <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                        <span className="w-3 h-3 border-2 border-light-on-surface bg-light-surface block" />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          Pickup: East Depot
                        </span>
                      </div>
                    </div>
                    <div className="w-5 flex justify-center my-xs" aria-hidden="true">
                      <span className="w-0.5 h-4 bg-light-outline-variant block" />
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-5 h-5 flex items-center justify-center shrink-0 text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-light-on-surface">
                          Destination: Yamuna Vihar
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    id="d61-saved-status"
                    hidden
                    className="flex items-center gap-xs px-sm py-xs rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      offline_pin
                    </span>
                    <span id="d61-saved-text">Saved at 14:08 IST</span>
                  </div>
                  <div className="flex flex-col gap-md pt-xs">
                    <button
                      type="button"
                      data-open-task="D-61"
                      className="open-task-btn w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>Open assignment</span>
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    <button
                      type="button"
                      id="save-d61-btn"
                      className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className="material-symbols-outlined text-[20px] text-light-primary"
                        aria-hidden="true"
                      >
                        download_for_offline
                      </span>
                      <span>Save for offline use</span>
                    </button>
                  </div>
                </article>
              </section>
              <section aria-labelledby="group-assigned-heading" className="flex flex-col gap-md">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2
                    id="group-assigned-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    Assigned
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums">1 more</span>
                </div>
                <article
                  data-task-id="D-64"
                  className="task-card bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-64
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                      <span>Assigned</span>
                    </span>
                  </div>
                  <div className="font-headline text-label-lg text-light-on-surface">40 blankets</div>
                  <div className="flex flex-col py-xs">
                    <div className="flex items-center gap-sm">
                      <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                        <span className="w-3 h-3 border-2 border-light-on-surface bg-light-surface block" />
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Pickup: North Warehouse
                      </span>
                    </div>
                    <div className="w-5 flex justify-center my-xs" aria-hidden="true">
                      <span className="w-0.5 h-4 bg-light-outline-variant block" />
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-5 h-5 flex items-center justify-center shrink-0 text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Destination: Wazirabad Camp
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-md pt-xs">
                    <button
                      type="button"
                      data-open-task="D-64"
                      className="open-task-btn w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>Open assignment</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              </section>
              <section aria-labelledby="group-progress-heading" className="flex flex-col gap-md">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2
                    id="group-progress-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    In progress
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums">1</span>
                </div>
                <article
                  data-task-id="D-59"
                  className="task-card bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-59
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                      <span>On the road</span>
                    </span>
                  </div>
                  <div className="font-headline text-label-lg text-light-on-surface">30 hygiene kits</div>
                  <div className="flex flex-col py-xs">
                    <div className="flex items-center gap-sm">
                      <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                        <span className="w-3 h-3 border-2 border-light-on-surface bg-light-surface block" />
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">Pickup: South Hub</span>
                    </div>
                    <div className="w-5 flex justify-center my-xs" aria-hidden="true">
                      <span className="w-0.5 h-4 bg-light-outline-variant block" />
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-5 h-5 flex items-center justify-center shrink-0 text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Destination: River School
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-xs px-sm py-xs rounded-sm bg-medium-container text-on-medium-container font-label text-label-md tabular-nums">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      history
                    </span>
                    <span id="d59-saved-text">Last saved at 12:15 IST (older copy)</span>
                  </div>
                  <div className="flex flex-col gap-md pt-xs">
                    <button
                      type="button"
                      data-open-task="D-59"
                      className="open-task-btn w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>Open assignment</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    <button
                      type="button"
                      id="update-d59-btn"
                      className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary"
                        aria-hidden="true"
                      >
                        system_update_alt
                      </span>
                      <span>Update offline copy</span>
                    </button>
                  </div>
                </article>
              </section>
              <section aria-labelledby="group-completed-heading" className="flex flex-col gap-md">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2
                    id="group-completed-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    Completed
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface tabular-nums">1</span>
                </div>
                <article
                  data-task-id="D-55"
                  className="task-card bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-55
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Delivered</span>
                    </span>
                  </div>
                  <div className="font-headline text-label-lg text-light-on-surface">80 L drinking water</div>
                  <div className="flex flex-col py-xs">
                    <div className="flex items-center gap-sm">
                      <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                        <span className="w-3 h-3 border-2 border-light-on-surface bg-light-surface block" />
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">Pickup: East Depot</span>
                    </div>
                    <div className="w-5 flex justify-center my-xs" aria-hidden="true">
                      <span className="w-0.5 h-4 bg-light-outline-variant block" />
                    </div>
                    <div className="flex items-center gap-sm">
                      <span
                        className="w-5 h-5 flex items-center justify-center shrink-0 text-light-primary"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        Destination: River School
                      </span>
                    </div>
                  </div>
                </article>
              </section>
            </div>
            <aside
              id="desktop-task-detail"
              aria-label="Selected assignment detail"
              className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-[88px] flex-col gap-md bg-light-surface border border-light-outline-variant rounded-lg p-lg"
            >
              <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-light-on-surface">Selected assignment</span>
                  <h2
                    id="desktop-detail-id"
                    className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                  >
                    D-61
                  </h2>
                </div>
                <span
                  id="desktop-detail-status"
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                >
                  Assigned
                </span>
              </div>
              <div className="font-headline text-title-lg text-light-on-surface" id="desktop-detail-cargo">
                60 L drinking water
              </div>
              <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                    <span className="w-3 h-3 border-2 border-light-on-surface bg-light-surface block" />
                  </span>
                  <span id="desktop-detail-pickup" className="font-body text-body-lg text-light-on-surface">
                    Pickup: East Depot · Bay 2
                  </span>
                </div>
                <div className="w-5 flex justify-center" aria-hidden="true">
                  <span className="w-0.5 h-5 bg-light-outline-variant block" />
                </div>
                <div className="flex items-center gap-sm">
                  <span
                    className="w-5 h-5 flex items-center justify-center shrink-0 text-light-primary"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[20px]">location_on</span>
                  </span>
                  <span
                    id="desktop-detail-destination"
                    className="font-body text-body-lg text-light-on-surface"
                  >
                    Destination: Yamuna Vihar · Sector 4
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant font-body text-body-md text-light-on-surface">
                <div className="flex items-center justify-between gap-sm">
                  <span>Assigned vehicle</span>
                  <span id="desktop-detail-vehicle" className="font-semibold tabular-nums">
                    DL-01-REL-442
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span>Offline availability</span>
                  <span id="desktop-detail-offline" className="font-semibold tabular-nums">
                    Not saved locally
                  </span>
                </div>
              </div>
              <div className="pt-sm flex flex-col gap-md">
                <Link
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/offline-queue"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary"
                    aria-hidden="true"
                  >
                    sync
                  </span>
                  <span>Go to sync queue (2 pending)</span>
                </Link>
              </div>
            </aside>
          </div>
          <section
            id="variant-no-assignments"
            hidden
            className="mt-xl bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
          >
            <h2 className="font-headline text-title-lg text-light-on-surface">No assignments</h2>
            <p className="font-body text-body-md text-light-on-surface">
              You have no active deliveries assigned for this shift.
            </p>
            <Link
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md"
              to="/offline-queue"
            >
              Check sync queue
            </Link>
          </section>
          <section
            id="variant-cached-copy"
            hidden
            className="mt-xl bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
          >
            <div className="flex items-center justify-between gap-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">Cached copy active</h2>
              <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-md">
                Offline
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface">
              Showing your locally saved copy of D-61. Saved at 14:08 IST.
            </p>
          </section>
          <section
            id="variant-failed-refresh"
            hidden
            className="mt-xl bg-critical-container border border-critical/30 rounded-lg p-lg flex flex-col gap-md"
          >
            <h2 className="font-headline text-title-lg text-on-critical-container">
              Could not refresh assignments
            </h2>
            <p className="font-body text-body-md text-on-critical-container">
              Connection timed out. Your last saved tasks remain available offline.
            </p>
            <button
              type="button"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
            >
              Try again
            </button>
          </section>
        </main>
        <VolunteerNav />
      </div>
    </div>
  )
}
