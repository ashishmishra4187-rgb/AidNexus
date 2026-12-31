import { Link } from 'react-router-dom'
import { setup } from './ShelterCapacityPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ShelterCapacityPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/resource-catalog"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
              <div className="flex items-center gap-sm min-w-0">
                <span
                  className="font-label text-label-md text-light-on-surface truncate"
                  data-design-text-token="label-md"
                >
                  Resources
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Shelter capacity
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-md">
              <div>
                <h1
                  className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                  data-design-text-token="headline-lg"
                >
                  Shelter capacity
                </h1>
                <p
                  className="mt-xs font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Update free spaces from field and phone reports without overwriting site coordinates.
                </p>
              </div>
              <button
                type="button"
                id="open-add-shelter-btn"
                className="self-start sm:self-auto inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  add
                </span>
                <span>Add shelter</span>
              </button>
            </div>
            <div
              id="update-success-banner"
              hidden
              role="status"
              className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p
                  id="update-success-text"
                  className="font-body text-body-md"
                  data-design-text-token="body-md"
                >
                  River School updated from 18 to 12 free spaces.
                </p>
              </div>
              <button
                type="button"
                id="dismiss-success-btn"
                aria-label="Dismiss status message"
                className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-on-success-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section
                aria-labelledby="update-sheet-heading"
                className="order-1 lg:order-2 lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
              >
                <div className="px-md py-md border-b border-light-outline-variant flex items-start justify-between gap-sm">
                  <div>
                    <h2
                      id="update-sheet-heading"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Update free spaces
                    </h2>
                    <p
                      id="selected-shelter-name"
                      className="mt-xs font-label text-label-md text-light-primary font-semibold"
                      data-design-text-token="label-md"
                    >
                      River School
                    </p>
                  </div>
                  <span
                    id="selected-shelter-badge"
                    className="shrink-0 inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold whitespace-nowrap"
                    data-design-text-token="label-sm"
                  >
                    Available
                  </span>
                </div>
                <form id="update-capacity-form" noValidate className="p-md flex flex-col gap-md">
                  <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                    <span
                      id="current-free-label"
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      Currently 18 free
                    </span>
                    <p
                      id="last-report-note"
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Figure from the last report (14:18 IST).
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="new-free-spaces"
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      New free spaces
                    </label>
                    <input
                      id="new-free-spaces"
                      name="newFreeSpaces"
                      type="number"
                      min="0"
                      step="1"
                      defaultValue="12"
                      inputMode="numeric"
                      aria-describedby="delta-preview"
                      className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-headline text-title-lg tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      id="delta-preview"
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      6 fewer spaces
                    </p>
                    <p
                      id="capacity-error"
                      hidden
                      role="alert"
                      className="font-label text-label-sm text-critical"
                      data-design-text-token="label-sm"
                    >
                      Enter 0 or a positive whole number. Negative values are not allowed.
                    </p>
                  </div>
                  <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                    <button
                      type="submit"
                      id="submit-capacity-btn"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-xs min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>Update free spaces</span>
                    </button>
                  </div>
                </form>
              </section>
              <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-lg min-w-0">
                <section
                  aria-label="Shelter list"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Shelters
                    </h2>
                    <span
                      id="shelter-count-label"
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap"
                      data-design-text-token="label-sm"
                    >
                      4 sites
                    </span>
                  </div>
                  <div
                    id="shelter-list"
                    role="listbox"
                    aria-label="Select a shelter to update"
                    className="divide-y divide-light-outline-variant"
                  />
                </section>
                <section
                  aria-label="Shelter locations map"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-sm border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <span
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Delhi sector map
                    </span>
                    <span
                      id="map-focus-label"
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Highlighted: River School
                    </span>
                  </div>
                  <div className="relative w-full bg-map-land">
                    <svg
                      id="shelter-map-svg"
                      viewBox="0 0 720 320"
                      role="img"
                      aria-label="Shelter locations map along the Yamuna river"
                      className="w-full h-[260px] sm:h-[300px] block"
                    >
                      <rect width="720" height="320" fill="#FAFDFE" />
                      <path
                        d="M470 0 C455 75, 495 140, 465 210 C445 258, 475 290, 460 320 L525 320 C540 285, 510 250, 530 205 C560 135, 520 75, 535 0 Z"
                        fill="#BFD8E6"
                      />
                      <path
                        d="M0 96 L465 96 L528 112 L720 112"
                        stroke="#D8E5E9"
                        strokeWidth="6"
                        fill="none"
                      />
                      <path
                        d="M0 218 L465 206 L530 214 L720 214"
                        stroke="#D8E5E9"
                        strokeWidth="5"
                        fill="none"
                      />
                      <path d="M185 0 L195 320" stroke="#D8E5E9" strokeWidth="5" fill="none" />
                      <path d="M350 0 L335 320" stroke="#D8E5E9" strokeWidth="4" fill="none" />
                      <text
                        x="488"
                        y="165"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                        transform="rotate(-82 488 165)"
                      >
                        Yamuna River
                      </text>
                      <g id="map-pins-layer" />
                    </svg>
                  </div>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div
        id="confirm-update-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div id="confirm-update-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-shelter-heading"
          className="relative z-10 w-full max-w-[420px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col items-center text-center gap-xs">
            <span
              id="confirm-shelter-heading"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              River School
            </span>
            <span
              id="confirm-large-number"
              className="font-headline text-display-lg text-light-on-surface tabular-nums"
              data-design-text-token="display-lg"
            >
              12
            </span>
            <span
              className="font-label text-label-md text-light-on-surface-variant"
              data-design-text-token="label-md"
            >
              new free spaces
            </span>
          </div>
          <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs text-center">
            <span
              id="confirm-transition-text"
              className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
              data-design-text-token="label-md"
            >
              18 to 12 free spaces (6 fewer spaces)
            </span>
            <p
              id="confirm-zero-note"
              hidden
              className="font-body text-body-md text-critical font-semibold"
              data-design-text-token="body-md"
            >
              Confirming 0 marks this shelter as Full.
            </p>
          </div>
          <div className="flex items-center justify-end gap-sm pt-sm">
            <button
              type="button"
              id="confirm-cancel-btn"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Go back
            </button>
            <button
              type="button"
              id="confirm-save-btn"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm update
            </button>
          </div>
        </div>
      </div>
      <div id="add-shelter-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center p-md">
        <div id="add-shelter-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-shelter-title"
          className="relative z-10 w-full max-w-[460px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex items-center justify-between gap-sm">
            <h2
              id="add-shelter-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Add shelter
            </h2>
            <button
              type="button"
              id="add-shelter-close"
              aria-label="Close add shelter dialog"
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <form id="add-shelter-form" noValidate className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="add-shelter-name"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                Shelter name
              </label>
              <input
                id="add-shelter-name"
                type="text"
                placeholder="e.g. Majnu ka Tilla Hall"
                className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="add-shelter-coords"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                Pin coordinates
              </label>
              <input
                id="add-shelter-coords"
                type="text"
                defaultValue="28.6982° N, 77.2274° E"
                className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label
                htmlFor="add-shelter-free"
                className="font-label text-label-md text-light-on-surface font-semibold"
              >
                Free-space count
              </label>
              <input
                id="add-shelter-free"
                type="number"
                min="1"
                step="1"
                placeholder="25"
                inputMode="numeric"
                className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              />
              <p
                id="add-shelter-error"
                hidden
                role="alert"
                className="font-label text-label-sm text-critical"
              >
                Enter a shelter name, coordinates, and a non-negative free-space count.
              </p>
            </div>
            <div className="flex items-center justify-end gap-sm pt-sm border-t border-light-outline-variant">
              <button
                type="button"
                id="add-shelter-cancel"
                className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Save shelter
              </button>
            </div>
          </form>
        </div>
      </div>
      <div id="mobile-nav-drawer" hidden className="fixed inset-0 z-50 lg:hidden flex">
        <div id="mobile-nav-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <aside
          aria-label="Mobile workspace navigation"
          className="relative z-10 w-[264px] max-w-[85vw] min-h-screen bg-light-surface border-r border-light-outline-variant flex flex-col"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center justify-between">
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
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <nav aria-label="Mobile workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/command-center"
            >
              Overview
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/operations-map"
            >
              Map
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/review-queue"
            >
              Requests
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/matching-workspace"
            >
              Matching
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/delivery-monitor"
            >
              Dispatch
            </Link>
            <Link
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/resource-catalog"
            >
              Resources
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/users-and-permissions"
            >
              People
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
