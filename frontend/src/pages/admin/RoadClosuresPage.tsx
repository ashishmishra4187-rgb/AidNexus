import { Link } from 'react-router-dom'
import { setup } from './RoadClosuresPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RoadClosuresPage() {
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/operations-map"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                  Map
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Road closures
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div className="flex flex-col gap-xs max-w-prose">
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Road closures
              </h1>
              <p
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Record impassable road stretches and mark affected warehouse-to-request links for matching
                review.
              </p>
            </div>
            <div
              id="closure-recorded-banner"
              hidden
              role="status"
              className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p
                  id="closure-recorded-text"
                  className="font-body text-body-md"
                  data-design-text-token="body-md"
                >
                  Closure recorded. Choose an affected supply link.
                </p>
              </div>
              <button
                type="button"
                id="dismiss-recorded-btn"
                aria-label="Dismiss closure recorded notice"
                className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-on-success-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <div className="lg:col-span-7 flex flex-col gap-lg min-w-0">
                <section
                  aria-label="Road incident map"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-sm border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <span
                      className="font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Road incident map
                    </span>
                    <span
                      id="map-selected-label"
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Selected: Depot Road
                    </span>
                  </div>
                  <div className="relative w-full bg-map-land">
                    <svg
                      id="road-incident-svg"
                      viewBox="0 0 720 300"
                      role="img"
                      aria-label="Road incident map showing Depot Road closure point and dashed supply link between East Depot and R-104"
                      className="w-full h-[240px] sm:h-[280px] block"
                    >
                      <defs>
                        <pattern
                          id="closure-stripes"
                          width="8"
                          height="8"
                          patternUnits="userSpaceOnUse"
                          patternTransform="rotate(45)"
                        >
                          <rect width="4" height="8" fill="#8E1214" />
                          <rect x="4" width="4" height="8" fill="#FFEDEA" />
                        </pattern>
                      </defs>
                      <rect width="720" height="300" fill="#FAFDFE" />
                      <path
                        d="M460 0 C445 75, 485 145, 455 215 C440 250, 465 280, 450 300 L515 300 C530 275, 505 245, 520 210 C550 140, 510 75, 525 0 Z"
                        fill="#BFD8E6"
                      />
                      <path
                        d="M0 90 L460 90 L520 104 L720 104"
                        stroke="#D8E5E9"
                        strokeWidth="6"
                        fill="none"
                      />
                      <path
                        d="M0 198 L458 190 L522 198 L720 198"
                        stroke="#D8E5E9"
                        strokeWidth="6"
                        fill="none"
                      />
                      <path d="M210 0 L220 300" stroke="#D8E5E9" strokeWidth="5" fill="none" />
                      <path d="M360 0 L345 300" stroke="#D8E5E9" strokeWidth="5" fill="none" />
                      <text
                        x="24"
                        y="80"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Ring Road North
                      </text>
                      <text
                        x="236"
                        y="184"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Depot Road
                      </text>
                      <text
                        x="480"
                        y="155"
                        fill="#3D494C"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                        transform="rotate(-82 480 155)"
                      >
                        Yamuna River
                      </text>
                      <g id="supply-link-layer">
                        <line
                          x1="150"
                          y1="210"
                          x2="352"
                          y2="112"
                          stroke="#832600"
                          strokeWidth="2.5"
                          strokeDasharray="6 4"
                        />
                        <rect
                          x="206"
                          y="142"
                          width="108"
                          height="22"
                          rx="4"
                          fill="#FFEDE8"
                          stroke="#832600"
                          strokeWidth="1"
                        />
                        <text
                          x="260"
                          y="157"
                          textAnchor="middle"
                          fill="#5D1800"
                          fontFamily="Inter, sans-serif"
                          fontSize="10"
                          fontWeight="600"
                        >
                          East Depot → R-104
                        </text>
                      </g>
                      <g>
                        <rect
                          x="138"
                          y="198"
                          width="22"
                          height="22"
                          rx="3"
                          fill="#102D40"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x="86"
                          y="226"
                          width="84"
                          height="22"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#CEDBDF"
                          strokeWidth="1"
                        />
                        <text
                          x="128"
                          y="241"
                          textAnchor="middle"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="10"
                          fontWeight="600"
                        >
                          East Depot
                        </text>
                      </g>
                      <g>
                        <polygon
                          points="352,96 365,119 339,119"
                          fill="#006F66"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x="370"
                          y="96"
                          width="54"
                          height="22"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#CEDBDF"
                          strokeWidth="1"
                        />
                        <text
                          x="397"
                          y="111"
                          textAnchor="middle"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="10"
                          fontWeight="600"
                        >
                          R-104
                        </text>
                      </g>
                      <g id="closure-pins-layer" />
                    </svg>
                  </div>
                  <div className="px-md py-sm border-t border-light-outline-variant bg-light-surface-ground flex flex-wrap items-center gap-x-lg gap-y-sm">
                    <div className="flex items-center gap-xs">
                      <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                        <defs>
                          <pattern
                            id="legend-stripes"
                            width="6"
                            height="6"
                            patternUnits="userSpaceOnUse"
                            patternTransform="rotate(45)"
                          >
                            <rect width="3" height="6" fill="#8E1214" />
                            <rect x="3" width="3" height="6" fill="#FFEDEA" />
                          </pattern>
                        </defs>
                        <rect
                          x="1"
                          y="1"
                          width="18"
                          height="12"
                          rx="3"
                          fill="url(#legend-stripes)"
                          stroke="#8E1214"
                          strokeWidth="1.5"
                        />
                      </svg>
                      <span
                        className="font-label text-label-sm text-light-on-surface"
                        data-design-text-token="label-sm"
                      >
                        Road closure point
                      </span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <svg width="24" height="14" viewBox="0 0 24 14" aria-hidden="true">
                        <line
                          x1="1"
                          y1="7"
                          x2="23"
                          y2="7"
                          stroke="#832600"
                          strokeWidth="2.5"
                          strokeDasharray="5 3"
                        />
                      </svg>
                      <span
                        className="font-label text-label-sm text-light-on-surface"
                        data-design-text-token="label-sm"
                      >
                        Blocked supply link
                      </span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <rect x="1" y="1" width="12" height="12" rx="2" fill="#102D40" />
                      </svg>
                      <span
                        className="font-label text-label-sm text-light-on-surface"
                        data-design-text-token="label-sm"
                      >
                        Warehouse
                      </span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <polygon points="7,1 13,13 1,13" fill="#006F66" />
                      </svg>
                      <span
                        className="font-label text-label-sm text-light-on-surface"
                        data-design-text-token="label-sm"
                      >
                        Verified request
                      </span>
                    </div>
                  </div>
                </section>
                <section
                  aria-label="Active closures ordered by report time"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                    <div>
                      <h2
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Active closures
                      </h2>
                      <p
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Ordered by report time, newest first.
                      </p>
                    </div>
                    <span
                      id="closures-count"
                      className="shrink-0 whitespace-nowrap font-label text-label-sm text-light-on-surface-variant tabular-nums"
                      data-design-text-token="label-sm"
                    >
                      3 active
                    </span>
                  </div>
                  <div
                    id="closures-list"
                    role="listbox"
                    aria-label="Active road closures"
                    className="divide-y divide-light-outline-variant"
                  />
                </section>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-lg min-w-0">
                <section
                  aria-labelledby="report-closure-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant">
                    <h2
                      id="report-closure-heading"
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      Report closure
                    </h2>
                  </div>
                  <form id="report-closure-form" noValidate className="p-md flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="road-name-input"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Road name
                      </label>
                      <input
                        id="road-name-input"
                        type="text"
                        defaultValue="Depot Road"
                        autoComplete="off"
                        className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="road-coords-input"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Coordinates
                      </label>
                      <input
                        id="road-coords-input"
                        type="text"
                        defaultValue="28.6745° N, 77.2412° E"
                        autoComplete="off"
                        className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <p
                        id="report-form-error"
                        hidden
                        role="alert"
                        className="font-label text-label-sm text-critical"
                      >
                        Enter both a road name and coordinates.
                      </p>
                    </div>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                      <button
                        type="submit"
                        id="report-closure-btn"
                        className="w-full sm:w-auto inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        Report closure
                      </button>
                    </div>
                  </form>
                </section>
                <section
                  aria-labelledby="supply-link-heading"
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <div className="px-md py-md border-b border-light-outline-variant flex items-start justify-between gap-sm">
                    <div className="min-w-0">
                      <h2
                        id="supply-link-heading"
                        className="font-headline text-title-lg text-light-on-surface"
                        data-design-text-token="title-lg"
                      >
                        Affected supply link
                      </h2>
                      <p
                        id="selected-closure-subtitle"
                        className="mt-xs font-label text-label-md text-light-primary font-semibold truncate"
                        data-design-text-token="label-md"
                      >
                        Depot Road · 28.6745° N, 77.2412° E
                      </p>
                    </div>
                    <button
                      type="button"
                      id="remove-selected-btn"
                      aria-label="Remove selected closure"
                      className="shrink-0 inline-flex items-center justify-center min-w-2xl min-h-2xl px-sm rounded-md border border-light-outline-variant text-critical hover:bg-critical-container font-label text-label-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        delete
                      </span>
                      <span className="ml-xs">Remove</span>
                    </button>
                  </div>
                  <form id="block-link-form" noValidate className="p-md flex flex-col gap-md">
                    <div
                      id="link-error-banner"
                      hidden
                      role="alert"
                      className="p-md rounded-md bg-critical-container border border-light-outline-variant text-on-critical-container flex items-start gap-sm"
                    >
                      <span
                        className="material-symbols-outlined shrink-0"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        error
                      </span>
                      <p
                        id="link-error-text"
                        className="font-body text-body-md"
                        data-design-text-token="body-md"
                      >
                        Could not block East Depot to R-104. The recorded closure remains saved.
                      </p>
                    </div>
                    <div
                      id="link-success-banner"
                      hidden
                      role="status"
                      className="p-md rounded-md bg-success-container border border-light-outline-variant text-on-success-container flex items-start gap-sm"
                    >
                      <span
                        className="material-symbols-outlined shrink-0"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <p
                        id="link-success-text"
                        className="font-body text-body-md"
                        data-design-text-token="body-md"
                      >
                        Blocked East Depot to R-104 for matching.
                      </p>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="warehouse-select"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Affected warehouse
                      </label>
                      <select
                        id="warehouse-select"
                        className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        defaultValue="East Depot"
                      >
                        <option value="East Depot">East Depot</option>
                        <option value="Central Warehouse">Central Warehouse</option>
                        <option value="North Relief Hub">North Relief Hub</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="request-select"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Affected request
                      </label>
                      <select
                        id="request-select"
                        className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        defaultValue="R-104"
                      >
                        <option value="R-104">R-104 — 100 L drinking water</option>
                        <option value="R-108">R-108 — 40 food packs</option>
                        <option value="R-112">R-112 — 15 tarpaulin sheets</option>
                      </select>
                    </div>
                    <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Pair preview
                      </span>
                      <span
                        id="pair-preview-text"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        East Depot to R-104
                      </span>
                      <p
                        className="font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        A blocked link changes eligibility for matching. Road routing does not change
                        automatically.
                      </p>
                    </div>
                    <div className="pt-sm border-t border-light-outline-variant flex items-center justify-end">
                      <button
                        type="submit"
                        id="block-link-btn"
                        className="w-full sm:w-auto inline-flex items-center justify-center min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        Block supply link
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div
        id="remove-closure-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div id="remove-closure-backdrop" className="fixed inset-0 bg-light-on-surface/40" />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-modal-title"
          className="relative z-10 w-full max-w-[440px] bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col gap-xs">
            <h2
              id="remove-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
              data-design-text-token="title-lg"
            >
              Remove road closure?
            </h2>
            <p
              id="remove-modal-body"
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
              data-design-text-token="body-md"
            >
              Confirm removal of Depot Road at 28.6745° N, 77.2412° E.
            </p>
          </div>
          <div className="p-md rounded-md bg-light-surface-ground border border-light-outline-variant flex flex-col gap-xs">
            <span
              id="remove-modal-road"
              className="font-label text-label-md text-light-on-surface font-semibold"
            >
              Depot Road
            </span>
            <span
              id="remove-modal-coords"
              className="font-body text-body-md text-light-on-surface-variant tabular-nums"
            >
              28.6745° N, 77.2412° E
            </span>
          </div>
          <div className="flex items-center justify-end gap-sm pt-sm">
            <button
              type="button"
              id="remove-cancel-btn"
              className="inline-flex items-center justify-center min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Keep closure
            </button>
            <button
              type="button"
              id="remove-confirm-btn"
              className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-critical text-light-on-primary hover:opacity-95 font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Remove closure
            </button>
          </div>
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
