import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './RequestTimelinePage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RequestTimelinePage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                aria-label="Back to My requests"
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/my-requests"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span data-design-text-token="label-md">Back</span>
              </Link>
              <span className="h-5 w-px bg-light-outline-variant" aria-hidden="true" />
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
                  className="font-headline text-title-lg text-light-on-surface tracking-tight"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
            </div>
            <button
              type="button"
              aria-label="Open account menu for Asha Verma"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-light-primary text-body-lg" aria-hidden="true">
                account_circle
              </span>
              <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                Asha Verma
              </span>
            </button>
          </div>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-lg pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-7 flex flex-col gap-lg min-w-0">
              <section aria-labelledby="timeline-heading" className="flex flex-col gap-sm">
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <h1
                    id="timeline-heading"
                    className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface tabular-nums"
                    data-design-text-token="display-lg-mobile"
                  >
                    R-104
                  </h1>
                  <span
                    id="request-status-badge"
                    data-component-id="badge-success"
                    data-component-type="badge"
                    data-component-variant="success"
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      verified
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Verified
                    </span>
                  </span>
                </div>
                <p
                  className="font-body text-body-lg text-light-on-surface tabular-nums"
                  data-design-text-token="body-lg"
                >
                  Requested 100 L of drinking water · 50 people · Yamuna Vihar
                </p>
              </section>
              <div id="timeline-active-flow" className="flex flex-col gap-md">
                <section
                  aria-label="Request milestones"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg"
                >
                  <ol className="relative flex flex-col gap-md">
                    <li className="relative flex items-start gap-md">
                      <div className="flex flex-col items-center self-stretch">
                        <span
                          className="w-3 h-3 rounded-full bg-light-primary mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="w-px flex-1 bg-light-outline-variant mt-xs" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0 pb-sm flex items-baseline justify-between gap-sm">
                        <div className="flex flex-col gap-xs">
                          <span
                            className="font-label text-label-md text-light-on-surface"
                            data-design-text-token="label-md"
                          >
                            Requested
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            Submitted for 100 L drinking water
                          </span>
                        </div>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums shrink-0"
                          data-design-text-token="body-md"
                        >
                          12:40 IST
                        </span>
                      </div>
                    </li>
                    <li className="relative flex items-start gap-md">
                      <div className="flex flex-col items-center">
                        <span
                          className="w-3 h-3 rounded-full bg-light-primary mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex items-baseline justify-between gap-sm">
                        <div className="flex flex-col gap-xs">
                          <span
                            className="font-label text-label-md text-light-on-surface"
                            data-design-text-token="label-md"
                          >
                            Verified
                          </span>
                          <span
                            className="font-body text-body-md text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            Split into two shipments to match available vehicles
                          </span>
                        </div>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums shrink-0"
                          data-design-text-token="body-md"
                        >
                          13:05 IST
                        </span>
                      </div>
                    </li>
                  </ol>
                </section>
                <div className="flex items-center gap-sm px-md" aria-hidden="true">
                  <span className="h-px flex-1 bg-light-outline-variant" />
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Two shipments
                  </span>
                  <span className="h-px flex-1 bg-light-outline-variant" />
                </div>
                <div className="flex flex-col gap-md">
                  <section
                    id="shipment-1-card"
                    aria-labelledby="shipment-1-heading"
                    className="bg-light-surface border-2 border-light-primary rounded-md p-md sm:p-lg flex flex-col gap-md"
                  >
                    <div className="flex items-start justify-between gap-md">
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          className="font-label text-label-sm text-light-primary tabular-nums"
                          data-design-text-token="label-sm"
                        >
                          Shipment 1 of 2
                        </span>
                        <h2
                          id="shipment-1-heading"
                          className="font-headline text-title-lg text-light-on-surface inline-flex items-center gap-xs tabular-nums"
                          data-design-text-token="title-lg"
                        >
                          <span
                            className="material-symbols-outlined text-body-lg text-light-primary"
                            aria-hidden="true"
                          >
                            water_drop
                          </span>
                          <span>60 L drinking water</span>
                        </h2>
                      </div>
                      <span
                        id="shipment-1-badge"
                        role="status"
                        className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container shrink-0"
                      >
                        <span
                          id="shipment-1-badge-icon"
                          className="material-symbols-outlined text-body-md"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span
                          id="shipment-1-badge-text"
                          className="font-label text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          Delivered
                        </span>
                      </span>
                    </div>
                    <ol className="flex flex-col gap-sm pt-xs border-t border-light-outline-variant">
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                          data-design-text-token="body-md"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-light-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>Dispatched</span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          13:20 IST
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                          data-design-text-token="body-md"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-light-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>Arrived at Yamuna Vihar</span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          14:10 IST
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface-variant"
                          data-design-text-token="body-md"
                        >
                          <span
                            id="shipment-1-confirm-dot"
                            className="w-2.5 h-2.5 rounded-full border-2 border-light-outline-variant bg-light-surface shrink-0"
                            aria-hidden="true"
                          />
                          <span id="shipment-1-confirm-label">Confirmed by you</span>
                        </span>
                        <span
                          id="shipment-1-confirm-time"
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        />
                      </li>
                    </ol>
                    <button
                      type="button"
                      id="confirm-shipment-1-btn"
                      data-component-id="button-primary"
                      data-component-type="button"
                      data-component-variant="primary"
                      className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        inventory
                      </span>
                      <span className="font-label text-label-lg" data-design-text-token="label-lg">
                        Confirm delivery
                      </span>
                    </button>
                  </section>
                  <section
                    id="shipment-2-card"
                    aria-labelledby="shipment-2-heading"
                    className="bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg flex flex-col gap-md"
                  >
                    <div className="flex items-start justify-between gap-md">
                      <div className="flex flex-col gap-xs min-w-0">
                        <span
                          className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                          data-design-text-token="label-sm"
                        >
                          Shipment 2 of 2
                        </span>
                        <h2
                          id="shipment-2-heading"
                          className="font-headline text-title-lg text-light-on-surface inline-flex items-center gap-xs tabular-nums"
                          data-design-text-token="title-lg"
                        >
                          <span
                            className="material-symbols-outlined text-body-lg text-light-primary"
                            aria-hidden="true"
                          >
                            water_drop
                          </span>
                          <span>40 L drinking water</span>
                        </h2>
                      </div>
                      <span
                        role="status"
                        className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container shrink-0"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          local_shipping
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          In transit
                        </span>
                      </span>
                    </div>
                    <ol className="flex flex-col gap-sm pt-xs border-t border-light-outline-variant">
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                          data-design-text-token="body-md"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full bg-light-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>Dispatched</span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          14:05 IST
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface-variant"
                          data-design-text-token="body-md"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border-2 border-light-outline-variant bg-light-surface shrink-0"
                            aria-hidden="true"
                          />
                          <span>Arrived at Yamuna Vihar</span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        />
                      </li>
                      <li className="flex items-center justify-between gap-sm">
                        <span
                          className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface-variant"
                          data-design-text-token="body-md"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border-2 border-light-outline-variant bg-light-surface shrink-0"
                            aria-hidden="true"
                          />
                          <span>Confirmed by you</span>
                        </span>
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        />
                      </li>
                    </ol>
                  </section>
                </div>
                <div className="pt-xs">
                  <button
                    type="button"
                    id="open-cancel-confirm-btn"
                    className="w-full inline-flex items-center justify-center gap-xs min-h-2xl px-md bg-light-surface text-critical rounded-md border border-light-outline-variant hover:bg-critical-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change font-label text-label-md"
                    data-design-text-token="label-md"
                  >
                    Cancel request
                  </button>
                </div>
              </div>
              <section
                id="variant-rejected"
                aria-labelledby="rejected-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="rejected-heading"
                    className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    data-design-text-token="title-lg"
                  >
                    R-104
                  </h2>
                  <span
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      cancel
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Rejected
                    </span>
                  </span>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  This request was closed at 13:10 IST because duplicate coverage was already assigned to your
                  block.
                </p>
                <Link
                  className="w-full inline-flex items-center justify-center min-h-2xl px-md bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                  to="/request-assistance"
                >
                  New request
                </Link>
              </section>
              <section
                id="variant-cancelled"
                aria-labelledby="cancelled-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="cancelled-heading"
                    className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    data-design-text-token="title-lg"
                  >
                    R-104
                  </h2>
                  <span
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      block
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Cancelled
                    </span>
                  </span>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  You cancelled this request at 13:15 IST. No further deliveries are scheduled.
                </p>
                <Link
                  className="w-full inline-flex items-center justify-center min-h-2xl px-md bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                  to="/request-assistance"
                >
                  New request
                </Link>
              </section>
            </div>
            <aside aria-label="Delivery summary" className="hidden lg:flex lg:col-span-5 flex-col gap-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Split delivery summary
                </h2>
                <dl className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Requested total
                    </dt>
                    <dd
                      className="font-label text-label-md text-light-on-surface tabular-nums"
                      data-design-text-token="label-md"
                    >
                      100 L
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Shipment 1 of 2
                    </dt>
                    <dd
                      className="font-label text-label-md text-light-primary tabular-nums"
                      data-design-text-token="label-md"
                    >
                      60 L · Delivered
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Shipment 2 of 2
                    </dt>
                    <dd
                      className="font-label text-label-md text-light-on-surface tabular-nums"
                      data-design-text-token="label-md"
                    >
                      40 L · In transit
                    </dd>
                  </div>
                </dl>
                <p
                  className="font-body text-body-md text-light-on-surface-variant pt-sm border-t border-light-outline-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Confirm each shipment only after supplies arrive at your drop-off point.
                </p>
              </div>
            </aside>
          </div>
        </main>
        <div
          id="cancel-confirm-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-dialog-heading"
          hidden
          className="fixed inset-0 z-40 bg-light-on-surface/40 flex items-center justify-center p-md"
        >
          <div className="w-full max-w-sm bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
            <h2
              id="cancel-dialog-heading"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Cancel request R-104?
            </h2>
            <p
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              This will cancel any unconfirmed remaining deliveries for this request.
            </p>
            <div className="flex gap-sm">
              <button
                type="button"
                id="keep-request-btn"
                className="flex-1 min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                Keep request
              </button>
              <button
                type="button"
                id="confirm-cancel-btn"
                className="flex-1 min-h-2xl px-md bg-critical text-light-on-error rounded-md border border-critical hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                Confirm cancel
              </button>
            </div>
          </div>
        </div>
        <CitizenNav />
      </div>
    </div>
  )
}
