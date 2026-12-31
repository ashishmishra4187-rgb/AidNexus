import { Link } from 'react-router-dom'
import { setup } from './OrganizationVerificationPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function OrganizationVerificationPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Coordinator workspace navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/command-center"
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
          <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <div className="flex flex-col">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Workspace role
              </span>
              <span
                className="font-label text-label-md text-light-on-surface"
                data-design-text-token="label-md"
              >
                Shift Lead
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Administrator
            </span>
          </div>
          <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/command-center"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                dashboard
              </span>
              <span>Overview</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/operations-map"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                map
              </span>
              <span>Map</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/review-queue"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inbox
              </span>
              <span>Requests</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                compare_arrows
              </span>
              <span>Matching</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/delivery-monitor"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                local_shipping
              </span>
              <span>Dispatch</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/resource-catalog"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Resources</span>
            </Link>
            <Link
              aria-current="page"
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/users-and-permissions"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  groups
                </span>
                <span>People</span>
              </span>
              <span
                id="nav-pending-count"
                className="px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm tabular-nums"
              >
                3
              </span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/shortages-and-analytics"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                assessment
              </span>
              <span>Reports</span>
            </Link>
          </nav>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button
                type="button"
                id="mobile-menu-open"
                aria-label="Open workspace navigation"
                className="lg:hidden inline-flex items-center justify-center min-w-2xl min-h-2xl -ml-sm rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  menu
                </span>
              </button>
              <div className="flex items-center gap-sm min-w-0">
                <span
                  className="font-label text-label-md text-light-on-surface truncate"
                  data-design-text-token="label-md"
                >
                  People
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Organization verification
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div
              id="org-page-header"
              className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-sm"
            >
              <div>
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Organization verification
                </h1>
                <p
                  className="mt-xs font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Confirm owner and organization references before activating provider accounts.
                </p>
              </div>
            </div>
            <div
              id="verify-error-banner"
              hidden
              role="alert"
              className="p-md rounded-md bg-critical-container border border-light-outline-variant text-on-critical-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  error
                </span>
                <p className="font-body text-body-md" data-design-text-token="body-md">
                  Verification could not be saved. Organization remains in Awaiting verification.
                </p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-lg items-start">
              <section
                id="org-list-section"
                aria-label="Organizations awaiting verification"
                className="w-full lg:flex-1 min-w-0 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Organizations
                  </h2>
                  <span
                    id="org-count-label"
                    className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-sm"
                  >
                    4 organizations
                  </span>
                </div>
                <div
                  id="org-list-container"
                  role="listbox"
                  aria-label="Select an organization to review"
                  className="divide-y divide-light-outline-variant"
                />
              </section>
              <aside
                id="org-detail-drawer"
                aria-label="Organization verification details"
                className="hidden lg:flex w-full lg:w-[400px] shrink-0 bg-light-surface border border-light-outline-variant rounded-md flex-col"
              >
                <div className="lg:hidden px-md py-sm border-b border-light-outline-variant">
                  <button
                    type="button"
                    id="mobile-back-to-list"
                    className="inline-flex items-center gap-xs min-h-2xl text-light-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      arrow_back
                    </span>
                    <span>Back to organizations</span>
                  </button>
                </div>
                <div className="px-md py-md border-b border-light-outline-variant flex items-start justify-between gap-sm">
                  <div className="min-w-0">
                    <span
                      id="drawer-status-badge"
                      className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold"
                      data-design-text-token="label-sm"
                    >
                      Awaiting verification
                    </span>
                    <h2
                      id="drawer-org-name"
                      className="mt-sm font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Delhi Relief Collective
                    </h2>
                  </div>
                  <button
                    type="button"
                    id="close-drawer-btn"
                    aria-label="Close organization details"
                    className="hidden lg:inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
                <div className="p-md flex flex-col gap-md">
                  <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-sm">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant font-semibold"
                      data-design-text-token="label-sm"
                    >
                      Stored identifiers
                    </span>
                    <div className="flex items-center justify-between gap-sm">
                      <div>
                        <span className="block font-label text-label-sm text-light-on-surface-variant">
                          Short reference
                        </span>
                        <span
                          id="drawer-short-ref"
                          className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                        >
                          ORG-8F2A
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block font-label text-label-sm text-light-on-surface-variant">
                          Owner reference
                        </span>
                        <span
                          id="drawer-owner-ref"
                          className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                        >
                          USR-418 · Meera Nair
                        </span>
                      </div>
                    </div>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-between gap-sm">
                      <div className="min-w-0">
                        <span className="block font-label text-label-sm text-light-on-surface-variant">
                          Full identifier
                        </span>
                        <span
                          id="drawer-full-id"
                          className="font-label text-label-sm text-light-on-surface tabular-nums break-all"
                        >
                          ORG-8F2A-4491-9C0E
                        </span>
                      </div>
                      <button
                        type="button"
                        id="copy-id-btn"
                        className="shrink-0 inline-flex items-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '16px' }}
                          aria-hidden="true"
                        >
                          content_copy
                        </span>
                        <span id="copy-id-label">Copy ID</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Temporary reminder
                      </span>
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Local only
                      </span>
                    </div>
                    <p
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Not saved if you close without verifying.
                    </p>
                    <div className="mt-xs flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
                      <label className="flex items-center gap-md py-sm min-h-2xl cursor-pointer">
                        <input
                          type="checkbox"
                          id="temp-check-owner"
                          className="temp-check rounded border-light-outline-variant text-light-primary focus:ring-2 focus:ring-light-primary"
                        />
                        <span className="font-body text-body-md text-light-on-surface">
                          I checked the owner reference
                        </span>
                      </label>
                      <label className="flex items-center gap-md py-sm min-h-2xl cursor-pointer">
                        <input
                          type="checkbox"
                          id="temp-check-orgid"
                          className="temp-check rounded border-light-outline-variant text-light-primary focus:ring-2 focus:ring-light-primary"
                        />
                        <span className="font-body text-body-md text-light-on-surface">
                          I checked the full organization identifier
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                <div
                  id="drawer-action-footer"
                  className="p-md border-t border-light-outline-variant bg-light-surface-ground flex flex-col gap-sm"
                >
                  <button
                    type="button"
                    id="verify-org-btn"
                    className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-lg"
                  >
                    Verify organization
                  </button>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Leave pending if evidence is insufficient.
                  </p>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
      <div
        id="verify-confirm-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div
          id="verify-confirm-backdrop"
          className="fixed inset-0 bg-light-on-surface/40"
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-confirm-title"
          className="relative z-10 w-full max-w-md bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
        >
          <h2
            id="verify-confirm-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Verify Delhi Relief Collective?
          </h2>
          <p
            id="verify-confirm-body"
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            Confirming marks Delhi Relief Collective (ORG-8F2A) as Verified and allows its team to accept
            allocations.
          </p>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-sm pt-sm">
            <button
              type="button"
              id="verify-cancel-btn"
              className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Go back
            </button>
            <button
              type="button"
              id="verify-submit-btn"
              className="min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm verification
            </button>
          </div>
        </div>
      </div>
      <div id="mobile-nav-drawer" hidden className="fixed inset-0 z-50 lg:hidden flex">
        <div id="mobile-nav-backdrop" className="fixed inset-0 bg-light-on-surface/40" aria-hidden="true" />
        <aside
          aria-label="Mobile workspace navigation"
          className="relative z-10 w-sidebar-w max-w-[85vw] h-full bg-light-surface border-r border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
            <span
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              AidNexus
            </span>
            <button
              type="button"
              id="mobile-menu-close"
              aria-label="Close workspace navigation"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <nav
            aria-label="Mobile workspace sections"
            className="flex-1 overflow-y-auto p-md flex flex-col gap-xs"
          >
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/command-center"
            >
              Overview
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/operations-map"
            >
              Map
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/review-queue"
            >
              Requests
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/matching-workspace"
            >
              Matching
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/delivery-monitor"
            >
              Dispatch
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/resource-catalog"
            >
              Resources
            </Link>
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              to="/users-and-permissions"
            >
              People
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
              to="/shortages-and-analytics"
            >
              Reports
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  )
}
