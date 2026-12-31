import { localize } from '../../display'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { setup } from './ForgotPasswordPage.demo.js'
import { useDemo } from '../../hooks/useDemo'
export default function ForgotPasswordPage({ children }: { children?: ReactNode }) {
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
        <main className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12">
          <section
            aria-labelledby="recovery-heading"
            className="lg:col-span-6 bg-light-surface flex items-start lg:items-center justify-center px-md pt-xl pb-xl lg:px-xl"
          >
            <div className="w-full max-w-[24rem] flex flex-col gap-lg">
              <div id="recovery-request-panel" className="flex flex-col gap-lg">
                <div>
                  <Link
                    className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                    to="/sign-in"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>{localize("Back to sign in")}</span>
                  </Link>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="inline-flex items-center justify-center w-2xl h-2xl rounded-md bg-light-primary-container border border-light-outline-variant text-light-primary">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      mail
                    </span>
                  </div>
                  <h1
                    id="recovery-heading"
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    {localize("Reset your password")}
                  </h1>
                  <p
                    className="font-body text-body-lg text-light-on-surface text-pretty"
                    data-design-text-token="body-lg"
                  >
                    {localize("Enter the email you used to join AidNexus.")}
                  </p>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-md"
                  >
                    {localize("You will receive a one-time reset code if an account matches that address.")}
                  </p>
                </div>
                {children ?? (import.meta.env.DEV && (
                  <form id="recovery-form" className="flex flex-col gap-md" noValidate>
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
                    <div
                      id="offline-alert"
                      role="alert"
                      hidden
                      className="bg-medium-container border border-medium rounded-md px-md py-sm flex items-start gap-sm text-on-medium-container"
                    >
                      <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                        wifi_off
                      </span>
                      <span className="font-body text-body-md" data-design-text-token="body-md">
                        {localize("You appear to be offline. Reconnect to send reset instructions.")}
                      </span>
                    </div>
                    <button
                      id="recovery-submit"
                      data-component-id="button-primary"
                      data-component-type="button"
                      data-component-variant="primary"
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span
                        id="recovery-submit-label"
                        className="font-label text-label-lg"
                        data-design-text-token="label-lg"
                      >
                        {localize("Send reset instructions")}
                      </span>
                    </button>
                  </form>
                ))}
              </div>
              <div id="recovery-sent-panel" hidden className="flex flex-col gap-lg">
                <div className="flex flex-col gap-sm">
                  <div className="inline-flex items-center justify-center w-2xl h-2xl rounded-md bg-light-primary-container border border-light-outline-variant text-light-primary">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#006F66" strokeWidth="1.75" />
                      <path
                        d="M4 7L12 13L20 7"
                        stroke="#006F66"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h2
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    {localize("If an account exists, check your email.")}
                  </h2>
                  <p
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                    data-design-text-token="body-lg"
                  >
                    {localize("Instructions were requested for")}{' '}
                    <strong id="submitted-email" className="font-label text-label-lg text-light-on-surface">
                      name@example.org
                    </strong>
                    .
                  </p>
                </div>
                <div className="flex flex-col gap-sm">
                  <Link
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    to="/reset-password"
                  >
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">
                      {localize("Enter reset code")}
                    </span>
                  </Link>
                  <div className="grid grid-cols-2 gap-sm">
                    <button
                      id="change-email-btn"
                      type="button"
                      className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      data-design-text-token="label-md"
                    >
                      {localize("Change email")}
                    </button>
                    <button
                      id="resend-btn"
                      type="button"
                      className="inline-flex items-center justify-center min-h-2xl px-md bg-light-surface text-light-on-surface rounded-md border border-light-outline-variant hover:bg-light-surface-ground disabled:opacity-60 disabled:cursor-not-allowed font-label text-label-md tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                      data-design-text-token="label-md"
                    >
                      {localize("Resend")}
                    </button>
                  </div>
                </div>
                <div className="pt-md border-t border-light-outline-variant">
                  <Link
                    className="inline-flex items-center gap-xs min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    data-design-text-token="label-md"
                    to="/sign-in"
                  >
                    {localize("Back to sign in")}
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <aside aria-hidden="true" className="signin-photo hidden lg:block lg:col-span-6" />
        </main>
      </div>
    </div>
  )
}
