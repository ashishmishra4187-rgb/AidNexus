import VolunteerNav from '../../layouts/VolunteerNav'
import { Link } from 'react-router-dom'
import { setup } from './RecordDeliveryPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RecordDeliveryPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                className="inline-flex items-center justify-center min-w-[48px] min-h-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="Back to Active trip"
                to="/active-trip"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_back
                </span>
              </Link>
              <h1 className="font-headline text-title-lg text-light-on-surface tabular-nums truncate">
                D-61 · Handover
              </h1>
            </div>
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md border border-light-outline-variant tabular-nums shrink-0">
              60 L expected
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-7 lg:col-start-2 flex flex-col gap-md min-w-0">
              <section
                aria-labelledby="outcome-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2 id="outcome-heading" className="font-headline text-title-lg text-light-on-surface">
                    Delivery outcome
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    60 L expected
                  </span>
                </div>
                <div
                  className="grid grid-cols-3 gap-sm"
                  role="radiogroup"
                  aria-label="Select delivery outcome"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked="true"
                    data-outcome="full"
                    className="outcome-btn min-h-2xl px-sm py-sm rounded-md border-2 border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Full
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    data-outcome="partial"
                    className="outcome-btn min-h-2xl px-sm py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Partial
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    data-outcome="failed"
                    className="outcome-btn min-h-2xl px-sm py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Failed
                  </button>
                </div>
                <div className="px-sm py-xs rounded-sm bg-light-surface-ground border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Example for Partial: 45 L delivered · 15 L short
                </div>
              </section>
              <section
                id="quantity-section"
                aria-labelledby="qty-heading"
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm">
                  <label
                    htmlFor="delivered-qty-input"
                    id="qty-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    Delivered quantity
                  </label>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    60 L expected
                  </span>
                </div>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    id="delivered-qty-input"
                    inputMode="numeric"
                    min="0"
                    max="60"
                    defaultValue="60"
                    aria-describedby="computed-result-text qty-validation-error"
                    className="w-full min-h-[72px] px-md pr-16 rounded-md border-2 border-light-outline-variant bg-light-surface font-headline text-display-lg-mobile text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary"
                  />
                  <span className="absolute right-md font-headline text-title-lg text-light-on-surface-variant pointer-events-none">
                    L
                  </span>
                </div>
                <div
                  id="computed-result-box"
                  className="p-md rounded-md bg-light-primary-container border border-light-primary/25 font-label text-label-lg text-light-on-primary-container tabular-nums"
                >
                  <span id="computed-result-text">60 L handed over. Full expected load delivered.</span>
                </div>
                <p
                  id="qty-validation-error"
                  hidden
                  className="font-body text-body-md text-critical"
                  role="alert"
                >
                  Enter a whole number between 1 and 59 L for a partial delivery.
                </p>
              </section>
              <section
                id="failed-zero-section"
                hidden
                aria-label="Failed handover summary"
                className="bg-critical-container border border-critical/30 rounded-lg p-md flex flex-col gap-sm"
              >
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-headline text-title-lg text-on-critical-container">
                    0 L handed over
                  </span>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface text-critical font-label text-label-sm">
                    Failed handover
                  </span>
                </div>
                <p className="font-body text-body-md text-on-critical-container">
                  Zero quantity will be recorded before confirmation. The full 60 L remains undelivered.
                </p>
              </section>
              <section
                id="review-sheet"
                hidden
                aria-labelledby="review-sheet-heading"
                className="bg-light-surface border-2 border-light-primary rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                  <h2 id="review-sheet-heading" className="font-headline text-title-lg text-light-on-surface">
                    Review handover
                  </h2>
                  <span
                    id="review-outcome-badge"
                    className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                  >
                    Full
                  </span>
                </div>
                <p
                  id="review-computed-summary"
                  className="font-headline text-label-lg text-light-on-surface tabular-nums"
                >
                  60 L handed over. Full expected load delivered.
                </p>
                <div className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                  This submits your{' '}
                  <strong className="text-light-on-surface">volunteer handover report</strong> for D-61. The
                  resident confirms receipt separately on their own device.
                </div>
                <div className="flex flex-col sm:flex-row gap-sm">
                  <button
                    type="button"
                    id="confirm-submit-btn"
                    className="flex-1 inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Confirm & submit handover
                  </button>
                  <button
                    type="button"
                    id="edit-handover-btn"
                    className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    Edit
                  </button>
                </div>
              </section>
              <button
                type="button"
                id="review-handover-btn"
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Review handover</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <section
                id="variant-offline-pending"
                hidden
                className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-md"
              >
                <div className="flex items-center gap-sm text-on-medium-container bg-medium-container px-sm py-xs rounded-sm">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    cloud_off
                  </span>
                  <span className="font-label text-label-md">Phone disconnected · Will sync later</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  Save this handover locally now. It will upload automatically when signal returns.
                </p>
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
                >
                  Save pending update
                </button>
                <div className="p-sm rounded-md bg-light-surface-ground border border-light-outline-variant font-label text-label-sm text-light-on-surface tabular-nums">
                  Local receipt: D-61 · 45 L handed over · Queued at 14:22 IST
                </div>
              </section>
            </div>
            <aside
              aria-label="Assignment context"
              className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-[88px] flex-col gap-md bg-light-surface border border-light-outline-variant rounded-lg p-lg"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface pb-sm border-b border-light-outline-variant">
                Handover context
              </h2>
              <div className="flex flex-col gap-sm text-body-md text-light-on-surface">
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Delivery</span>
                  <span className="font-semibold tabular-nums">D-61</span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Vehicle</span>
                  <span className="font-semibold tabular-nums">DEMO-07</span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Destination</span>
                  <span className="font-semibold">Yamuna Vihar</span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-light-on-surface-variant">Expected</span>
                  <span className="font-semibold tabular-nums">60 L drinking water</span>
                </div>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant pt-sm border-t border-light-outline-variant">
                Resident confirmation happens separately in the resident app after your handover is submitted.
              </p>
            </aside>
          </div>
        </main>
        <VolunteerNav />
      </div>
    </div>
  )
}
