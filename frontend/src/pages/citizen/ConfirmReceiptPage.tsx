import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './ConfirmReceiptPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ConfirmReceiptPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                aria-label="Back to Request R-104"
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/request-timeline"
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
              <section
                id="handover-main-card"
                aria-labelledby="handover-question"
                className="bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg flex flex-col gap-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <span
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-md"
                  >
                    Shipment D-61 · Request R-104
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Drinking water
                  </span>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="flex flex-wrap items-center gap-md">
                    <span
                      className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums"
                      data-design-text-token="display-lg-mobile"
                    >
                      45 L
                    </span>
                    <span
                      data-component-id="badge-medium"
                      data-component-type="badge"
                      data-component-variant="warning"
                      role="status"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container shrink-0"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        pie_chart
                      </span>
                      <span className="font-label text-label-sm" data-design-text-token="label-sm">
                        Partial
                      </span>
                    </span>
                  </div>
                  <h1
                    id="handover-question"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Did you receive 45 L?
                  </h1>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    The second shipment for R-104 is recorded separately.
                  </p>
                </div>
                <dl className="bg-light-surface-ground border border-light-outline-variant rounded-sm divide-y divide-light-outline-variant">
                  <div className="flex items-center justify-between gap-sm px-md py-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Assigned
                    </dt>
                    <dd
                      className="font-label text-label-md text-light-on-surface tabular-nums"
                      data-design-text-token="label-md"
                    >
                      60 L
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-sm px-md py-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Reported delivered
                    </dt>
                    <dd
                      className="font-label text-label-md text-light-on-surface tabular-nums"
                      data-design-text-token="label-md"
                    >
                      45 L
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-sm px-md py-sm">
                    <dt
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Short on this shipment
                    </dt>
                    <dd
                      className="font-label text-label-md text-on-medium-container tabular-nums"
                      data-design-text-token="label-md"
                    >
                      15 L
                    </dd>
                  </div>
                </dl>
                <div className="flex flex-col gap-sm pt-xs">
                  <button
                    type="button"
                    id="choose-yes-btn"
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      Yes, I received 45 L
                    </span>
                  </button>
                  <button
                    type="button"
                    id="choose-different-btn"
                    data-component-id="button-secondary"
                    data-component-type="button"
                    data-component-variant="secondary"
                    className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      The amount is different
                    </span>
                  </button>
                </div>
              </section>
              <section
                id="variant-second-review"
                aria-labelledby="second-review-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg"
              >
                <div className="flex flex-col gap-xs">
                  <span
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-md"
                  >
                    Final check · D-61
                  </span>
                  <h2
                    id="second-review-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Confirm exactly 45 L received?
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    This records 45 L delivered for shipment D-61 and leaves the 15 L shortfall visible on
                    R-104.
                  </p>
                </div>
                <div className="flex flex-col gap-sm">
                  <button
                    type="button"
                    id="final-confirm-btn"
                    className="w-full inline-flex items-center justify-center min-h-2xl px-lg bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-lg"
                  >
                    Confirm 45 L received
                  </button>
                  <button
                    type="button"
                    id="back-to-choice-btn"
                    className="w-full inline-flex items-center justify-center min-h-2xl px-lg bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    Go back
                  </button>
                </div>
              </section>
              <section
                id="variant-confirmed-success"
                aria-labelledby="confirmed-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="confirmed-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Receipt confirmed
                  </h2>
                  <span
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Confirmed
                    </span>
                  </span>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  45 L has been recorded for D-61. Request R-104 has been refreshed with this update.
                </p>
                <Link
                  className="w-full inline-flex items-center justify-center min-h-2xl px-lg bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-lg"
                  to="/request-timeline"
                >
                  Return to R-104
                </Link>
              </section>
              <section
                id="variant-mismatch"
                aria-labelledby="mismatch-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="mismatch-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Quantity not confirmed
                  </h2>
                  <span
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      warning
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Needs review
                    </span>
                  </span>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  The reported 45 L has been kept unchanged without confirming. Share this shipment reference
                  with your local coordinator so they can update the delivery record.
                </p>
                <div className="bg-light-surface-ground border border-light-outline-variant rounded-md p-md flex items-center justify-between gap-md">
                  <div className="flex flex-col gap-xs">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Shipment reference
                    </span>
                    <span
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      D-61
                    </span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span
                      id="copy-d61-feedback"
                      role="status"
                      className="font-label text-label-sm text-light-primary"
                      hidden
                      data-design-text-token="label-sm"
                    >
                      Copied
                    </span>
                    <button
                      type="button"
                      id="copy-d61-btn"
                      aria-label="Copy shipment reference D-61"
                      className="inline-flex items-center gap-xs min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className="material-symbols-outlined text-body-lg text-light-primary"
                        aria-hidden="true"
                      >
                        content_copy
                      </span>
                      <span data-design-text-token="label-md">Copy</span>
                    </button>
                  </div>
                </div>
                <Link
                  className="w-full inline-flex items-center justify-center min-h-2xl px-lg bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-lg"
                  to="/request-timeline"
                >
                  Return to R-104 details
                </Link>
              </section>
              <section
                id="variant-conflict"
                aria-labelledby="conflict-heading"
                role="alert"
                hidden
                className="bg-critical-container border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <h2
                  id="conflict-heading"
                  className="font-headline text-title-lg text-on-critical-container"
                  data-design-text-token="title-lg"
                >
                  Shipment quantities changed
                </h2>
                <p
                  className="font-body text-body-md text-on-critical-container text-pretty"
                  data-design-text-token="body-md"
                >
                  A coordinator updated D-61 while this screen was open. Reload the latest quantities before
                  confirming.
                </p>
                <button
                  type="button"
                  id="reload-quantities-btn"
                  className="w-full inline-flex items-center justify-center min-h-2xl px-lg bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                >
                  Reload quantities
                </button>
              </section>
            </div>
            <aside aria-label="Handover guidance" className="hidden lg:flex lg:col-span-5 flex-col gap-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  About partial deliveries
                </h2>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Confirm only the exact amount handed over for shipment D-61. Any remaining quantity stays
                  tracked separately under R-104.
                </p>
              </div>
            </aside>
          </div>
        </main>
        <CitizenNav />
      </div>
    </div>
  )
}
