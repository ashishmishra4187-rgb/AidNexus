import { Link } from 'react-router-dom'
import { setup } from './OperationsMapPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function OperationsMapPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex bg-light-surface">
        <aside
          aria-label="Coordinator workspace navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant z-30"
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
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
              className="flex items-center justify-between gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/review-queue"
            >
              <span className="inline-flex items-center gap-sm">
                <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                  inbox
                </span>
                <span>Requests</span>
              </span>
              <span className="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm tabular-nums">
                8
              </span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/matching-workspace"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                compare_arrows
              </span>
              <span>Matching</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/delivery-monitor"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                local_shipping
              </span>
              <span>Dispatch</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/resource-catalog"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Resources</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/users-and-permissions"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                groups
              </span>
              <span>People</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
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
        <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
          <header className="shrink-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-lg flex items-center justify-between gap-sm">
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
              <h1
                className="font-headline text-title-lg text-light-on-surface truncate"
                data-design-text-token="title-lg"
              >
                Operations map
              </h1>
              <span className="hidden md:inline text-light-outline-variant" aria-hidden="true">
                /
              </span>
              <span
                className="hidden md:inline font-body text-body-md text-light-on-surface-variant truncate"
                data-design-text-token="body-md"
              >
                Delhi flood sector
              </span>
            </div>
            <div className="flex items-center gap-xs sm:gap-sm shrink-0">
              <button
                type="button"
                id="toggle-layers-btn"
                aria-expanded="true"
                aria-controls="layers-panel"
                className="inline-flex items-center justify-center gap-xs min-h-2xl px-sm sm:px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                <span
                  className="material-symbols-outlined text-light-primary"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  layers
                </span>
                <span className="hidden sm:inline">Layers</span>
              </button>
              <button
                type="button"
                id="fit-results-btn"
                className="inline-flex items-center justify-center gap-xs min-h-2xl px-sm sm:px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                <span
                  className="material-symbols-outlined text-light-on-surface-variant"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  fit_screen
                </span>
                <span className="hidden sm:inline">Fit results</span>
              </button>
              <button
                type="button"
                id="desktop-list-toggle"
                aria-expanded="false"
                aria-controls="keyboard-list-panel"
                className="hidden lg:inline-flex items-center justify-center gap-xs min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
              >
                <span
                  className="material-symbols-outlined text-light-on-surface-variant"
                  style={{ fontSize: '18px' }}
                  aria-hidden="true"
                >
                  format_list_bulleted
                </span>
                <span>List</span>
              </button>
            </div>
          </header>
          <main className="relative flex-1 min-h-0 flex bg-map-land overflow-hidden">
            <div id="map-stage" className="relative flex-1 h-full overflow-hidden">
              <svg
                id="operations-map-svg"
                viewBox="0 0 1100 840"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-full select-none block"
                role="img"
                aria-label="Edge-to-edge operations map of Delhi showing urgent requests, warehouses, shelters, vehicle positions, and road closures"
              >
                <g
                  id="map-transform-group"
                  transform="translate(0, 0) scale(1)"
                  style={{ transformOrigin: '550px 420px', transition: 'transform 160ms ease-out' }}
                >
                  <rect x="-200" y="-200" width="1500" height="1240" fill="#FAFDFE" />
                  <g stroke="#D8E5E9" strokeWidth="2" fill="none">
                    <path d="M40 160 L1060 160" />
                    <path d="M40 310 L1060 310" />
                    <path d="M40 520 L1060 520" />
                    <path d="M40 680 L1060 680" />
                    <path d="M180 40 L180 800" />
                    <path d="M380 40 L380 800" />
                    <path d="M840 40 L840 800" />
                  </g>
                  <g stroke="#B8CCD3" strokeWidth="4" fill="none" strokeLinecap="round">
                    <path d="M110 240 L480 240 L690 420 L940 420" />
                    <path d="M290 60 L290 430 L520 620 L910 620" />
                    <path d="M510 110 L510 760" />
                  </g>
                  <path
                    d="M620 -40 C595 140, 675 260, 635 420 C595 570, 680 680, 650 880"
                    stroke="#BFD8E6"
                    strokeWidth="54"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M620 -40 C595 140, 675 260, 635 420 C595 570, 680 680, 650 880"
                    stroke="#9AC0D4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.7"
                  />
                  <text
                    x="190"
                    y="228"
                    fill="#3D494C"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Ring Road
                  </text>
                  <text
                    x="720"
                    y="408"
                    fill="#3D494C"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Vikas Marg
                  </text>
                  <text
                    x="640"
                    y="130"
                    fill="#102D40"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Yamuna River
                  </text>
                  <text
                    x="310"
                    y="135"
                    fill="#3D494C"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Civil Lines
                  </text>
                  <text
                    x="760"
                    y="545"
                    fill="#3D494C"
                    fontFamily="Inter, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Mayur Vihar
                  </text>
                  <g id="layer-closures">
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="CL-01"
                      tabIndex={0}
                      role="button"
                      aria-label="Road closure ITO Bridge Flooded"
                    >
                      <line
                        x1="595"
                        y1="410"
                        x2="680"
                        y2="410"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <line
                        x1="595"
                        y1="410"
                        x2="680"
                        y2="410"
                        stroke="#8E1214"
                        strokeWidth="5"
                        strokeDasharray="10 7"
                      />
                      <rect
                        x="572"
                        y="376"
                        width="132"
                        height="24"
                        rx="6"
                        fill="#FFEDEA"
                        stroke="#8E1214"
                        strokeWidth="1"
                      />
                      <text
                        x="582"
                        y="392"
                        fill="#690007"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        ITO Bridge · Closed
                      </text>
                    </g>
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="CL-02"
                      tabIndex={0}
                      role="button"
                      aria-label="Road closure Wazirabad Causeway"
                    >
                      <line
                        x1="585"
                        y1="145"
                        x2="655"
                        y2="175"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <line
                        x1="585"
                        y1="145"
                        x2="655"
                        y2="175"
                        stroke="#8E1214"
                        strokeWidth="5"
                        strokeDasharray="10 7"
                      />
                      <rect
                        x="530"
                        y="114"
                        width="142"
                        height="24"
                        rx="6"
                        fill="#FFEDEA"
                        stroke="#8E1214"
                        strokeWidth="1"
                      />
                      <text
                        x="540"
                        y="130"
                        fill="#690007"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Wazirabad · Flooded
                      </text>
                    </g>
                  </g>
                  <g id="layer-warehouses">
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="W-01"
                      transform="translate(275, 165)"
                      tabIndex={0}
                      role="button"
                      aria-label="Warehouse W-01 North Staging"
                    >
                      <rect
                        x="-13"
                        y="-13"
                        width="26"
                        height="26"
                        rx="4"
                        fill="#E6F2FF"
                        stroke="#102D40"
                        strokeWidth="2"
                      />
                      <rect x="-5" y="-5" width="10" height="10" rx="1.5" fill="#102D40" />
                      <rect x="18" y="-12" width="102" height="24" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                      <text
                        x="26"
                        y="4"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        North Staging
                      </text>
                    </g>
                  </g>
                  <g id="layer-shelters">
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="S-01"
                      transform="translate(770, 290)"
                      tabIndex={0}
                      role="button"
                      aria-label="Shelter S-01 Yamuna Vihar Camp"
                    >
                      <circle cx="0" cy="0" r="17" fill="#E8F3F0" stroke="#006F66" strokeWidth="1.5" />
                      <path d="M-8 1 L0 -7 L8 1 V8 H-8 Z" fill="#006F66" />
                      <rect x="20" y="-12" width="128" height="24" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                      <text
                        x="28"
                        y="4"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Yamuna Vihar Camp
                      </text>
                    </g>
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="S-02"
                      transform="translate(360, 440)"
                      tabIndex={0}
                      role="button"
                      aria-label="Shelter S-02 Civil Lines Relief Hall"
                    >
                      <circle cx="0" cy="0" r="17" fill="#E8F3F0" stroke="#006F66" strokeWidth="1.5" />
                      <path d="M-8 1 L0 -7 L8 1 V8 H-8 Z" fill="#006F66" />
                      <rect x="20" y="-12" width="118" height="24" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                      <text
                        x="28"
                        y="4"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Civil Lines Hall
                      </text>
                    </g>
                  </g>
                  <g id="layer-requests">
                    <g
                      id="colocated-hub"
                      className="map-record cursor-pointer"
                      data-record-id="R-104"
                      data-colocated="true"
                      transform="translate(735, 425)"
                      tabIndex={0}
                      role="button"
                      aria-label="Multiple records at East Depot hub: Request R-104 and Warehouse W-02"
                    >
                      <circle
                        className="selected-ring"
                        cx="0"
                        cy="0"
                        r="24"
                        fill="#FFEDE8"
                        stroke="#006F66"
                        strokeWidth="3"
                      />
                      <polygon
                        points="0,-14 13,10 -13,10"
                        fill="#832600"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <circle cx="15" cy="-14" r="10" fill="#102D40" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x="15"
                        y="-10"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Inter, sans-serif"
                        fontSize="10"
                        fontWeight="700"
                      >
                        2
                      </text>
                      <rect x="22" y="-12" width="146" height="26" rx="6" fill="#102D40" />
                      <text
                        x="30"
                        y="5"
                        fill="#FFFFFF"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        R-104 · East Depot (2)
                      </text>
                    </g>
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="R-112"
                      transform="translate(360, 235)"
                      tabIndex={0}
                      role="button"
                      aria-label="Request R-112 Civil Lines Critical Rescue boats"
                    >
                      <polygon
                        points="0,-14 13,10 -13,10"
                        fill="#8E1214"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="18"
                        y="-12"
                        width="112"
                        height="24"
                        rx="6"
                        fill="#FFFFFF"
                        stroke="#8E1214"
                        strokeWidth="1.2"
                      />
                      <text
                        x="26"
                        y="4"
                        fill="#690007"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        R-112 · Critical
                      </text>
                    </g>
                    <g
                      id="cluster-shakarpur"
                      className="cursor-pointer"
                      transform="translate(830, 560)"
                      tabIndex={0}
                      role="button"
                      aria-label="Expand cluster of 3 urgent requests in Shakarpur"
                    >
                      <circle cx="0" cy="0" r="22" fill="#FFEDEA" stroke="#8E1214" strokeWidth="2" />
                      <circle cx="0" cy="0" r="15" fill="#8E1214" />
                      <text
                        x="0"
                        y="5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Inter, sans-serif"
                        fontSize="13"
                        fontWeight="700"
                      >
                        3
                      </text>
                      <rect x="26" y="-12" width="126" height="24" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                      <text
                        x="34"
                        y="4"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        Shakarpur · 3 needs
                      </text>
                    </g>
                    <g id="cluster-expanded-items" className="hidden">
                      <g
                        className="map-record cursor-pointer"
                        data-record-id="R-109"
                        transform="translate(795, 535)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-109 Drinking water Critical"
                      >
                        <polygon
                          points="0,-13 12,9 -12,9"
                          fill="#8E1214"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <rect x="15" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="22"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-109
                        </text>
                      </g>
                      <g
                        className="map-record cursor-pointer"
                        data-record-id="R-115"
                        transform="translate(865, 545)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-115 Medical kits Critical"
                      >
                        <polygon
                          points="0,-13 12,9 -12,9"
                          fill="#8E1214"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <rect x="15" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="22"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-115
                        </text>
                      </g>
                      <g
                        className="map-record cursor-pointer"
                        data-record-id="R-118"
                        transform="translate(830, 610)"
                        tabIndex={0}
                        role="button"
                        aria-label="Request R-118 Dry rations High"
                      >
                        <polygon
                          points="0,-13 12,9 -12,9"
                          fill="#832600"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <rect x="15" y="-11" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                        <text
                          x="22"
                          y="4"
                          fill="#102D40"
                          fontFamily="Inter, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          R-118
                        </text>
                      </g>
                    </g>
                  </g>
                  <g id="layer-vehicles">
                    <g
                      className="map-record cursor-pointer"
                      data-record-id="V-07"
                      transform="translate(495, 315)"
                      tabIndex={0}
                      role="button"
                      aria-label="Vehicle DEMO-07 reported 2 minutes ago"
                    >
                      <circle cx="0" cy="0" r="14" fill="#E6F2FF" stroke="#102D40" strokeWidth="2" />
                      <circle cx="0" cy="0" r="5" fill="#006F66" />
                      <rect x="18" y="-12" width="114" height="24" rx="6" fill="#FFFFFF" stroke="#CEDBDF" />
                      <text
                        x="26"
                        y="4"
                        fill="#102D40"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        DEMO-07 · 2m ago
                      </text>
                    </g>
                    <g
                      id="stale-vehicle-marker" className="hidden map-record cursor-pointer"
                      data-record-id="V-04"
                      transform="translate(430, 565)"
                      tabIndex={0}
                      role="button"
                      aria-label="Vehicle DL-04 stale position 48 minutes ago"
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="14"
                        fill="#EEF1F2"
                        stroke="#3D494C"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      <circle cx="0" cy="0" r="5" fill="#3D494C" />
                      <rect x="18" y="-12" width="136" height="24" rx="6" fill="#FFEEE0" stroke="#CEDBDF" />
                      <text
                        x="26"
                        y="4"
                        fill="#492900"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                      >
                        DL-04 · 48m ago (stale)
                      </text>
                    </g>
                  </g>
                </g>
              </svg>
              <section
                id="layers-panel"
                aria-label="Map layer controls"
                className="hidden lg:flex absolute top-md left-md z-20 w-[264px] bg-light-surface border border-light-outline-variant rounded-md p-md flex-col gap-sm"
              >
                <div className="flex items-center justify-between gap-sm">
                  <h2
                    className="font-label text-label-md text-light-on-surface font-semibold"
                    data-design-text-token="label-md"
                  >
                    Map layers
                  </h2>
                  <button
                    type="button"
                    id="close-layers-btn"
                    aria-label="Close layer controls"
                    className="inline-flex items-center justify-center min-w-2xl min-h-2xl -mr-sm rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      close
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="flex items-center justify-between min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <span
                      className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                      data-design-text-token="body-md"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        data-layer="layer-requests"
                        className="layer-toggle rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      Requests
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      5
                    </span>
                  </label>
                  <label className="flex items-center justify-between min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <span
                      className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                      data-design-text-token="body-md"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        data-layer="layer-warehouses"
                        className="layer-toggle rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      Warehouses
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      2
                    </span>
                  </label>
                  <label className="flex items-center justify-between min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <span
                      className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                      data-design-text-token="body-md"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        data-layer="layer-shelters"
                        className="layer-toggle rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      Shelters
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      2
                    </span>
                  </label>
                  <label className="flex items-center justify-between min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <span
                      className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                      data-design-text-token="body-md"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        data-layer="layer-vehicles"
                        className="layer-toggle rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      Reported vehicles
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      1
                    </span>
                  </label>
                  <label className="flex items-center justify-between min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <span
                      className="inline-flex items-center gap-sm font-body text-body-md text-light-on-surface"
                      data-design-text-token="body-md"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        data-layer="layer-closures"
                        className="layer-toggle rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      Closures
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      2
                    </span>
                  </label>
                </div>
                <div className="pt-xs border-t border-light-outline-variant">
                  <label className="flex items-center gap-sm min-h-2xl px-sm rounded-md hover:bg-light-surface-ground cursor-pointer">
                    <input
                      type="checkbox"
                      id="show-stale-toggle"
                      className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      {'Show stale positions (>30m)'}
                    </span>
                  </label>
                </div>
              </section>
              <div
                id="colocated-chooser"
                hidden
                role="dialog"
                aria-label="Multiple records at this location"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[280px] bg-light-surface border border-light-outline-variant rounded-md p-md flex flex-col gap-sm"
              >
                <div className="flex items-center justify-between gap-sm">
                  <span
                    className="font-label text-label-md text-light-on-surface font-semibold"
                    data-design-text-token="label-md"
                  >
                    2 records at this point
                  </span>
                  <button
                    type="button"
                    id="close-colocated-btn"
                    aria-label="Close location chooser"
                    className="inline-flex items-center justify-center min-w-2xl min-h-2xl -mr-sm rounded-md text-light-on-surface-variant hover:bg-light-surface-ground"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      close
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-xs">
                  <button
                    type="button"
                    data-select-record="R-104"
                    className="colocated-choice w-full text-left min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-primary-container flex items-center justify-between gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="font-label text-label-md text-light-on-surface font-semibold">
                      Request
                    </span>
                    <span className="font-label text-label-sm text-high tabular-nums">
                      R-104 · 100 L water
                    </span>
                  </button>
                  <button
                    type="button"
                    data-select-record="W-02"
                    className="colocated-choice w-full text-left min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface hover:bg-light-primary-container flex items-center justify-between gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="font-label text-label-md text-light-on-surface font-semibold">
                      Warehouse
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      W-02 · East Depot
                    </span>
                  </button>
                </div>
              </div>
              <section
                aria-label="Map legend"
                className="hidden lg:flex absolute bottom-12 left-md z-20 bg-light-surface border border-light-outline-variant rounded-md px-md py-sm items-center gap-md"
              >
                <span
                  className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <polygon points="7,1 13,12 1,12" fill="#8E1214" />
                  </svg>
                  Urgent need
                </span>
                <span
                  className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <rect x="2" y="2" width="10" height="10" rx="2" fill="#102D40" />
                  </svg>
                  Depot
                </span>
                <span
                  className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M2 7 L7 2 L12 7 V12 H2 Z" fill="#006F66" />
                  </svg>
                  Shelter
                </span>
                <span
                  className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
                    <line
                      x1="1"
                      y1="5"
                      x2="17"
                      y2="5"
                      stroke="#8E1214"
                      strokeWidth="3"
                      strokeDasharray="4 3"
                    />
                  </svg>
                  Closure
                </span>
                <span
                  className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                  data-design-text-token="label-sm"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <circle cx="6" cy="6" r="5" fill="#006F66" stroke="#102D40" strokeWidth="1.5" />
                  </svg>
                  Vehicle
                </span>
              </section>
              <div className="hidden lg:flex absolute bottom-2 left-md z-10 px-sm py-xs rounded-sm bg-light-surface/90 border border-light-outline-variant">
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Map data © OpenStreetMap contributors · AidNexus Delhi Grid
                </span>
              </div>
              <div
                id="tiles-failed-fallback"
                hidden
                className="absolute inset-0 z-30 bg-light-surface-ground p-md lg:p-xl overflow-y-auto flex flex-col gap-md"
              >
                <div className="p-md rounded-md bg-medium-container border border-light-outline-variant flex items-center justify-between gap-md">
                  <div className="flex items-center gap-sm text-on-medium-container">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      wifi_off
                    </span>
                    <p className="font-body text-body-md" data-design-text-token="body-md">
                      Map tiles could not load — showing active sector records as a list.
                    </p>
                  </div>
                  <button
                    type="button"
                    id="retry-tiles-btn"
                    className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md"
                  >
                    Retry map
                  </button>
                </div>
                <div id="fallback-list-container" className="flex flex-col gap-sm" />
              </div>
            </div>
            <aside
              id="keyboard-list-panel"
              hidden
              aria-label="Keyboard-accessible map records list"
              className="hidden lg:flex flex-col w-[320px] shrink-0 h-full bg-light-surface border-l border-light-outline-variant z-20"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Visible records
                </h2>
                <button
                  type="button"
                  id="close-list-panel-btn"
                  aria-label="Close records list"
                  className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface-variant hover:bg-light-surface-ground"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <div
                id="desktop-records-list"
                className="flex-1 overflow-y-auto divide-y divide-light-outline-variant"
              />
            </aside>
            <aside
              id="record-detail-drawer"
              aria-label="Selected record details"
              className="hidden lg:flex flex-col w-[340px] shrink-0 h-full bg-light-surface border-l border-light-outline-variant z-20"
            >
              <div className="px-md py-md border-b border-light-outline-variant flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span
                    id="drawer-type-chip"
                    className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold"
                    data-design-text-token="label-sm"
                  >
                    High
                  </span>
                  <h2
                    id="drawer-ref-title"
                    className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    data-design-text-token="title-lg"
                  >
                    R-104
                  </h2>
                </div>
                <button
                  type="button"
                  id="close-detail-drawer-btn"
                  aria-label="Close record details"
                  className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-md flex flex-col gap-md">
                <div>
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Requested resource
                  </span>
                  <p
                    id="drawer-resource"
                    className="mt-xs font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Drinking water
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-md p-md rounded-md bg-light-surface-ground border border-light-outline-variant">
                  <div>
                    <dt
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Quantity
                    </dt>
                    <dd
                      id="drawer-quantity"
                      className="mt-xs font-label text-label-lg text-light-on-surface font-semibold tabular-nums"
                      data-design-text-token="label-lg"
                    >
                      100 L
                    </dd>
                  </div>
                  <div>
                    <dt
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Urgency
                    </dt>
                    <dd
                      id="drawer-urgency"
                      className="mt-xs font-label text-label-lg text-high font-semibold"
                      data-design-text-token="label-lg"
                    >
                      High
                    </dd>
                  </div>
                  <div className="col-span-2 pt-sm border-t border-light-outline-variant">
                    <dt
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Status
                    </dt>
                    <dd
                      id="drawer-status"
                      className="mt-xs font-label text-label-md text-light-on-surface font-semibold"
                      data-design-text-token="label-md"
                    >
                      Confirmed · Awaiting dispatch
                    </dd>
                  </div>
                </dl>
                <div className="p-md rounded-md border border-light-outline-variant bg-light-surface flex flex-col gap-xs">
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Co-located depot
                  </span>
                  <p
                    id="drawer-location-note"
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    East Depot staging point · 2 records at this coordinate.
                  </p>
                  <button
                    type="button"
                    id="open-colocated-from-drawer"
                    className="mt-xs self-start inline-flex items-center gap-xs min-h-2xl px-sm rounded-md border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-ground"
                  >
                    Switch record at point
                  </button>
                </div>
              </div>
              <div className="p-md border-t border-light-outline-variant bg-light-surface-ground flex flex-col gap-sm">
                <Link
                  id="drawer-primary-cta"
                  className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold inline-flex items-center justify-center hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-lg"
                  to="/review-queue"
                >
                  Review request
                </Link>
              </div>
            </aside>
            <section
              id="mobile-bottom-sheet"
              aria-label="Mobile map details and list"
              className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant rounded-t-lg flex flex-col max-h-[54vh]"
            >
              <div className="pt-sm pb-xs flex justify-center">
                <span className="w-10 h-1 rounded-full bg-light-outline-variant" aria-hidden="true" />
              </div>
              <div className="px-md pb-sm border-b border-light-outline-variant flex items-center justify-between gap-sm">
                <div role="tablist" aria-label="View mode" className="flex items-center gap-xs">
                  <button
                    type="button"
                    role="tab"
                    id="mobile-tab-map"
                    aria-selected="true"
                    className="min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold"
                  >
                    Map
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="mobile-tab-list"
                    aria-selected="false"
                    className="min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-ground font-label text-label-md"
                  >
                    List
                  </button>
                </div>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  © OSM · Delhi
                </span>
              </div>
              <div id="mobile-panel-map" className="px-md py-md overflow-y-auto flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span className="px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold">
                      High
                    </span>
                    <span
                      className="font-headline text-title-lg text-light-on-surface tabular-nums"
                      id="mobile-selected-ref"
                    >
                      R-104
                    </span>
                  </div>
                  <span
                    className="font-label text-label-md text-light-on-surface font-semibold tabular-nums"
                    id="mobile-selected-qty"
                  >
                    100 L
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant" id="mobile-selected-desc">
                  Drinking water · Confirmed · Awaiting dispatch
                </p>
                <Link
                  className="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg font-semibold inline-flex items-center justify-center"
                  to="/review-queue"
                >
                  Review request
                </Link>
              </div>
              <div
                id="mobile-panel-list"
                hidden
                className="px-md py-sm overflow-y-auto divide-y divide-light-outline-variant"
              />
            </section>
          </main>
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
              className="inline-flex items-center justify-center min-w-2xl min-h-2xl rounded-md text-light-on-surface hover:bg-light-surface-ground"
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
              aria-current="page"
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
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
