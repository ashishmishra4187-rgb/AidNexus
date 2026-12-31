import { Link } from 'react-router-dom'
import { setup } from './FieldRequestDraftPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function FieldRequestDraftPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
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
              <span className="font-headline text-title-lg text-light-on-surface tracking-tight truncate">
                Field request
              </span>
            </div>
            <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm border border-light-outline-variant shrink-0">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                smartphone
              </span>
              <span>Saved locally</span>
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-6xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <section
            aria-label="Local draft notice"
            className="mb-lg bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm"
          >
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-title-lg text-light-on-surface">
                This draft stays on this device
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Signed-in submitter:{' '}
                <strong className="text-light-on-surface">Rohan Verma (Volunteer)</strong> · Recorded under
                your permitted account.
              </p>
            </div>
            <div className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
              Operation ID: OP-FLD-2026-084
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <form id="field-request-form" className="lg:col-span-7 flex flex-col gap-md min-w-0" noValidate>
              <section
                aria-labelledby="resource-section-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    id="resource-section-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    Need details
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Cached catalog
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="resource-select" className="font-label text-label-md text-light-on-surface">
                    Resource
                  </label>
                  <select
                    id="resource-select"
                    className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                    defaultValue="Drinking water"
                  >
                    <option value="Drinking water" data-unit="L">
                      Drinking water (L)
                    </option>
                    <option value="Blankets" data-unit="units">
                      Blankets (units)
                    </option>
                    <option value="Hygiene kits" data-unit="kits">
                      Hygiene kits (kits)
                    </option>
                    <option value="Medical kits" data-unit="kits">
                      Medical kits (kits)
                    </option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="amount-input" className="font-label text-label-md text-light-on-surface">
                      Amount
                    </label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        id="amount-input"
                        inputMode="numeric"
                        min="1"
                        defaultValue="100"
                        className="w-full min-h-2xl px-md pr-16 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary"
                      />
                      <span
                        id="unit-badge"
                        className="absolute right-md font-label text-label-md text-light-on-surface-variant pointer-events-none"
                      >
                        L
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="people-input" className="font-label text-label-md text-light-on-surface">
                      Affected people
                    </label>
                    <input
                      type="number"
                      id="people-input"
                      inputMode="numeric"
                      min="1"
                      defaultValue="25"
                      className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface font-body text-body-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-light-on-surface">Urgency</span>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-sm"
                    role="radiogroup"
                    aria-label="Urgency level"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-urgency="Critical"
                      className="urgency-btn min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      Critical
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="true"
                      data-urgency="High"
                      className="urgency-btn min-h-2xl px-sm rounded-md border-2 border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      High
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-urgency="Medium"
                      className="urgency-btn min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      Medium
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked="false"
                      data-urgency="Low"
                      className="urgency-btn min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      Low
                    </button>
                  </div>
                </div>
              </section>
              <section
                aria-labelledby="location-section-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <h2
                  id="location-section-heading"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Location
                </h2>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="street-input" className="font-label text-label-md text-light-on-surface">
                    Street or shelter
                  </label>
                  <input
                    type="text"
                    id="street-input"
                    defaultValue="River School Gate 2, Yamuna Vihar"
                    className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="coords-input" className="font-label text-label-md text-light-on-surface">
                    Coordinates
                  </label>
                  <input
                    type="text"
                    id="coords-input"
                    defaultValue="28.7024° N, 77.2768° E"
                    className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
              </section>
              <section
                aria-labelledby="notes-section-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm"
              >
                <label
                  htmlFor="notes-input"
                  id="notes-section-heading"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Optional notes
                </label>
                <textarea
                  id="notes-input"
                  rows={3}
                  placeholder="Add access notes, landmark, or family count..."
                  className="w-full p-md rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                  defaultValue="Water tank empty near east boundary wall."
                />
                <div
                  id="draft-saved-status"
                  hidden
                  className="flex items-center gap-xs px-sm py-xs rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    offline_pin
                  </span>
                  <span id="draft-saved-text">Last saved at 14:25</span>
                </div>
              </section>
              <div className="flex flex-col sm:flex-row gap-sm">
                <button
                  type="button"
                  id="save-draft-btn"
                  className="flex-1 inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary"
                    aria-hidden="true"
                  >
                    save
                  </span>
                  <span>Save local draft</span>
                </button>
                <Link
                  id="review-sync-btn"
                  className="flex-1 inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  to="/offline-queue"
                >
                  <span>Review before sync</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <section
                id="variant-storage-full"
                hidden
                role="alert"
                className="bg-critical-container border border-critical/30 rounded-lg p-md flex flex-col gap-sm"
              >
                <div className="flex items-center gap-sm text-on-critical-container">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    sd_card_alert
                  </span>
                  <h2 className="font-headline text-title-lg">Device storage is full</h2>
                </div>
                <p className="font-body text-body-md text-on-critical-container">
                  This draft could not be saved locally. Keep this screen open until you free space or regain
                  connection—navigating away will lose your entries.
                </p>
              </section>
              <section
                id="variant-catalog-unavailable"
                hidden
                className="bg-medium-container border border-medium/30 rounded-lg p-md flex flex-col gap-sm"
              >
                <h2 className="font-headline text-title-lg text-on-medium-container">
                  Resource catalog unavailable
                </h2>
                <p className="font-body text-body-md text-on-medium-container">
                  Your unsent note has been retained under OP-FLD-2026-084 for later review once the catalog
                  loads.
                </p>
              </section>
            </form>
            <aside
              aria-label="Draft preview"
              className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-[88px] flex-col gap-md bg-light-surface border border-light-outline-variant rounded-lg p-lg"
            >
              <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                <h2 className="font-headline text-title-lg text-light-on-surface">Draft preview</h2>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm border border-light-outline-variant">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    smartphone
                  </span>
                  <span>Saved locally</span>
                </span>
              </div>
              <dl className="flex flex-col gap-sm text-body-md">
                <div className="flex items-center justify-between gap-sm">
                  <dt className="text-light-on-surface-variant">Operation ID</dt>
                  <dd className="font-semibold text-light-on-surface tabular-nums">OP-FLD-2026-084</dd>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <dt className="text-light-on-surface-variant">Submitter</dt>
                  <dd className="font-semibold text-light-on-surface">Rohan Verma (Volunteer)</dd>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <dt className="text-light-on-surface-variant">Need</dt>
                  <dd id="preview-need" className="font-semibold text-light-on-surface tabular-nums">
                    100 L · Drinking water
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <dt className="text-light-on-surface-variant">Affected people</dt>
                  <dd id="preview-people" className="font-semibold text-light-on-surface tabular-nums">
                    25
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <dt className="text-light-on-surface-variant">Urgency</dt>
                  <dd id="preview-urgency" className="font-semibold text-light-on-surface">
                    High
                  </dd>
                </div>
                <div className="flex flex-col gap-xs pt-xs border-t border-light-outline-variant">
                  <dt className="text-light-on-surface-variant">Location</dt>
                  <dd id="preview-location" className="font-semibold text-light-on-surface">
                    River School Gate 2, Yamuna Vihar
                  </dd>
                  <dd
                    id="preview-coords"
                    className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                  >
                    28.7024° N, 77.2768° E
                  </dd>
                </div>
              </dl>
              <p className="font-body text-body-md text-light-on-surface-variant pt-sm border-t border-light-outline-variant">
                This record stays marked <strong className="text-light-on-surface">Saved locally</strong>{' '}
                until acknowledged by the server.
              </p>
            </aside>
          </div>
        </main>
        <nav
          aria-label="Volunteer primary navigation"
          className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-xs grid grid-cols-4">
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/my-assignments"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                assignment
              </span>
              <span>Tasks</span>
            </Link>
            <Link
              aria-current="page"
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/field-request-draft"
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
