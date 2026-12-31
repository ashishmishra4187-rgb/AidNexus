import { Link } from 'react-router-dom'
import { setup } from './RequestReviewPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RequestReviewPage() {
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
              Coordinator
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
              aria-current="page"
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/review-queue"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  inbox
                </span>
                <span>Requests</span>
              </span>
              <span className="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums">
                8
              </span>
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors"
              data-design-text-token="label-md"
              to="/users-and-permissions"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                groups
              </span>
              <span>People</span>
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
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-sm -ml-sm rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
                to="/review-queue"
              >
                <span
                  className="material-symbols-outlined text-light-on-surface-variant"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>Review queue</span>
              </Link>
              <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                /
              </span>
              <span
                className="hidden sm:inline font-label text-label-md text-light-on-surface tabular-nums"
                data-design-text-token="label-md"
              >
                R-104
              </span>
            </div>
            <span
              id="header-status-pill"
              className="px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold"
              data-design-text-token="label-sm"
            >
              Requested
            </span>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg max-w-[1208px] w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <div className="lg:col-span-7 flex flex-col gap-lg">
                <section
                  aria-label="Request summary facts"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <h1
                        className="font-headline text-headline-lg text-light-on-surface tabular-nums tracking-tight"
                        data-design-text-token="headline-lg"
                      >
                        R-104
                      </h1>
                      <span
                        className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold"
                        data-design-text-token="label-sm"
                      >
                        High urgency
                      </span>
                    </div>
                    <span
                      id="card-status-badge"
                      className="px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold"
                      data-design-text-token="label-sm"
                    >
                      Status: Requested
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-md pt-md border-t border-light-outline-variant">
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Resource
                      </dt>
                      <dd
                        className="mt-xs font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Drinking water
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Quantity
                      </dt>
                      <dd
                        className="mt-xs font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                        data-design-text-token="label-md"
                      >
                        100 L
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        People
                      </dt>
                      <dd
                        className="mt-xs font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                        data-design-text-token="label-md"
                      >
                        50 people
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Submitted
                      </dt>
                      <dd
                        className="mt-xs font-label text-label-md text-light-on-surface tabular-nums"
                        data-design-text-token="label-md"
                      >
                        14:04 IST
                      </dd>
                    </div>
                  </dl>
                </section>
                <section
                  aria-label="Resident description"
                  className="w-full bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-sm"
                >
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Submitted by resident
                  </span>
                  <p
                    className="font-body text-body-lg text-light-on-surface whitespace-pre-line leading-relaxed"
                    data-design-text-token="body-lg"
                  >
                    Our lane near East Depot on Vikas Marg has been cut off since 06:00 IST. Hand pumps are
                    submerged and 12 families (around 50 people, including 8 elderly residents) have no clean
                    drinking water left. We can receive water containers at the corner gate beside the primary
                    school.
                  </p>
                </section>
                <section
                  aria-label="Verification checklist"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-sm"
                >
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Verification checklist
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Confirm both items before verifying R-104 for matching.
                  </p>
                  <div className="mt-xs flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant">
                    <label className="flex items-start gap-md py-md min-h-2xl cursor-pointer">
                      <input
                        type="checkbox"
                        id="check-location"
                        className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-2 focus:ring-light-primary"
                      />
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Location verified on the map (Vikas Marg, East Depot corner gate)
                      </span>
                    </label>
                    <label className="flex items-start gap-md py-md min-h-2xl cursor-pointer">
                      <input
                        type="checkbox"
                        id="check-need"
                        className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-2 focus:ring-light-primary"
                      />
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Need and quantity checked against household count (100 L water for 50 people)
                      </span>
                    </label>
                  </div>
                </section>
              </div>
              <div className="lg:col-span-5 lg:sticky lg:top-[88px] flex flex-col gap-lg">
                <section
                  aria-label="Pinned request location"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
                >
                  <div className="px-md py-sm border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <span
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Pinned location
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      28.6389° N, 77.2841° E
                    </span>
                  </div>
                  <div className="h-[240px] bg-map-land relative">
                    <svg
                      viewBox="0 0 460 240"
                      className="w-full h-full block select-none"
                      role="img"
                      aria-label="Map showing pin for R-104 near East Depot and Vikas Marg"
                    >
                      <rect width="460" height="240" fill="#FAFDFE" />
                      <g stroke="#D8E5E9" strokeWidth="2" fill="none">
                        <path d="M20 70 L440 70" />
                        <path d="M20 150 L440 150" />
                        <path d="M120 20 L120 220" />
                        <path d="M310 20 L310 220" />
                      </g>
                      <path
                        d="M70 -10 C55 70, 95 140, 80 250"
                        stroke="#BFD8E6"
                        strokeWidth="32"
                        fill="none"
                      />
                      <path d="M120 150 L360 150" stroke="#B8CCD3" strokeWidth="4" fill="none" />
                      <text
                        x="260"
                        y="138"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Vikas Marg
                      </text>
                      <g transform="translate(320, 80)">
                        <rect
                          x="-9"
                          y="-9"
                          width="18"
                          height="18"
                          rx="3"
                          fill="#E6F2FF"
                          stroke="#102D40"
                          strokeWidth="1.5"
                        />
                        <text
                          x="14"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          East Depot
                        </text>
                      </g>
                      <g transform="translate(230, 148)">
                        <circle cx="0" cy="0" r="22" fill="#FFEDE8" stroke="#006F66" strokeWidth="2.5" />
                        <polygon
                          points="0,-12 11,9 -11,9"
                          fill="#832600"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <rect x="18" y="-12" width="102" height="24" rx="6" fill="#102D40" />
                        <text
                          x="26"
                          y="4"
                          fill="#FFFFFF"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-104 · 100 L
                        </text>
                      </g>
                    </svg>
                  </div>
                </section>
                <section
                  id="decision-controls-card"
                  aria-label="Review decision"
                  className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Decision
                    </h2>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      Request R-104
                    </span>
                  </div>
                  <div id="active-decision-actions" className="flex flex-col gap-lg">
                    <button
                      type="button"
                      id="verify-btn"
                      className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-lg"
                    >
                      Verify R-104
                    </button>
                    <div className="pt-md border-t border-light-outline-variant flex items-center justify-between gap-md">
                      <span
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Duplicate or invalid?
                      </span>
                      <button
                        type="button"
                        id="reject-btn"
                        className="min-h-2xl px-md rounded-md border border-critical text-critical bg-light-surface hover:bg-critical-container font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-critical"
                        data-design-text-token="label-md"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                  <div id="post-verify-actions" hidden className="flex flex-col gap-md">
                    <div className="p-md rounded-md bg-success-container text-on-success-container flex items-start gap-sm">
                      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <p className="font-body text-body-md" data-design-text-token="body-md">
                        R-104 is verified and eligible for stock allocation.
                      </p>
                    </div>
                    <Link
                      className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold inline-flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-lg"
                      to="/matching-workspace"
                    >
                      Preview match
                    </Link>
                  </div>
                  <div id="already-reviewed-state" hidden className="flex flex-col gap-md">
                    <div className="p-md rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-start gap-sm">
                      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                        info
                      </span>
                      <div>
                        <p
                          className="font-label text-label-md font-semibold"
                          data-design-text-token="label-md"
                        >
                          Already reviewed
                        </p>
                        <p className="mt-xs font-body text-body-md" data-design-text-token="body-md">
                          Reviewed by A. Sharma at 14:18 IST. Current status: Verified.
                        </p>
                      </div>
                    </div>
                    <Link
                      className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md inline-flex items-center justify-center"
                      to="/review-queue"
                    >
                      Return to review queue
                    </Link>
                  </div>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div id="verify-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center p-md">
        <div id="verify-backdrop" className="fixed inset-0 bg-light-on-surface/40" aria-hidden="true" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-dialog-title"
          className="relative z-10 w-full max-w-md bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
        >
          <h2
            id="verify-dialog-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Confirm verification of R-104
          </h2>
          <p
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            This marks R-104 (100 L drinking water for 50 people) as Verified and makes it available for
            Matching.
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
              id="verify-confirm-btn"
              className="min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm verify R-104
            </button>
          </div>
        </div>
      </div>
      <div
        id="reject-sheet"
        hidden
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-md"
      >
        <div id="reject-backdrop" className="fixed inset-0 bg-light-on-surface/40" aria-hidden="true" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reject-dialog-title"
          className="relative z-10 w-full sm:max-w-md bg-light-surface border border-light-outline-variant rounded-t-lg sm:rounded-md p-lg flex flex-col gap-md"
        >
          <h2
            id="reject-dialog-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Reject request R-104?
          </h2>
          <p
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            Rejecting R-104 closes the request, removes it from Matching, and returns you to the review queue.
          </p>
          <div className="flex flex-col sm:flex-row gap-sm pt-sm">
            <button
              type="button"
              id="reject-goback-btn"
              className="flex-1 min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Go back
            </button>
            <button
              type="button"
              id="reject-confirm-btn"
              className="flex-1 min-h-2xl px-md rounded-md bg-critical text-on-critical font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-critical"
            >
              Reject R-104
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md"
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
