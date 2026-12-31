import { Link } from 'react-router-dom'
import { setup } from './OfflineQueuePage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function OfflineQueuePage() {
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
                Saved on this device
              </span>
            </div>
            <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm border border-light-primary/25 shrink-0">
              <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true" />
              <span>Online</span>
            </span>
          </div>
        </header>
        <main className="flex-1 w-full max-w-6xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <section
            aria-label="Sync summary"
            className="mb-lg bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
          >
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-title-lg text-light-on-surface tabular-nums">
                <span id="pending-count-text">2 pending updates</span> · 1 needs review
              </h1>
              <p
                id="last-sync-text"
                className="font-body text-body-md text-light-on-surface-variant tabular-nums"
              >
                Last sync: 13:50 IST · Local actions are not marked delivered until acknowledged by the
                server.
              </p>
            </div>
            <button
              type="button"
              id="sync-now-btn"
              className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                sync
              </span>
              <span>Sync now</span>
            </button>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-6 flex flex-col gap-lg min-w-0">
              <section aria-labelledby="pending-heading" className="flex flex-col gap-sm">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2 id="pending-heading" className="font-headline text-title-lg text-light-on-surface">
                    Pending
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    2
                  </span>
                </div>
                <article className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-61
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm border border-light-outline-variant">
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        smartphone
                      </span>
                      <span>Saved locally</span>
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface tabular-nums">
                    D-61, partial delivery, 45 L, saved 14:22
                  </p>
                  <div className="flex items-center justify-between gap-sm text-label-sm font-label text-light-on-surface-variant tabular-nums pt-xs border-t border-light-outline-variant">
                    <span>Action: Submit partial handover</span>
                    <span>14:22 IST</span>
                  </div>
                </article>
                <article className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-64
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm border border-light-outline-variant">
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        smartphone
                      </span>
                      <span>Saved locally</span>
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface tabular-nums">
                    D-64, pickup check, 40 blankets, saved 14:19
                  </p>
                  <div className="flex items-center justify-between gap-sm text-label-sm font-label text-light-on-surface-variant tabular-nums pt-xs border-t border-light-outline-variant">
                    <span>Action: Mark dispatched</span>
                    <span>14:19 IST</span>
                  </div>
                </article>
              </section>
              <section aria-labelledby="needs-review-heading" className="flex flex-col gap-sm">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2 id="needs-review-heading" className="font-headline text-title-lg text-light-on-surface">
                    Needs review
                  </h2>
                  <span className="font-label text-label-md text-critical tabular-nums">1 conflict</span>
                </div>
                <article className="bg-light-surface border-2 border-medium rounded-lg p-md flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-59
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm">
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        warning
                      </span>
                      <span>Needs review</span>
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface">
                    Coordinator updated D-59 while your device was offline. Your saved update is kept below so
                    nothing is overwritten automatically.
                  </p>
                </article>
              </section>
              <section aria-labelledby="synced-heading" className="flex flex-col gap-sm">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-xs">
                  <h2 id="synced-heading" className="font-headline text-title-lg text-light-on-surface">
                    Synced
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    1
                  </span>
                </div>
                <article className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col gap-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-headline text-label-lg text-light-on-surface tabular-nums">
                      D-60
                    </span>
                    <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Server acknowledged</span>
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface tabular-nums">
                    D-60, full delivery, 80 L, acknowledged 11:16
                  </p>
                </article>
              </section>
            </div>
            <aside
              aria-labelledby="conflict-comparison-heading"
              className="lg:col-span-6 lg:sticky lg:top-[88px] bg-light-surface border border-light-outline-variant rounded-lg p-md lg:p-lg flex flex-col gap-md"
            >
              <div className="flex items-center justify-between gap-sm pb-sm border-b border-light-outline-variant">
                <h2
                  id="conflict-comparison-heading"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Compare conflict · D-59
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  No automatic overwrite
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm">
                  <div className="flex items-center gap-xs font-label text-label-md text-light-on-surface">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface"
                      aria-hidden="true"
                    >
                      smartphone
                    </span>
                    <span>Your saved update</span>
                  </div>
                  <dl className="flex flex-col gap-xs text-body-md tabular-nums">
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">Time</dt>
                      <dd className="font-semibold text-light-on-surface">14:05 IST</dd>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">Quantity</dt>
                      <dd className="font-semibold text-light-on-surface">25 kits</dd>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">State</dt>
                      <dd className="font-semibold text-on-medium-container">Partial</dd>
                    </div>
                  </dl>
                </div>
                <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm">
                  <div className="flex items-center gap-xs font-label text-label-md text-light-on-surface">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>Current record</span>
                  </div>
                  <dl className="flex flex-col gap-xs text-body-md tabular-nums">
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">Time</dt>
                      <dd className="font-semibold text-light-on-surface">14:12 IST</dd>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">Quantity</dt>
                      <dd className="font-semibold text-light-on-surface">30 kits</dd>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <dt className="text-light-on-surface-variant">State</dt>
                      <dd className="font-semibold text-on-success-container">Delivered</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your saved update stays on this device while you inspect the current task on the server.
              </p>
              <Link
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/my-assignments"
              >
                <span>Review current task D-59</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </aside>
          </div>
          <section
            id="variant-empty-queue"
            hidden
            className="mt-lg bg-light-surface border border-light-outline-variant rounded-lg p-xl flex flex-col items-center text-center gap-sm"
          >
            <span className="material-symbols-outlined text-[32px] text-light-primary" aria-hidden="true">
              check_circle
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              No updates waiting on this device.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              All local changes have been acknowledged by the server.
            </p>
          </section>
          <section
            id="variant-expired-session"
            hidden
            role="alert"
            className="mt-lg bg-critical-container border border-critical/30 rounded-lg p-md flex flex-col gap-sm"
          >
            <div className="flex items-center gap-sm text-on-critical-container">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                lock
              </span>
              <h2 className="font-headline text-title-lg">Session expired</h2>
            </div>
            <p className="font-body text-body-md text-on-critical-container">
              Sign in with the same account (Rohan Verma) to retry your 2 saved updates without losing local
              work.
            </p>
            <Link
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
              to="/sign-in"
            >
              Sign in as Rohan Verma
            </Link>
          </section>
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
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
              to="/request-assistance"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                add_circle_outline
              </span>
              <span>Field request</span>
            </Link>
            <Link
              aria-current="page"
              className="flex flex-col items-center justify-center gap-xs min-h-[64px] py-sm text-light-primary font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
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
