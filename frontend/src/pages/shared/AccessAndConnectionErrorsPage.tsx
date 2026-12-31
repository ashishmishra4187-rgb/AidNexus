import { Link } from 'react-router-dom'
export default function AccessAndConnectionErrorsPage() {
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased">
      <div className="min-h-screen flex flex-col bg-light-surface-ground">
        <header className="w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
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
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <span className="hidden sm:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface">
                <span
                  className="material-symbols-outlined text-body-md text-light-primary"
                  aria-hidden="true"
                >
                  domain
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Central Yamuna · Resident
                </span>
              </span>
              <div className="inline-flex items-center gap-xs px-sm py-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface">
                <span
                  className="material-symbols-outlined text-light-primary text-body-lg"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Asha Verma
                </span>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 w-full flex flex-col items-center justify-center px-md py-xl">
          <div className="w-full max-w-md flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
                to="/command-center"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Central Yamuna · Resident</span>
              </Link>
            </div>
            <section
              id="variant-permission"
              aria-labelledby="permission-heading"
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg sm:p-xl flex flex-col items-center text-center gap-lg"
            >
              <svg width="64" height="52" viewBox="0 0 64 52" fill="none" aria-hidden="true">
                <path
                  d="M6 12C6 9.79086 7.79086 8 10 8H24L29 14H54C56.2091 14 58 15.7909 58 18V42C58 44.2091 56.2091 46 54 46H10C7.79086 46 6 44.2091 6 42V12Z"
                  fill="#FAFDFE"
                  stroke="#102D40"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path d="M6 20H58" stroke="#CEDBDF" strokeWidth="1.5" />
                <rect x="27" y="27" width="10" height="8" rx="2" stroke="#006F66" strokeWidth="1.5" />
                <path
                  d="M29.5 27V24.5C29.5 23.1193 30.6193 22 32 22C33.3807 22 34.5 23.1193 34.5 24.5V27"
                  stroke="#006F66"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span
                role="status"
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  lock
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Access restricted
                </span>
              </span>
              <div className="flex flex-col gap-sm">
                <h1
                  id="permission-heading"
                  className="font-headline text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="headline-lg"
                >
                  You need permission to open this page
                </h1>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  You are currently signed in to Central Yamuna · Resident, which does not include access to
                  this coordination record.
                </p>
              </div>
              <Link
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/citizen-home"
              >
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  Return home
                </span>
              </Link>
              <div className="w-full pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm text-light-on-surface-variant">
                <span className="font-body text-body-md tabular-nums" data-design-text-token="body-md">
                  Ref: ERR-403 · 14:24 IST
                </span>
                <span className="font-body text-body-md" data-design-text-token="body-md">
                  Workspace: Resident
                </span>
              </div>
            </section>
            <section
              id="variant-missing"
              aria-labelledby="missing-heading"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg sm:p-xl flex flex-col items-center text-center gap-lg"
            >
              <span
                role="status"
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-low-container text-on-low-container"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  search_off
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Record unavailable
                </span>
              </span>
              <div className="flex flex-col gap-sm">
                <h2
                  id="missing-heading"
                  className="font-headline text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="headline-lg"
                >
                  This record could not be found
                </h2>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  The item from your notification may have been archived or removed from Central Yamuna ·
                  Resident.
                </p>
              </div>
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  Go back
                </span>
              </button>
              <div className="w-full pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm text-light-on-surface-variant">
                <span className="font-body text-body-md tabular-nums" data-design-text-token="body-md">
                  Ref: ERR-404 · 14:24 IST
                </span>
                <span className="font-body text-body-md" data-design-text-token="body-md">
                  Workspace: Resident
                </span>
              </div>
            </section>
            <section
              id="variant-session"
              aria-labelledby="session-heading"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg sm:p-xl flex flex-col items-center text-center gap-lg"
            >
              <span
                role="status"
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  schedule
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Session expired
                </span>
              </span>
              <div className="flex flex-col gap-sm">
                <h2
                  id="session-heading"
                  className="font-headline text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="headline-lg"
                >
                  Your session has ended
                </h2>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  Sign in again to continue to your requested page in Central Yamuna.
                </p>
              </div>
              <Link
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/sign-in"
              >
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  Sign in
                </span>
              </Link>
              <div className="w-full pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm text-light-on-surface-variant">
                <span className="font-body text-body-md tabular-nums" data-design-text-token="body-md">
                  Ref: ERR-401 · 14:24 IST
                </span>
                <span className="font-body text-body-md" data-design-text-token="body-md">
                  Destination preserved
                </span>
              </div>
            </section>
            <section
              id="variant-offline"
              aria-labelledby="offline-heading"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg sm:p-xl flex flex-col items-center text-center gap-lg"
            >
              <span
                role="status"
                className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  wifi_off
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">
                  Service unreachable
                </span>
              </span>
              <div className="flex flex-col gap-sm">
                <h2
                  id="offline-heading"
                  className="font-headline text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="headline-lg"
                >
                  We couldn't check this page
                </h2>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  We couldn't check this page. Your last saved work is still on this device
                </p>
              </div>
              <div className="w-full flex flex-col gap-sm">
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Retry
                  </span>
                </button>
                <Link
                  className="w-full inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-primary rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                  to="/offline-queue"
                >
                  Open saved work for Asha Verma
                </Link>
              </div>
              <div className="w-full pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm text-light-on-surface-variant">
                <span className="font-body text-body-md tabular-nums" data-design-text-token="body-md">
                  Ref: ERR-503 · 14:24 IST
                </span>
                <span className="font-body text-body-md" data-design-text-token="body-md">
                  Saved copy available
                </span>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
