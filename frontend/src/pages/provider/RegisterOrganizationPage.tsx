import { Link } from 'react-router-dom'
import { setup } from './RegisterOrganizationPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function RegisterOrganizationPage() {
  useDemo(setup)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
      <div className="min-h-screen flex bg-light-surface-ground">
        <aside
          aria-label="Provider workspace navigation"
          className="hidden lg:flex lg:flex-col lg:w-sidebar-w lg:shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant"
        >
          <div className="h-header-h px-md border-b border-light-outline-variant flex items-center gap-sm">
            <Link
              className="inline-flex items-center gap-sm min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              aria-label="AidNexus home"
              to="/provider-overview"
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
                NGO Lead
              </span>
            </div>
            <span
              className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              Provider
            </span>
          </div>
          <nav aria-label="Workspace sections" className="flex-1 p-md flex flex-col gap-xs">
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/provider-overview"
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
              to="/register-organization"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                apartment
              </span>
              <span>Organization</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/warehouses"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                warehouse
              </span>
              <span>Warehouses</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/stock-ledger"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                inventory_2
              </span>
              <span>Stock</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/fleet"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                local_shipping
              </span>
              <span>Fleet</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/allocation-inbox"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                fact_check
              </span>
              <span>Allocations</span>
            </Link>
            <Link
              className="flex items-center gap-sm min-h-2xl px-md rounded-md text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              data-design-text-token="label-md"
              to="/outgoing-deliveries"
            >
              <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
                route
              </span>
              <span>Deliveries</span>
            </Link>
          </nav>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 w-full h-header-h bg-light-surface border-b border-light-outline-variant px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button
                type="button"
                id="mobile-nav-toggle"
                aria-label="Open workspace navigation"
                aria-expanded="false"
                className="lg:hidden inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  menu
                </span>
              </button>
              <Link
                className="lg:hidden inline-flex items-center gap-xs min-h-2xl rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label="AidNexus home"
                to="/provider-overview"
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
              <Link
                className="hidden lg:inline-flex items-center gap-xs min-h-2xl px-xs rounded-md font-label text-label-md text-light-primary hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/register-organization"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span data-design-text-token="label-md">Organizations</span>
              </Link>
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <Link
                aria-label="Notifications"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                to="/notifications"
              >
                <span
                  className="material-symbols-outlined text-body-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  notifications
                </span>
              </Link>
              <button
                type="button"
                aria-label="Open account menu for Priya Nair"
                className="inline-flex items-center justify-center min-h-2xl min-w-2xl px-sm gap-xs rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-body-lg"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span className="hidden sm:inline font-label text-label-md" data-design-text-token="label-md">
                  Priya Nair
                </span>
              </button>
            </div>
          </header>
          <nav
            id="mobile-workspace-nav"
            aria-label="Mobile workspace sections"
            hidden
            className="lg:hidden bg-light-surface border-b border-light-outline-variant px-md py-sm flex flex-col gap-xs"
          >
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/provider-overview"
            >
              Overview
            </Link>
            <Link
              aria-current="page"
              className="min-h-2xl px-md flex items-center rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              to="/register-organization"
            >
              Organization
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/warehouses"
            >
              Warehouses
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/stock-ledger"
            >
              Stock
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/fleet"
            >
              Fleet
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/allocation-inbox"
            >
              Allocations
            </Link>
            <Link
              className="min-h-2xl px-md flex items-center rounded-md text-light-on-surface font-label text-label-md"
              to="/outgoing-deliveries"
            >
              Deliveries
            </Link>
          </nav>
          <main className="flex-1 w-full max-w-5xl mx-auto px-md lg:px-xl py-lg flex flex-col gap-lg">
            <section
              id="variant-no-provider-role"
              aria-label="Provider role required"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col items-start gap-md max-w-2xl"
            >
              <div className="flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-body-lg text-on-medium-container mt-xs shrink-0"
                  aria-hidden="true"
                >
                  lock
                </span>
                <div className="flex flex-col gap-xs">
                  <h1
                    className="font-headline text-title-lg text-light-on-surface"
                    data-design-text-token="title-lg"
                  >
                    Provider role required
                  </h1>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Your signed-in account does not have the provider role yet. Request provider access from
                    your district coordinator or account settings outside this form before registering an NGO.
                  </p>
                </div>
              </div>
              <Link
                className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-lg"
                to="/register-organization"
              >
                Request provider role
              </Link>
            </section>
            <section
              id="variant-success"
              aria-label="Organization registered"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg max-w-2xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm self-start"
                    data-design-text-token="label-sm"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      hourglass_top
                    </span>
                    Awaiting verification
                  </span>
                  <h1
                    id="success-org-name"
                    className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface"
                    data-design-text-token="display-lg-mobile"
                  >
                    Delhi Relief Collective
                  </h1>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    Owned by priya.nair@yamunarelief.org. A district coordinator will verify this organization
                    before you can accept allocations or dispatch stock.
                  </p>
                </div>
              </div>
              <div className="rounded-md bg-light-surface-ground border border-light-outline-variant p-md flex flex-wrap items-center justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Follow-up reference
                  </span>
                  <span
                    id="success-ref-code"
                    className="font-headline text-title-lg text-light-on-surface tabular-nums"
                    data-design-text-token="title-lg"
                  >
                    ORG-412
                  </span>
                </div>
                <div className="flex items-center gap-sm">
                  <span
                    id="copy-feedback"
                    role="status"
                    hidden
                    className="font-label text-label-sm text-light-primary"
                    data-design-text-token="label-sm"
                  >
                    Copied
                  </span>
                  <button
                    type="button"
                    id="copy-ref-btn"
                    aria-label="Copy reference ORG-412"
                    className="inline-flex items-center justify-center gap-xs min-h-2xl px-md py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className="material-symbols-outlined text-body-lg text-light-primary"
                      aria-hidden="true"
                    >
                      content_copy
                    </span>
                    <span data-design-text-token="label-md">Copy reference</span>
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-md">
                <Link
                  className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-lg"
                  to="/register-organization"
                >
                  <span>View organizations</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </section>
            <div id="main-registration-flow" className="flex flex-col gap-lg">
              <div className="flex flex-col gap-xs max-w-2xl">
                <h1
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="display-lg-mobile"
                >
                  Register your NGO
                </h1>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  Your signed-in account (
                  <span className="font-semibold text-light-on-surface">priya.nair@yamunarelief.org</span>)
                  will own this organization record.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
                <form
                  id="register-org-form"
                  noValidate
                  className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-lg min-w-0"
                >
                  <div className="flex flex-col gap-xs p-md rounded-sm bg-light-surface-ground border border-light-outline-variant">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Organization owner
                    </span>
                    <div className="flex items-center gap-sm min-w-0">
                      <span
                        className="material-symbols-outlined text-body-lg text-light-primary shrink-0"
                        aria-hidden="true"
                      >
                        mail
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface truncate"
                        data-design-text-token="body-md"
                      >
                        priya.nair@yamunarelief.org
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <label
                        htmlFor="org-name-input"
                        className="font-label text-label-md text-light-on-surface"
                        data-design-text-token="label-md"
                      >
                        Organization name{' '}
                        <span className="text-critical" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span
                        id="char-remaining"
                        className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-sm"
                      >
                        127 characters remaining
                      </span>
                    </div>
                    <input
                      id="org-name-input"
                      name="organizationName"
                      type="text"
                      required
                      maxLength={150}
                      defaultValue="Delhi Relief Collective"
                      placeholder="Enter your organization's full name"
                      aria-describedby="org-name-hint org-name-error"
                      className="w-full min-h-2xl px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md font-body text-body-lg focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      id="org-name-hint"
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Up to 150 characters. Coordinators use this name to verify and route allocations.
                    </p>
                    <p
                      id="org-name-error"
                      role="alert"
                      hidden
                      className="font-body text-body-md text-critical"
                      data-design-text-token="body-md"
                    >
                      Enter an organization name. Blank or spaces-only names cannot be registered.
                    </p>
                  </div>
                  <div className="flex flex-col gap-sm pt-xs">
                    <button
                      type="submit"
                      id="submit-org-btn"
                      className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      data-design-text-token="label-lg"
                    >
                      <span>Register organization</span>
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
                <aside
                  aria-label="Organization preview"
                  className="lg:col-span-5 flex flex-col gap-sm min-w-0"
                >
                  <span
                    className="font-label text-label-md text-light-on-surface-variant"
                    data-design-text-token="label-md"
                  >
                    Preview
                  </span>
                  <div className="bg-light-surface border border-light-outline-variant rounded-md p-md lg:p-lg flex flex-col gap-md">
                    <div className="flex items-start gap-md">
                      <div
                        className="w-12 h-12 rounded-md bg-light-surface-ground border border-light-outline-variant flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M4 21V5C4 3.89543 4.89543 3 6 3H14C15.1046 3 16 3.89543 16 5V21"
                            stroke="#102D40"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M16 9H18C19.1046 9 20 9.89543 20 11V21"
                            stroke="#102D40"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path d="M2 21H22" stroke="#102D40" strokeWidth="1.8" strokeLinecap="round" />
                          <path
                            d="M8 7H12M8 11H12M8 15H12"
                            stroke="#006F66"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div className="flex flex-col gap-xs min-w-0 flex-1">
                        <h2
                          id="preview-org-name"
                          className="font-headline text-title-lg text-light-on-surface break-words"
                          data-design-text-token="title-lg"
                        >
                          Delhi Relief Collective
                        </h2>
                        <span
                          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm self-start"
                          data-design-text-token="label-sm"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            hourglass_top
                          </span>
                          Awaiting verification
                        </span>
                      </div>
                    </div>
                    <div className="pt-sm border-t border-light-outline-variant flex flex-col gap-xs">
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Account owner
                      </span>
                      <span
                        className="font-body text-body-md text-light-on-surface truncate"
                        data-design-text-token="body-md"
                      >
                        priya.nair@yamunarelief.org
                      </span>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
