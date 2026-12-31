import CitizenNav from '../../layouts/CitizenNav'
import { Link } from 'react-router-dom'
import { setup } from './ChooseLocationPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ChooseLocationPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <Link
                aria-label="Back to Step 1 Need"
                className="inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/request-assistance"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span data-design-text-token="label-md">Back</span>
              </Link>
              <span className="h-5 w-px bg-light-outline-variant" aria-hidden="true" />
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
            </div>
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
        <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl pt-md pb-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <div className="lg:col-span-7 flex flex-col gap-md min-w-0">
              <section aria-label="Request progress" className="flex flex-col gap-xs">
                <div
                  className="grid grid-cols-3 gap-sm"
                  role="progressbar"
                  aria-valuenow={2}
                  aria-valuemin={1}
                  aria-valuemax={3}
                  aria-label="Step 2 of 3: Location"
                >
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Need
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-primary" />
                    <span
                      className="font-label text-label-sm text-light-primary"
                      data-design-text-token="label-sm"
                    >
                      Location
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="h-1.5 w-full rounded-full bg-light-outline-variant" />
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Review
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-xs pt-xs">
                  <span
                    className="font-label text-label-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-md"
                  >
                    Step 2 of 3
                  </span>
                  <h1
                    className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                    data-design-text-token="display-lg-mobile"
                  >
                    Place the pin where supplies should arrive
                  </h1>
                </div>
              </section>
              <div
                id="variant-gps-denied"
                role="status"
                hidden
                className="bg-medium-container border border-light-outline-variant rounded-md p-md flex items-start gap-sm"
              >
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
                  Location access was not granted. Drag the pin on the map or enter coordinates manually
                  below.
                </p>
              </div>
              <div
                id="variant-tiles-failed"
                role="alert"
                hidden
                className="bg-critical-container border border-light-outline-variant rounded-md p-md flex items-start gap-sm"
              >
                <span
                  className="material-symbols-outlined text-body-lg text-on-critical-container mt-xs shrink-0"
                  aria-hidden="true"
                >
                  layers_clear
                </span>
                <p
                  className="font-body text-body-md text-on-critical-container text-pretty"
                  data-design-text-token="body-md"
                >
                  Map tiles could not load. Your coordinates are kept and validated below.
                </p>
              </div>
              <section
                aria-label="Collection point map"
                className="relative w-full h-72 sm:h-80 bg-map-land border border-light-outline-variant rounded-md overflow-hidden select-none"
              >
                <svg
                  id="yamuna-map-svg"
                  viewBox="0 0 400 300"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full cursor-crosshair"
                  aria-label="Interactive map centered near Yamuna Vihar"
                >
                  <rect width="400" height="300" fill="#FAFDFE" />
                  <path
                    d="M-20 40 C60 60, 90 120, 140 160 C190 200, 260 220, 420 250 L420 310 L-20 310 Z"
                    fill="#BFD8E6"
                    opacity="0.55"
                  />
                  <path
                    d="M0 90 H400 M0 150 H400 M0 210 H400 M90 0 V300 M200 0 V300 M310 0 V300"
                    stroke="#D8E5E9"
                    strokeWidth="2"
                  />
                  <path d="M40 0 L150 300 M240 0 L350 300" stroke="#D8E5E9" strokeWidth="1.5" />
                  <text
                    x="165"
                    y="135"
                    fill="#3D494C"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Yamuna Vihar
                  </text>
                  <g aria-label="Your current location">
                    <circle cx="118" cy="186" r="12" fill="#102D40" opacity="0.14" />
                    <circle cx="118" cy="186" r="5" fill="#102D40" stroke="#FFFFFF" strokeWidth="2" />
                  </g>
                </svg>
                <div className="absolute top-3 left-3 z-10 px-sm py-xs rounded-sm bg-light-surface/95 border border-light-outline-variant">
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Yamuna Vihar · Map data
                  </span>
                </div>
                <div className="absolute top-3 right-3 z-10 flex flex-col gap-xs">
                  <button
                    type="button"
                    id="zoom-in-btn"
                    aria-label="Zoom in map"
                    className="min-h-2xl min-w-2xl inline-flex items-center justify-center bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    id="zoom-out-btn"
                    aria-label="Zoom out map"
                    className="min-h-2xl min-w-2xl inline-flex items-center justify-center bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <button
                    type="button"
                    id="recenter-btn"
                    aria-label="Recenter map crosshair"
                    className="min-h-2xl min-w-2xl inline-flex items-center justify-center bg-light-surface text-light-primary border border-light-outline-variant rounded-md hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      my_location
                    </span>
                  </button>
                </div>
                <div
                  id="map-crosshair"
                  hidden
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary"
                    aria-hidden="true"
                  >
                    center_focus_weak
                  </span>
                </div>
                <div
                  id="collection-pin"
                  style={{ left: '50%', top: '50%' }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
                >
                  <svg width="32" height="40" viewBox="0 0 32 40" fill="none" aria-hidden="true">
                    <path
                      d="M16 2C9.37258 2 4 7.37258 4 14C4 22.8 16 36 16 36C16 36 28 22.8 28 14C28 7.37258 22.6274 2 16 2Z"
                      fill="#006F66"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <circle cx="16" cy="14" r="4.5" fill="#FFFFFF" />
                  </svg>
                  <span className="w-3 h-1 rounded-full bg-light-on-surface/30 -mt-0.5" />
                </div>
                <div className="absolute bottom-3 left-3 z-10 flex flex-wrap items-center gap-sm px-sm py-xs rounded-sm bg-light-surface/95 border border-light-outline-variant">
                  <span
                    className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface"
                    data-design-text-token="label-sm"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" />
                    <span>Drop-off pin</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-xs font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-light-on-surface inline-block" />
                    <span>Your location</span>
                  </span>
                </div>
              </section>
              <section
                aria-labelledby="sheet-heading"
                className="bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg flex flex-col gap-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <h2
                    id="sheet-heading"
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Collection point
                  </h2>
                  <span
                    id="point-status-badge"
                    role="status"
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container"
                  >
                    <span
                      id="point-status-icon"
                      className="material-symbols-outlined text-body-md"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span
                      id="point-status-text"
                      className="font-label text-label-sm"
                      data-design-text-token="label-sm"
                    >
                      Ready to confirm
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  id="use-location-btn"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-md py-sm bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    my_location
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Use my location
                  </span>
                </button>
                <div className="grid grid-cols-2 gap-sm">
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="lat-input"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Latitude
                    </label>
                    <input
                      id="lat-input"
                      type="text"
                      inputMode="decimal"
                      defaultValue="28.7024"
                      className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="lng-input"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      Longitude
                    </label>
                    <input
                      id="lng-input"
                      type="text"
                      inputMode="decimal"
                      defaultValue="77.2741"
                      className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                  </div>
                </div>
                <p
                  id="coord-error"
                  role="alert"
                  hidden
                  className="font-body text-body-md text-critical"
                  data-design-text-token="body-md"
                >
                  Enter valid decimal coordinates (latitude -90 to 90, longitude -180 to 180).
                </p>
                <div className="lg:hidden flex items-start gap-sm pt-xs border-t border-light-outline-variant">
                  <span
                    className="material-symbols-outlined text-body-lg text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    We only share this pin with the delivery team so supplies reach the right spot. Your
                    location is never tracked in the background.
                  </p>
                </div>
                <button
                  type="button"
                  id="confirm-location-btn"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg" data-design-text-token="label-lg">
                    Confirm location
                  </span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </section>
            </div>
            <aside
              aria-label="Location guidance and privacy"
              className="hidden lg:flex lg:col-span-5 flex-col gap-lg"
            >
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-sm">
                <div className="flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <h2
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Location privacy
                  </h2>
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  We only share this pin with the delivery team so supplies reach the right spot. Your live
                  location is never tracked in the background.
                </p>
              </div>
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-sm">
                <h2
                  className="font-headline text-title-lg text-light-on-surface"
                  data-design-text-token="title-lg"
                >
                  Tips for placing the pin
                </h2>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Choose a dry road junction, school gate, or community hall where a relief vehicle can stop
                  safely. Your current location dot helps you orient on the map.
                </p>
              </div>
            </aside>
          </div>
        </main>
        <CitizenNav />
      </div>
    </div>
  )
}
