import { localize } from '../../display'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { setup } from './ResetPasswordPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ResetPasswordPage({ children }: { children?: ReactNode }) {
  useDemo(import.meta.env.DEV && !children ? setup : undefined)
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased">
      <div className="auth-glass min-h-screen flex flex-col bg-light-surface-ground">
        <header className="w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm">
              <Link
                className="inline-flex items-center gap-sm min-h-2xl pr-sm rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label={localize("AidNexus home")}
                to="/welcome"
              >
                <img src="/aidnexus.svg" alt="" width="38" height="38" className="shrink-0" />
                <span
                  className="font-headline text-title-lg text-light-on-surface tracking-tight"
                  data-design-text-token="title-lg"
                >
                  AidNexus
                </span>
              </Link>
              {import.meta.env.DEV && !children && (
                <span
                  data-component-id="badge-demo"
                  data-component-type="badge"
                  data-component-variant="status"
                  role="status"
                  className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted border border-light-outline-variant text-light-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    science
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token="label-sm">
                    {localize("Demo")}
                  </span>
                </span>
              )}
            </div>
            {import.meta.env.DEV && !children && (
              <span
                className="hidden sm:inline font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                {localize("Demonstration only")}
              </span>
            )}
          </div>
        </header>
        <main className="flex-1 w-full flex flex-col items-center justify-start px-md py-lg lg:py-2xl">
          <div className="w-full max-w-[28rem] flex flex-col gap-md">
            <div id="back-link-row">
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
                to="/forgot-password"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>{localize("Back to forgot password")}</span>
              </Link>
            </div>
            <section
              id="reset-card"
              aria-labelledby="reset-heading"
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg"
            >
              <div className="flex flex-col gap-xs">
                <h1
                  id="reset-heading"
                  className="font-headline text-headline-lg text-light-on-surface"
                  data-design-text-token="headline-lg"
                >
                  {localize("Reset password")}
                </h1>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  {localize("Paste the recovery token from your email and choose a new password.")}
                </p>
              </div>
              {children ?? (import.meta.env.DEV && (
                <form id="reset-form" className="flex flex-col gap-md" noValidate>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="reset-token"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("Reset token")}
                    </label>
                    <input
                      id="reset-token"
                      name="resetToken"
                      type="text"
                      autoComplete="one-time-code"
                      spellCheck="false"
                      autoCapitalize="off"
                      autoCorrect="off"
                      required
                      aria-describedby="token-hint token-error"
                      placeholder={localize("Paste your recovery token")}
                      className="w-full min-h-2xl px-md bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md overflow-x-auto whitespace-nowrap placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      id="token-hint"
                      className="font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      {localize("Paste the full token from your email. It may be longer than six characters.")}
                    </p>
                    <div
                      id="token-error"
                      role="alert"
                      hidden
                      className="bg-critical-container border border-critical rounded-md px-md py-sm flex items-start gap-sm text-on-critical-container"
                    >
                      <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                        error
                      </span>
                      <div className="flex flex-col gap-xs">
                        <span className="font-body text-body-md" data-design-text-token="body-md">
                          {localize("This recovery token is invalid or expired.")}
                        </span>
                        <Link
                          className="inline-flex items-center min-h-2xl font-label text-label-md text-on-critical-container underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                          data-design-text-token="label-md"
                          to="/forgot-password"
                        >
                          {localize("Request a new recovery token")}
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="new-password"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("New password")}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="new-password"
                        name="newPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        aria-describedby="password-checklist"
                        placeholder={localize("Enter a new password")}
                        className="w-full min-h-2xl pl-md pr-3xl bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <button
                        id="toggle-new-password"
                        type="button"
                        aria-label={localize("Show new password")}
                        aria-pressed="false"
                        className="absolute right-0 top-0 bottom-0 min-w-2xl min-h-2xl inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface rounded-r-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span id="toggle-new-icon" className="material-symbols-outlined" aria-hidden="true">
                          visibility
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="confirm-password"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("Confirm new password")}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="confirm-password"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        aria-describedby="password-checklist confirm-error"
                        placeholder={localize("Re-enter your new password")}
                        className="w-full min-h-2xl pl-md pr-3xl bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <button
                        id="toggle-confirm-password"
                        type="button"
                        aria-label={localize("Show confirm password")}
                        aria-pressed="false"
                        className="absolute right-0 top-0 bottom-0 min-w-2xl min-h-2xl inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface rounded-r-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span
                          id="toggle-confirm-icon"
                          className="material-symbols-outlined"
                          aria-hidden="true"
                        >
                          visibility
                        </span>
                      </button>
                    </div>
                    <p
                      id="confirm-error"
                      role="alert"
                      hidden
                      className="font-body text-body-md text-critical flex items-center gap-xs"
                      data-design-text-token="body-md"
                    >
                      <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                        error
                      </span>
                      <span>{localize("The passwords don’t match.")}</span>
                    </p>
                  </div>
                  <ul
                    id="password-checklist"
                    className="bg-light-surface-ground border border-light-outline-variant rounded-sm px-md py-sm flex flex-col gap-xs"
                    aria-live="polite"
                  >
                    <li
                      id="rule-length"
                      className="flex items-center gap-xs font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      <span
                        id="rule-length-icon"
                        className="material-symbols-outlined text-body-md text-light-on-surface-variant shrink-0"
                        aria-hidden="true"
                      >
                        radio_button_unchecked
                      </span>
                      <span>{localize("8 to 16 characters long")}</span>
                    </li>
                    <li
                      id="rule-match"
                      className="flex items-center gap-xs font-body text-body-md text-light-on-surface-variant"
                      data-design-text-token="body-md"
                    >
                      <span
                        id="rule-match-icon"
                        className="material-symbols-outlined text-body-md text-light-on-surface-variant shrink-0"
                        aria-hidden="true"
                      >
                        radio_button_unchecked
                      </span>
                      <span>{localize("Both password entries match")}</span>
                    </li>
                  </ul>
                  <button
                    id="reset-submit"
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      {localize("Reset password")}
                    </span>
                  </button>
                </form>
              ))}
            </section>
            <section
              id="reset-success-panel"
              aria-labelledby="success-heading"
              hidden
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg"
            >
              <div className="flex items-start gap-md">
                <span
                  className="material-symbols-outlined text-light-primary shrink-0 mt-xs"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-xs">
                  <h2
                    id="success-heading"
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    {localize("Your password has changed")}
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-lg"
                  >
                    {localize("Use your new password the next time you sign in to AidNexus.")}
                  </p>
                </div>
              </div>
              <Link
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                to="/sign-in"
              >
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  {localize("Sign in")}
                </span>
              </Link>
            </section>
            {import.meta.env.DEV && !children && (
              <p
                className="font-body text-body-md text-light-on-surface-variant text-center"
                data-design-text-token="body-md"
              >
                {localize("Use a unique password for this account.")}
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
