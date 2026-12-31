import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './MyRequestsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function MyRequestsPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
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
            <div className="lg:col-span-7 flex flex-col gap-md min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <h1
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface"
                  data-design-text-token="display-lg-mobile"
                >
                  My requests
                </h1>
                <Link
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  to="/request-assistance"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    add
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    New request
                  </span>
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <button
                  type="button"
                  id="open-filter-sheet-btn"
                  aria-expanded="false"
                  aria-controls="filter-sheet"
                  className="inline-flex items-center gap-xs min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    tune
                  </span>
                  <span
                    id="filter-btn-label"
                    className="font-label text-label-md tabular-nums"
                    data-design-text-token="label-md"
                  >
                    Filters (2)
                  </span>
                </button>
                <p
                  id="result-count"
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                  data-design-text-token="body-md"
                >
                  Showing 1–3 of 4 requests
                </p>
              </div>
              <div
                id="active-chips-bar"
                className="flex flex-wrap items-center gap-xs"
                aria-label="Active filters"
              >
                <button
                  type="button"
                  data-filter-kind="status"
                  data-filter-value="Requested"
                  aria-label="Remove filter Status: Requested"
                  className="inline-flex items-center gap-xs min-h-2xl px-md rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-sm" data-design-text-token="label-sm">
                    Status: Requested
                  </span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    close
                  </span>
                </button>
                <button
                  type="button"
                  data-filter-kind="status"
                  data-filter-value="Verified"
                  aria-label="Remove filter Status: Verified"
                  className="inline-flex items-center gap-xs min-h-2xl px-md rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-sm" data-design-text-token="label-sm">
                    Status: Verified
                  </span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <section id="requests-list-section" aria-label="Submitted requests">
                <div
                  id="requests-list"
                  className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant"
                >
                  <Link
                    data-status="Requested"
                    data-urgency="High"
                    className="flex items-center justify-between gap-md p-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/request-timeline"
                  >
                    <div className="flex flex-col gap-xs min-w-0 flex-1">
                      <span
                        className="font-headline text-title-lg text-light-on-surface tabular-nums text-balance"
                        data-design-text-token="title-lg"
                      >
                        Drinking water · <span className="whitespace-nowrap">100 L</span>
                      </span>
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          R-104
                        </span>
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            warning
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            High
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="w-28 shrink-0 flex items-center justify-end gap-xs">
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          Requested
                        </span>
                      </span>
                    </div>
                  </Link>
                  <Link
                    data-status="Verified"
                    data-urgency="Medium"
                    className="flex items-center justify-between gap-md p-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/request-timeline"
                  >
                    <div className="flex flex-col gap-xs min-w-0 flex-1">
                      <span
                        className="font-headline text-title-lg text-light-on-surface tabular-nums"
                        data-design-text-token="title-lg"
                      >
                        Blankets · 15 units
                      </span>
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          R-102
                        </span>
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            schedule
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Medium
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="w-28 shrink-0 flex items-center justify-end gap-xs">
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          verified
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          Verified
                        </span>
                      </span>
                    </div>
                  </Link>
                  <Link
                    data-status="Requested"
                    data-urgency="Critical"
                    className="flex items-center justify-between gap-md p-md min-h-2xl hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/request-timeline"
                  >
                    <div className="flex flex-col gap-xs min-w-0 flex-1">
                      <span
                        className="font-headline text-title-lg text-light-on-surface tabular-nums"
                        data-design-text-token="title-lg"
                      >
                        Oral rehydration salts · 40 packets
                      </span>
                      <div className="flex flex-wrap items-center gap-sm">
                        <span
                          className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                          data-design-text-token="body-md"
                        >
                          R-099
                        </span>
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            error
                          </span>
                          <span className="font-label text-label-sm" data-design-text-token="label-sm">
                            Critical
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="w-28 shrink-0 flex items-center justify-end gap-xs">
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm" data-design-text-token="label-sm">
                          Requested
                        </span>
                      </span>
                    </div>
                  </Link>
                </div>
                <div id="pagination-bar" className="mt-md flex items-center justify-between gap-sm">
                  <button
                    type="button"
                    id="prev-page-btn"
                    disabled
                    className="inline-flex items-center justify-center gap-xs min-h-2xl px-md bg-light-surface-muted text-light-on-surface-variant rounded-md border border-light-outline-variant opacity-60 cursor-not-allowed font-label text-label-md"
                    data-design-text-token="label-md"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_left
                    </span>
                    <span>Previous</span>
                  </button>
                  <span
                    id="page-indicator"
                    className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="body-md"
                  >
                    Page 1 of 2
                  </span>
                  <button
                    type="button"
                    id="next-page-btn"
                    className="inline-flex items-center justify-center gap-xs min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                  >
                    <span>Next</span>
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </section>
              <section
                id="variant-no-matches"
                aria-labelledby="no-matches-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-center text-center gap-md"
              >
                <span
                  className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  filter_list_off
                </span>
                <div className="flex flex-col gap-xs max-w-prose">
                  <h2
                    id="no-matches-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    No requests match these filters
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Clear your active status or urgency filters to see all submitted requests.
                  </p>
                </div>
                <button
                  type="button"
                  id="empty-reset-filters-btn"
                  className="inline-flex items-center justify-center min-h-2xl px-lg bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                >
                  Reset filters
                </button>
              </section>
              <section
                id="variant-no-history"
                aria-labelledby="no-history-heading"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-center text-center gap-md"
              >
                <span
                  className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  assignment
                </span>
                <div className="flex flex-col gap-xs max-w-prose">
                  <h2
                    id="no-history-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    No requests submitted yet
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    When you request drinking water, food, or supplies, your reference codes and status
                    updates will appear here.
                  </p>
                </div>
                <Link
                  className="inline-flex items-center justify-center min-h-2xl px-lg bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                  to="/request-assistance"
                >
                  New request
                </Link>
              </section>
              <section
                id="variant-fetch-error"
                aria-labelledby="fetch-error-heading"
                role="alert"
                hidden
                className="bg-critical-container border border-light-outline-variant rounded-md p-lg flex flex-col items-center text-center gap-md"
              >
                <span
                  className="material-symbols-outlined text-headline-lg text-on-critical-container"
                  aria-hidden="true"
                >
                  wifi_off
                </span>
                <div className="flex flex-col gap-xs max-w-prose">
                  <h2
                    id="fetch-error-heading"
                    className="font-headline text-title-lg text-on-critical-container"
                    data-design-text-token="title-lg"
                  >
                    Could not load your requests
                  </h2>
                  <p
                    className="font-body text-body-md text-on-critical-container text-pretty"
                    data-design-text-token="body-md"
                  >
                    Check your connection and try again. Your saved filters are still applied.
                  </p>
                </div>
                <button
                  type="button"
                  id="retry-fetch-btn"
                  className="inline-flex items-center justify-center min-h-2xl px-lg bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                >
                  Retry
                </button>
              </section>
            </div>
            <aside aria-label="Request status guide" className="hidden lg:flex lg:col-span-5 flex-col gap-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  What statuses mean
                </h2>
                <dl className="flex flex-col gap-sm">
                  <div className="flex flex-col gap-xs">
                    <dt
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Requested
                    </dt>
                    <dd
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Waiting for a local coordinator to review your request.
                    </dd>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <dt
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Verified
                    </dt>
                    <dd
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Checked by a coordinator and queued for dispatch.
                    </dd>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <dt
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Confirmed
                    </dt>
                    <dd
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Delivery has been confirmed at the drop-off point.
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </main>
        <div
          id="filter-sheet"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-sheet-heading"
          hidden
          className="fixed inset-0 z-40 bg-light-on-surface/40 flex items-end sm:items-center justify-center p-0 sm:p-md"
        >
          <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-t-lg sm:rounded-md p-lg flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-sm">
              <h2
                id="filter-sheet-heading"
                className="font-headline text-title-lg text-light-on-surface"
                data-design-text-token="title-lg"
              >
                Filter requests
              </h2>
              <button
                type="button"
                id="close-filter-sheet-btn"
                aria-label="Close filter sheet"
                className="min-h-2xl min-w-2xl inline-flex items-center justify-center rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <fieldset className="flex flex-col gap-sm">
              <legend
                className="font-label text-label-md text-light-on-surface mb-xs"
                data-design-text-token="label-md"
              >
                Status
              </legend>
              <div className="grid grid-cols-2 gap-sm">
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    defaultValue="Requested"
                    defaultChecked
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Requested
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    defaultValue="Verified"
                    defaultChecked
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Verified
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    defaultValue="Rejected"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Rejected
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    defaultValue="Cancelled"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Cancelled
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="status"
                    defaultValue="Confirmed"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Confirmed
                  </span>
                </label>
              </div>
            </fieldset>
            <fieldset className="flex flex-col gap-sm">
              <legend
                className="font-label text-label-md text-light-on-surface mb-xs"
                data-design-text-token="label-md"
              >
                Urgency
              </legend>
              <div className="grid grid-cols-2 gap-sm">
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="urgency"
                    defaultValue="Critical"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Critical
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="urgency"
                    defaultValue="High"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    High
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="urgency"
                    defaultValue="Medium"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Medium
                  </span>
                </label>
                <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    name="urgency"
                    defaultValue="Low"
                    className="h-4 w-4 text-light-primary border-light-outline-variant rounded-sm focus:ring-light-primary"
                  />
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    Low
                  </span>
                </label>
              </div>
            </fieldset>
            <div className="flex gap-sm">
              <button
                type="button"
                id="sheet-reset-btn"
                className="flex-1 min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                Reset filters
              </button>
              <button
                type="button"
                id="sheet-apply-btn"
                className="flex-1 min-h-2xl px-md bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
        <CitizenNav />
      </div>
    </div>
  )
}
