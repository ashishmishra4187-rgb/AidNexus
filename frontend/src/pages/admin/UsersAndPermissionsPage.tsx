import { Link } from 'react-router-dom'
import { setup } from './UsersAndPermissionsPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function UsersAndPermissionsPage() {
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
              Admin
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
              className="flex items-center gap-sm min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              data-design-text-token="label-md"
              to="/users-and-permissions"
            >
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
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
                  People
                </span>
                <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
                  /
                </span>
                <span
                  className="hidden sm:inline font-body text-body-md text-light-on-surface-variant truncate"
                  data-design-text-token="body-md"
                >
                  Users and permissions
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 px-md lg:px-xl py-lg flex flex-col gap-lg max-w-[1208px] w-full">
            <div>
              <h1
                className="font-headline text-headline-lg text-light-on-surface tracking-tight"
                data-design-text-token="headline-lg"
              >
                Users and permissions
              </h1>
              <p
                className="mt-xs font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                Grant workspace roles and configure external alert channels per account.
              </p>
            </div>
            <div
              id="permission-failure-banner"
              hidden
              role="alert"
              className="p-md rounded-md bg-critical-container border border-light-outline-variant text-on-critical-container flex items-start gap-sm"
            >
              <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                error
              </span>
              <p className="font-body text-body-md" data-design-text-token="body-md">
                Permission update failed — you do not have permission to grant this role. Existing role grants
                remain unchanged.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
              <section
                aria-label="Accounts directory"
                className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
              >
                <div className="p-md border-b border-light-outline-variant flex flex-col gap-sm">
                  <label
                    htmlFor="account-search"
                    className="font-label text-label-sm text-light-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Search accounts
                  </label>
                  <div className="relative">
                    <span
                      className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
                      style={{ fontSize: '20px' }}
                      aria-hidden="true"
                    >
                      search
                    </span>
                    <input
                      id="account-search"
                      type="search"
                      placeholder="Filter by email..."
                      className="w-full min-h-2xl pl-10 pr-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                </div>
                <div
                  id="accounts-list"
                  role="listbox"
                  aria-label="User accounts"
                  className="divide-y divide-light-outline-variant"
                />
              </section>
              <div className="lg:col-span-7 flex flex-col gap-lg">
                <section
                  id="role-grants-card"
                  aria-label="Role grants"
                  className="bg-light-surface border border-light-outline-variant rounded-md flex flex-col"
                >
                  <div className="px-md lg:px-lg py-md border-b border-light-outline-variant flex items-start justify-between gap-sm">
                    <div className="min-w-0">
                      <span
                        className="font-label text-label-sm text-light-on-surface-variant"
                        data-design-text-token="label-sm"
                      >
                        Selected account
                      </span>
                      <h2
                        id="detail-email"
                        className="mt-xs font-headline text-title-lg text-light-on-surface break-all"
                        data-design-text-token="title-lg"
                      >
                        field.team@example.org
                      </h2>
                    </div>
                  </div>
                  <div className="p-md lg:p-lg flex flex-col gap-lg">
                    <div>
                      <h3
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        Existing roles
                      </h3>
                      <p
                        className="mt-xs font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        Currently active on this account.
                      </p>
                      <div id="existing-roles-chips" className="mt-sm flex flex-wrap gap-sm" />
                    </div>
                    <div className="pt-md border-t border-light-outline-variant flex flex-col gap-sm">
                      <div>
                        <h3
                          className="font-label text-label-md text-light-on-surface font-semibold"
                          data-design-text-token="label-md"
                        >
                          Available role grants
                        </h3>
                        <p
                          className="mt-xs font-body text-body-md text-light-on-surface-variant"
                          data-design-text-token="body-md"
                        >
                          Select one role to grant. Grants are additive.
                        </p>
                      </div>
                      <div
                        id="available-grants-list"
                        role="radiogroup"
                        aria-label="Roles available to grant"
                        className="flex flex-col gap-sm"
                      />
                      <div
                        id="admin-privilege-warning"
                        hidden
                        role="note"
                        className="mt-xs p-md rounded-md bg-high-container border border-light-outline-variant text-on-high-container flex items-start gap-sm"
                      >
                        <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                          warning
                        </span>
                        <div>
                          <p
                            className="font-label text-label-md font-semibold"
                            data-design-text-token="label-md"
                          >
                            Elevated workspace privileges
                          </p>
                          <p
                            id="admin-warning-text"
                            className="mt-xs font-body text-body-md"
                            data-design-text-token="body-md"
                          >
                            Granting Admin gives field.team@example.org full workspace access, including
                            organization verification, user role grants, and request overrides.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-md lg:px-lg py-md border-t border-light-outline-variant bg-light-surface-ground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                    <span
                      id="grant-status-note"
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Select a role above to continue.
                    </span>
                    <button
                      type="button"
                      id="grant-role-btn"
                      disabled
                      className="min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                    >
                      Grant role
                    </button>
                  </div>
                </section>
                <section
                  id="alert-preferences-card"
                  aria-label="External alert preferences"
                  className="bg-light-surface border border-light-outline-variant rounded-md flex flex-col"
                >
                  <div className="px-md lg:px-lg py-md border-b border-light-outline-variant">
                    <h2
                      className="font-headline text-title-lg text-light-on-surface"
                      data-design-text-token="title-lg"
                    >
                      External alert preferences
                    </h2>
                    <p
                      className="mt-xs font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      Saved independently of role grants. A failed save leaves role grants untouched.
                    </p>
                  </div>
                  <form id="alerts-form" className="p-md lg:p-lg flex flex-col gap-md" noValidate>
                    <label className="flex items-center gap-md min-h-2xl cursor-pointer">
                      <input
                        type="checkbox"
                        id="alert-email-enabled"
                        defaultChecked
                        className="rounded border-light-outline-variant text-light-primary focus:ring-2 focus:ring-light-primary"
                      />
                      <span
                        className="font-body text-body-md text-light-on-surface"
                        data-design-text-token="body-md"
                      >
                        Enable email alerts to{' '}
                        <span id="alert-email-target" className="font-semibold">
                          field.team@example.org
                        </span>
                      </span>
                    </label>
                    <div className="flex flex-col gap-xs">
                      <label
                        htmlFor="alert-sms-input"
                        className="font-label text-label-md text-light-on-surface font-semibold"
                        data-design-text-token="label-md"
                      >
                        International SMS number (optional)
                      </label>
                      <input
                        id="alert-sms-input"
                        type="tel"
                        defaultValue="+91 98100 42110"
                        placeholder="+91 98100 42110"
                        className="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-light-primary"
                      />
                      <p
                        id="sms-masked-preview"
                        className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                        data-design-text-token="label-sm"
                      >
                        Masked preview: +91 ••••• •2110
                      </p>
                      <p
                        id="invalid-phone-error"
                        hidden
                        role="alert"
                        className="font-label text-label-sm text-critical"
                        data-design-text-token="label-sm"
                      >
                        Enter a valid international number starting with + and country code (for example +91
                        98100 42110).
                      </p>
                    </div>
                    <p
                      id="alert-saved-msg"
                      hidden
                      role="status"
                      className="font-label text-label-sm text-light-primary font-semibold"
                    >
                      Alert preferences saved.
                    </p>
                    <div className="pt-sm border-t border-light-outline-variant flex justify-end">
                      <button
                        type="submit"
                        id="save-alerts-btn"
                        className="min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                      >
                        Save alert preferences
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
        id="grant-confirm-modal"
        hidden
        className="fixed inset-0 z-50 flex items-center justify-center p-md"
      >
        <div
          id="grant-confirm-backdrop"
          className="fixed inset-0 bg-light-on-surface/40"
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="grant-confirm-title"
          className="relative z-10 w-full max-w-md bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
        >
          <h2
            id="grant-confirm-title"
            className="font-headline text-title-lg text-light-on-surface"
            data-design-text-token="title-lg"
          >
            Confirm role grant
          </h2>
          <p
            id="grant-confirm-body"
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          />
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-sm pt-sm">
            <button
              type="button"
              id="grant-cancel-btn"
              className="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Go back
            </button>
            <button
              type="button"
              id="grant-confirm-submit"
              className="min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Confirm grant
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
