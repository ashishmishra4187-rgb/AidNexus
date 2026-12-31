import { localize } from '../../display'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { setup } from './CreateAccountPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function CreateAccountPage({ children }: { children?: ReactNode }) {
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
            </div>
          </div>
        </header>
        <main className="flex-1 w-full flex flex-col items-center justify-start px-md py-lg lg:py-2xl">
          <div className="w-full max-w-[28rem] flex flex-col gap-md">
            <div>
              <Link
                className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                data-design-text-token="label-md"
                to="/welcome"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>{localize("Back")}</span>
              </Link>
            </div>
            <section
              id="create-account-card"
              aria-labelledby="create-heading"
              className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-lg"
            >
              <div className="flex flex-col gap-xs">
                <h1
                  id="create-heading"
                  className="font-headline text-headline-lg text-light-on-surface"
                  data-design-text-token="headline-lg"
                >
                  {localize("Create your account")}
                </h1>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  {localize("Choose how you want to use AidNexus.")}
                </p>
              </div>
              <div
                role="note"
                className="bg-light-surface-ground border border-light-outline-variant rounded-sm px-md py-sm flex items-start gap-sm"
              >
                <span
                  className="material-symbols-outlined text-light-primary shrink-0 mt-xs"
                  aria-hidden="true"
                >
                  info
                </span>
                <p
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  {localize("Citizen access starts immediately. Volunteers and providers can use citizen features while an administrator reviews their application.")}
                </p>
              </div>
              {children ?? (import.meta.env.DEV && (
                <form id="create-form" className="flex flex-col gap-md" noValidate>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="email"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("Email")}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-describedby="email-error"
                      placeholder="name@example.org"
                      className="w-full min-h-2xl px-md bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <p
                      id="email-error"
                      role="alert"
                      hidden
                      className="font-body text-body-md text-critical flex items-center gap-xs"
                      data-design-text-token="body-md"
                    >
                      <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                        error
                      </span>
                      <span>{localize("Enter a valid email address, such as name@example.org.")}</span>
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="password"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("Password")}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        aria-describedby="password-rules capslock-hint"
                        placeholder={localize("Create a password")}
                        className="w-full min-h-2xl pl-md pr-3xl bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <button
                        id="toggle-password"
                        type="button"
                        aria-label={localize("Show password")}
                        aria-pressed="false"
                        className="absolute right-0 top-0 bottom-0 min-w-2xl min-h-2xl inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface rounded-r-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        <span
                          id="toggle-password-icon"
                          className="material-symbols-outlined"
                          aria-hidden="true"
                        >
                          visibility
                        </span>
                      </button>
                    </div>
                    <p
                      id="capslock-hint"
                      role="status"
                      hidden
                      className="font-body text-body-md text-medium flex items-center gap-xs"
                      data-design-text-token="body-md"
                    >
                      <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                        keyboard_capslock
                      </span>
                      <span>{localize("Caps Lock is on.")}</span>
                    </p>
                    <ul id="password-rules" className="mt-xs flex flex-col gap-xs" aria-live="polite">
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
                        id="rule-spaces"
                        className="flex items-center gap-xs font-body text-body-md text-light-on-surface-variant"
                        data-design-text-token="body-md"
                      >
                        <span
                          id="rule-spaces-icon"
                          className="material-symbols-outlined text-body-md text-light-on-surface-variant shrink-0"
                          aria-hidden="true"
                        >
                          radio_button_unchecked
                        </span>
                        <span>{localize("No leading or trailing spaces")}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label
                      htmlFor="confirm-password"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {localize("Confirm password")}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="confirm-password"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        aria-describedby="confirm-error"
                        placeholder={localize("Re-enter your password")}
                        className="w-full min-h-2xl pl-md pr-3xl bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      />
                      <button
                        id="toggle-confirm"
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
                  <div
                    id="form-error"
                    role="alert"
                    aria-live="polite"
                    hidden
                    className="bg-critical-container border border-critical rounded-md px-md py-sm flex items-start gap-sm text-on-critical-container"
                  >
                    <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                      error
                    </span>
                    <div className="flex flex-col gap-xs">
                      <span className="font-body text-body-md" data-design-text-token="body-md">
                        {localize("We could not create this account right now. If you already registered, try signing in instead.")}
                      </span>
                      <Link
                        className="inline-flex items-center min-h-2xl font-label text-label-md text-on-critical-container underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        data-design-text-token="label-md"
                        to="/sign-in"
                      >
                        {localize("Go to Sign in")}
                      </Link>
                    </div>
                  </div>
                  <div className="sticky bottom-0 z-10 bg-light-surface pt-sm pb-xs sm:static sm:p-0">
                    <button
                      id="create-submit"
                      data-component-id="button-primary"
                      data-component-type="button"
                      data-component-variant="primary"
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span
                        id="create-submit-label"
                        className="font-label text-label-lg"
                        data-design-text-token="label-lg"
                      >
                        {localize("Create citizen account")}
                      </span>
                    </button>
                  </div>
                </form>
              ))}
              <div className="pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm">
                <p className="font-body text-body-md text-light-on-surface-variant flex flex-wrap items-center gap-xs">
                  <span data-design-text-token="body-md">{localize("Existing account?")}</span>
                  <Link
                    className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                    to="/sign-in"
                  >
                    {localize("Sign in")}
                  </Link>
                </p>
              </div>
            </section>
            <section
              id="success-panel"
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
                    {localize("Citizen account created")}
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-lg"
                  >
                    {localize("You can now request supplies and follow deliveries.")}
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
                  {localize("Continue to sign in")}
                </span>
              </Link>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
