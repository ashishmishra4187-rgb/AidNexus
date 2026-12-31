import { Link } from 'react-router-dom'
import { setup } from './ShelterFinderPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ShelterFinderPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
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
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-md pb-3xl flex flex-col gap-md">
          <section aria-label="Search origin and radius" className="flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h1
                className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                data-design-text-token="display-lg-mobile"
              >
                Shelter finder
              </h1>
              <span
                id="last-updated-label"
                className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                data-design-text-token="label-sm"
              >
                Updated 14:20 IST
              </span>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col lg:flex-row lg:items-end gap-md">
              <div className="flex-1 min-w-0 flex flex-col gap-xs">
                <label
                  htmlFor="origin-select"
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Search origin
                </label>
                <div className="flex items-center gap-sm">
                  <div className="relative flex-1 min-w-0">
                    <select
                      id="origin-select"
                      className="w-full min-h-2xl pl-md pr-xl py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      defaultValue="yamuna-vihar"
                    >
                      <option value="yamuna-vihar">Yamuna Vihar (28.7024, 77.2741)</option>
                      <option value="shahdara">Shahdara Junction (28.6731, 77.2895)</option>
                      <option value="mayur-vihar">Mayur Vihar Phase 1 (28.6091, 77.2945)</option>
                      <option value="seelampur">Seelampur Crossing (28.6658, 77.2662)</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    id="use-gps-btn"
                    aria-label="Use my current location as search origin"
                    className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      my_location
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-xs shrink-0">
                <span
                  className="font-label text-label-md text-light-on-surface"
                  data-design-text-token="label-md"
                >
                  Radius
                </span>
                <div
                  role="radiogroup"
                  aria-label="Search radius"
                  className="grid grid-cols-3 gap-xs bg-light-surface-ground p-xs rounded-md border border-light-outline-variant"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    data-radius="1"
                    className="radius-btn min-h-2xl px-md rounded-sm font-label text-label-md tabular-nums text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    1 km
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="true"
                    data-radius="5"
                    className="radius-btn min-h-2xl px-md rounded-sm font-label text-label-md tabular-nums bg-light-primary text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    5 km
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    data-radius="10"
                    className="radius-btn min-h-2xl px-md rounded-sm font-label text-label-md tabular-nums text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    10 km
                  </button>
                </div>
              </div>
            </div>
          </section>
          <div
            id="variant-gps-failed"
            role="status"
            hidden
            className="bg-medium-container border border-light-outline-variant rounded-md p-md flex items-start justify-between gap-md"
          >
            <div className="flex items-start gap-sm">
              <span
                className="material-symbols-outlined text-body-lg text-on-medium-container mt-xs shrink-0"
                aria-hidden="true"
              >
                location_disabled
              </span>
              <p
                className="font-body text-body-md text-on-medium-container text-pretty"
                data-design-text-token="body-md"
              >
                Could not get your GPS location. Select an area manually in Search origin above.
              </p>
            </div>
            <button
              type="button"
              id="dismiss-gps-error"
              aria-label="Dismiss location notice"
              className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md text-on-medium-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div className="lg:hidden flex items-center justify-between gap-sm">
            <span
              id="mobile-result-count"
              className="font-label text-label-md text-light-on-surface-variant tabular-nums"
              data-design-text-token="label-md"
            >
              4 shelters within 5 km
            </span>
            <div
              role="tablist"
              aria-label="View mode"
              className="inline-grid grid-cols-2 gap-xs bg-light-surface p-xs rounded-md border border-light-outline-variant"
            >
              <button
                type="button"
                role="tab"
                aria-selected="true"
                id="tab-split-view"
                className="min-h-2xl px-md rounded-sm font-label text-label-md bg-light-primary text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Split
              </button>
              <button
                type="button"
                role="tab"
                aria-selected="false"
                id="tab-list-view"
                className="min-h-2xl px-md rounded-sm font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                List only
              </button>
            </div>
          </div>
          <section
            id="variant-no-results"
            aria-label="No shelters found"
            hidden
            className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md"
          >
            <div className="flex items-start gap-sm">
              <span
                className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-xs shrink-0"
                aria-hidden="true"
              >
                search_off
              </span>
              <div className="flex flex-col gap-xs">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  No shelters within 1 km
                </h2>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Try a wider search radius to see open shelters nearby.
                </p>
              </div>
            </div>
            <button
              type="button"
              id="expand-radius-btn"
              className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Search 10 km radius
              </span>
            </button>
          </section>
          <div id="split-content-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <section
              id="map-panel"
              aria-label="Shelter map"
              className="lg:col-span-7 flex flex-col gap-md min-w-0"
            >
              <div className="relative w-full h-64 sm:h-80 lg:h-[420px] rounded-md border border-light-outline-variant bg-map-land overflow-hidden">
                <div className="absolute top-sm left-sm z-10 px-sm py-xs rounded-sm bg-light-surface border border-light-outline-variant">
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    © OpenStreetMap contributors
                  </span>
                </div>
                <div className="absolute top-sm right-sm z-10 flex flex-col bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
                  <button
                    type="button"
                    id="zoom-in-btn"
                    aria-label="Zoom in map"
                    className="inline-flex items-center justify-center min-h-2xl min-w-2xl text-light-on-surface hover:bg-light-surface-ground border-b border-light-outline-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    id="zoom-out-btn"
                    aria-label="Zoom out map"
                    className="inline-flex items-center justify-center min-h-2xl min-w-2xl text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      remove
                    </span>
                  </button>
                </div>
                <svg
                  id="shelter-map-svg"
                  viewBox="0 0 600 400"
                  className="w-full h-full block"
                  role="img"
                  aria-label="Map showing shelters around Yamuna Vihar"
                >
                  <rect width="600" height="400" fill="#FAFDFE" />
                  <path
                    d="M0 320 C120 290, 210 350, 340 315 C460 285, 530 310, 600 290 L600 400 L0 400 Z"
                    fill="#BFD8E6"
                  />
                  <g stroke="#D8E5E9" strokeWidth="6" fill="none" strokeLinecap="round">
                    <path d="M0 110 L600 90" />
                    <path d="M0 215 L600 235" />
                    <path d="M130 0 L110 400" />
                    <path d="M295 0 L315 400" />
                    <path d="M465 0 L445 400" />
                  </g>
                  <g stroke="#CEDBDF" strokeWidth="2" fill="none">
                    <path d="M130 105 L298 225" />
                    <path d="M306 100 L458 228" />
                  </g>
                  <circle
                    cx="295"
                    cy="185"
                    r="145"
                    fill="#006F66"
                    fillOpacity="0.06"
                    stroke="#006F66"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <g transform="translate(295, 185)" aria-label="Search origin">
                    <circle r="10" fill="#102D40" fillOpacity="0.16" />
                    <circle r="5" fill="#102D40" stroke="#FFFFFF" strokeWidth="2" />
                  </g>
                  <g
                    className="shelter-pin cursor-pointer"
                    data-shelter-id="river-school"
                    transform="translate(225, 125)"
                    role="button"
                    tabIndex={0}
                    aria-label="River School, 18 free spaces"
                  >
                    <circle className="pin-ring" r="22" fill="#006F66" fillOpacity="0.16" />
                    <circle className="pin-bg" r="16" fill="#006F66" stroke="#FFFFFF" strokeWidth="2" />
                    <path
                      className="pin-house"
                      d="M-8 1 L0 -7 L8 1 V8 H-8 Z"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </g>
                  <g
                    className="shelter-pin cursor-pointer"
                    data-shelter-id="north-hall"
                    transform="translate(390, 105)"
                    role="button"
                    tabIndex={0}
                    aria-label="North Hall, Full, 0 free spaces"
                  >
                    <circle className="pin-ring" r="22" fill="#006F66" fillOpacity="0" />
                    <circle className="pin-bg" r="16" fill="#FFFFFF" stroke="#3D494C" strokeWidth="2" />
                    <path
                      className="pin-house"
                      d="M-8 1 L0 -7 L8 1 V8 H-8 Z"
                      fill="none"
                      stroke="#3D494C"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="-3.5"
                      y1="3.5"
                      x2="3.5"
                      y2="3.5"
                      stroke="#3D494C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                  <g
                    className="shelter-pin cursor-pointer"
                    data-shelter-id="east-centre"
                    transform="translate(445, 225)"
                    role="button"
                    tabIndex={0}
                    aria-label="East Community Centre, 9 free spaces"
                  >
                    <circle className="pin-ring" r="22" fill="#006F66" fillOpacity="0" />
                    <circle className="pin-bg" r="16" fill="#FFFFFF" stroke="#006F66" strokeWidth="2" />
                    <path
                      className="pin-house"
                      d="M-8 1 L0 -7 L8 1 V8 H-8 Z"
                      fill="none"
                      stroke="#006F66"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </g>
                  <g
                    className="shelter-pin cursor-pointer"
                    data-shelter-id="yamuna-sports"
                    transform="translate(145, 250)"
                    role="button"
                    tabIndex={0}
                    aria-label="Yamuna Sports Complex, 24 free spaces"
                  >
                    <circle className="pin-ring" r="22" fill="#006F66" fillOpacity="0" />
                    <circle className="pin-bg" r="16" fill="#FFFFFF" stroke="#006F66" strokeWidth="2" />
                    <path
                      className="pin-house"
                      d="M-8 1 L0 -7 L8 1 V8 H-8 Z"
                      fill="none"
                      stroke="#006F66"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
                <div className="absolute bottom-sm left-sm z-10 flex items-center gap-md px-sm py-xs rounded-sm bg-light-surface border border-light-outline-variant">
                  <span
                    className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                    data-design-text-token="label-sm"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2 8 L8 2 L14 8 V14 H2 Z"
                        stroke="#006F66"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Spaces open
                  </span>
                  <span
                    className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2 8 L8 2 L14 8 V14 H2 Z"
                        stroke="#3D494C"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="5"
                        y1="10"
                        x2="11"
                        y2="10"
                        stroke="#3D494C"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                    Full
                  </span>
                </div>
              </div>
              <section
                id="shelter-detail-sheet"
                aria-label="Selected shelter details"
                className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md"
              >
                <div
                  id="detail-clearing-state"
                  hidden
                  className="py-md flex items-center gap-sm text-light-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">
                    progress_activity
                  </span>
                  <span className="font-body text-body-md" data-design-text-token="body-md">
                    Updating shelters for the new origin…
                  </span>
                </div>
                <div id="detail-active-state" className="flex flex-col gap-md">
                  <div className="flex flex-wrap items-start justify-between gap-sm">
                    <div className="flex flex-col gap-xs min-w-0">
                      <div className="flex items-center gap-sm flex-wrap">
                        <h2
                          id="detail-name"
                          className="font-headline text-title-lg text-light-on-surface"
                          data-design-text-token="title-lg"
                        >
                          River School
                        </h2>
                        <span
                          id="detail-status-badge"
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                          data-design-text-token="label-sm"
                        >
                          Open
                        </span>
                      </div>
                      <p
                        id="detail-distance"
                        className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                        data-design-text-token="body-md"
                      >
                        1.2 km from Yamuna Vihar
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0">
                      <span
                        id="detail-spaces"
                        className="font-headline text-title-lg text-light-primary tabular-nums"
                        data-design-text-token="title-lg"
                      >
                        18
                      </span>
                      <span
                        id="detail-spaces-label"
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        free spaces
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-md py-sm px-md rounded-sm bg-light-surface-ground border border-light-outline-variant">
                    <span
                      className="font-label text-label-md text-light-on-surface-variant"
                      data-design-text-token="label-md"
                    >
                      Coordinates
                    </span>
                    <span
                      id="detail-coords"
                      className="font-label text-label-md text-light-on-surface tabular-nums"
                      data-design-text-token="label-md"
                    >
                      28.7042, 77.2785
                    </span>
                  </div>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Spaces can change before you arrive.
                  </p>
                  <div className="flex flex-wrap items-center gap-sm pt-xs">
                    <button
                      type="button"
                      id="refresh-availability-btn"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        refresh
                      </span>
                      <span className="font-label text-label-lg" data-design-text-token="label-lg">
                        Refresh availability
                      </span>
                    </button>
                  </div>
                </div>
              </section>
            </section>
            <section
              id="list-panel"
              aria-label="Nearby shelters list"
              className="lg:col-span-5 flex flex-col gap-sm min-w-0"
            >
              <div className="flex items-center justify-between gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Shelters nearby
                </h2>
                <span
                  id="desktop-result-count"
                  className="hidden lg:inline font-label text-label-md text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-md"
                >
                  4 within 5 km
                </span>
              </div>
              <div
                id="shelter-list-container"
                className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden"
              >
                <button
                  type="button"
                  data-shelter-id="river-school"
                  aria-pressed="true"
                  className="shelter-row w-full text-left px-md py-md min-h-2xl flex items-center justify-between gap-md bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-body-lg font-semibold text-light-on-surface truncate"
                      data-design-text-token="body-lg"
                    >
                      River School
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      1.2 km · Open
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span
                      className="font-headline text-title-lg text-light-primary tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      18
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      free spaces
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  data-shelter-id="north-hall"
                  aria-pressed="false"
                  className="shelter-row w-full text-left px-md py-md min-h-2xl flex items-center justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-body-lg font-semibold text-light-on-surface truncate"
                      data-design-text-token="body-lg"
                    >
                      North Hall
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      1.8 km · Full
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span
                      className="font-headline text-title-lg text-light-on-surface-variant tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      0
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Full
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  data-shelter-id="east-centre"
                  aria-pressed="false"
                  className="shelter-row w-full text-left px-md py-md min-h-2xl flex items-center justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-body-lg font-semibold text-light-on-surface truncate"
                      data-design-text-token="body-lg"
                    >
                      East Community Centre
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      2.6 km · Open
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span
                      className="font-headline text-title-lg text-light-primary tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      9
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      free spaces
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  data-shelter-id="yamuna-sports"
                  aria-pressed="false"
                  className="shelter-row w-full text-left px-md py-md min-h-2xl flex items-center justify-between gap-md bg-light-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col gap-xs min-w-0">
                    <span
                      className="font-headline text-body-lg font-semibold text-light-on-surface truncate"
                      data-design-text-token="body-lg"
                    >
                      Yamuna Sports Complex
                    </span>
                    <span
                      className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                      data-design-text-token="body-md"
                    >
                      4.1 km · Open
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span
                      className="font-headline text-title-lg text-light-primary tabular-nums"
                      data-design-text-token="title-lg"
                    >
                      24
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      free spaces
                    </span>
                  </div>
                </button>
              </div>
            </section>
          </div>
        </main>
        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant"
        >
          <div className="max-w-lg mx-auto grid grid-cols-4">
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/citizen-home"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                home
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Home
              </span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/my-requests"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                assignment
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Requests
              </span>
            </Link>
            <Link
              aria-current="page"
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/shelter-finder"
            >
              <span
                className="material-symbols-outlined text-body-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                night_shelter
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Shelters
              </span>
            </Link>
            <Link
              className="flex flex-col items-center justify-center gap-xs min-h-2xl py-xs text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              to="/notifications"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                notifications
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Alerts
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
