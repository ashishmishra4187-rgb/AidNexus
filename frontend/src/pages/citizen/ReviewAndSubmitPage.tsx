import { useRequestDraft } from '../../hooks/useRequestDraft'
import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './ReviewAndSubmitPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ReviewAndSubmitPage() {
  const draft = useRequestDraft()
  const colors: Record<string, string> = {
    critical: 'bg-critical-container text-on-critical-container',
    high: 'bg-high-container text-on-high-container',
    medium: 'bg-medium-container text-on-medium-container',
    low: 'bg-low-container text-on-low-container',
  }
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                aria-label="Back to Step 2 Location"
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/choose-location"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start pb-2xl lg:pb-0">
            <div className="lg:col-span-7 flex flex-col gap-lg min-w-0">
              <section aria-label="Request progress" className="flex flex-col gap-xs">
                <div
                  className="grid grid-cols-3 gap-sm"
                  role="progressbar"
                  aria-valuenow={3}
                  aria-valuemin={1}
                  aria-valuemax={3}
                  aria-label="Step 3 of 3: Review"
                >
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Need
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Location
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Review
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-sm pt-xs">
                  <div className="flex flex-col gap-xs">
                    <span
                      className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="label-md"
                    >
                      Step 3 of 3
                    </span>
                    <h1
                      className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                      data-design-text-token="display-lg-mobile"
                    >
                      Review and submit
                    </h1>
                  </div>
                  <span
                    id="draft-status-pill"
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      edit_note
                    </span>
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      Draft · Not yet sent
                    </span>
                  </span>
                </div>
              </section>
              <section
                id="review-summary-card"
                aria-label="Request summary receipt"
                className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant"
              >
                <div className="p-md sm:p-lg flex flex-col gap-md">
                  <div className="flex items-start justify-between gap-md">
                    <div className="flex flex-col gap-xs min-w-0">
                      <p
                        className="font-headline text-title-lg font-semibold text-light-on-surface tabular-nums"
                        data-design-text-token="title-lg"
                      >
                        {draft.quantity} {draft.unit} of {draft.resource}
                      </p>
                      <p
                        className="font-body text-body-lg text-light-on-surface-variant tabular-nums"
                        data-design-text-token="body-lg"
                      >
                        For {draft.people} people
                      </p>
                    </div>
                    <span
                      data-component-id="badge-high"
                      data-component-type="badge"
                      data-component-variant="warning"
                      role="status"
                      className={
                        'inline-flex items-center gap-xs px-sm py-xs rounded-full capitalize shrink-0 ' +
                        colors[draft.urgency]
                      }
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        warning
                      </span>
                      <span className="font-label text-label-sm" data-design-text-token="label-sm">
                        {draft.urgency}
                      </span>
                    </span>
                  </div>
                  <div>
                    <Link
                      className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/request-assistance"
                    >
                      Edit quantity
                    </Link>
                  </div>
                </div>
                <div className="p-md sm:p-lg flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Drop-off point and note
                    </h2>
                    <Link
                      className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/choose-location"
                    >
                      Edit location
                    </Link>
                  </div>
                  <div className="relative w-full h-32 bg-map-land border border-light-outline-variant rounded-sm overflow-hidden">
                    <svg
                      viewBox="0 0 360 130"
                      preserveAspectRatio="xMidYMid slice"
                      className="w-full h-full"
                      aria-label="Pinned drop-off map near Yamuna Vihar"
                    >
                      <rect width="360" height="130" fill="#FAFDFE" />
                      <path
                        d="M-10 20 C60 35, 110 75, 180 95 C250 115, 310 118, 370 125 L370 140 L-10 140 Z"
                        fill="#BFD8E6"
                        opacity="0.55"
                      />
                      <path
                        d="M0 45 H360 M0 85 H360 M90 0 V130 M180 0 V130 M270 0 V130"
                        stroke="#D8E5E9"
                        strokeWidth="1.5"
                      />
                      <g transform="translate(180, 62)">
                        <ellipse cx="0" cy="2" rx="5" ry="2" fill="#102D40" opacity="0.25" />
                        <path
                          d="M0 -24C-5.5 -24 -10 -19.5 -10 -14C-10 -6.5 0 2 0 2C0 2 10 -6.5 10 -14C10 -19.5 5.5 -24 0 -24Z"
                          fill="#006F66"
                          stroke="#FFFFFF"
                          strokeWidth="1.75"
                        />
                        <circle cx="0" cy="-14" r="3.5" fill="#FFFFFF" />
                      </g>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <p
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Selected point
                    </p>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      {draft.lat}, {draft.lng}
                    </p>
                  </div>
                  <div className="bg-light-surface-ground border border-light-outline-variant rounded-sm p-md">
                    <p
                      className="font-label text-label-sm text-light-on-surface-variant mb-xs"
                      data-design-text-token="label-sm"
                    >
                      Your note
                    </p>
                    <p
                      className="font-body text-body-lg text-light-on-surface text-pretty"
                      data-design-text-token="body-lg"
                    >
                      {draft.notes || 'No additional notes'}
                    </p>
                  </div>
                </div>
              </section>
              <div id="desktop-submit-wrap" className="hidden lg:block">
                <button
                  type="button"
                  id="desktop-submit-btn"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Submit request
                  </span>
                </button>
              </div>
              <section
                id="variant-unknown-outcome"
                aria-labelledby="unknown-heading"
                role="alert"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-body-lg text-on-medium-container mt-xs shrink-0"
                    aria-hidden="true"
                  >
                    wifi_off
                  </span>
                  <div className="flex flex-col gap-xs">
                    <h2
                      id="unknown-heading"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      We could not confirm whether your request was sent
                    </h2>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant text-pretty"
                      data-design-text-token="body-md"
                    >
                      Check your requests list first so you do not send a duplicate request.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-sm">
                  <Link
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-md bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-lg"
                    to="/my-requests"
                  >
                    Check my requests
                  </Link>
                  <button
                    type="button"
                    id="retry-submit-btn"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    Retry submit
                  </button>
                </div>
              </section>
              <section
                id="variant-success"
                aria-labelledby="success-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg"
              >
                <div className="flex items-start justify-between gap-md">
                  <div className="flex flex-col gap-xs">
                    <h2
                      id="success-heading"
                      className="font-headline text-headline-lg text-light-on-surface"
                      data-design-text-token="headline-lg"
                    >
                      Request received
                    </h2>
                    <p
                      className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                      data-design-text-token="body-lg"
                    >
                      A local coordinator will review your request next and match it with nearby supplies.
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
                      Requested
                    </span>
                  </span>
                </div>
                <div className="bg-light-surface-ground border border-light-outline-variant rounded-md p-md flex items-center justify-between gap-md">
                  <div className="flex flex-col gap-xs">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Reference
                    </span>
                    <span
                      id="submitted-ref"
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      R-104
                    </span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span
                      id="copy-feedback"
                      role="status"
                      className="font-label text-label-sm text-light-primary"
                      hidden
                      data-design-text-token="label-sm"
                    >
                      Copied
                    </span>
                    <button
                      type="button"
                      id="copy-ref-btn"
                      aria-label="Copy reference R-104"
                      className="inline-flex items-center justify-center gap-xs min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-lg"
                  to="/request-timeline"
                >
                  Track request
                </Link>
              </section>
            </div>
            <aside aria-label="Submission context" className="hidden lg:flex lg:col-span-5 flex-col gap-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Before you submit
                </h2>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Check that your drop-off pin and entrance note match. Once submitted, your request enters
                  coordinator review and receives a tracking reference.
                </p>
              </div>
            </aside>
          </div>
        </main>
        <div
          id="mobile-submit-bar"
          className="lg:hidden fixed bottom-14 inset-x-0 z-20 bg-light-surface border-t border-light-outline-variant px-md py-sm"
        >
          <button
            type="button"
            id="mobile-submit-btn"
            className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-lg" data-design-text-token="label-lg">
              Submit request
            </span>
          </button>
        </div>
        <CitizenNav />
      </div>
    </div>
  )
}
