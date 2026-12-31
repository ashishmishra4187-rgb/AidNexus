import { localize } from '../../display'
import { useLabel } from '../../display'
import { Language } from '../../preferences'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { signIn, message } from '../../api/client'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function SignInPage({ demo: preview = true }: { demo?: boolean }) {
  const translate = useLabel()
  const demo = import.meta.env.DEV && preview
  const [visible, setVisible] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const navigate = useNavigate()
  const { state } = useLocation()
  const login = useMutation({
    mutationFn: (form: FormData) => signIn(String(form.get('email')).trim(), String(form.get('password'))),
    onSuccess: (path) => navigate(path, { replace: true }),
  })
  return (
    <div className="bg-light-surface-ground text-light-on-surface font-body antialiased">
      <div className="auth-glass signin-shell min-h-screen flex flex-col bg-light-surface-ground">
        <header className="w-full bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-md lg:px-xl h-header-h flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm">
              <Link
                className="inline-flex items-center gap-sm min-h-2xl pr-sm rounded-md text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label={localize("Back to AidNexus Welcome")}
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
            aria-labelledby="signin-heading"
            className="lg:col-span-6 bg-light-surface flex items-center justify-center px-md py-xl lg:px-xl"
          >
            <div className="w-full max-w-[24rem] flex flex-col gap-lg">
              <div className="flex items-center gap-sm">
                <svg
                  width="28"
                  height="28"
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
                  className="font-label text-label-md text-light-on-surface-variant"
                  data-design-text-token="label-md"
                >
                  {localize("Relief coordination")}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <Language/>
                <h1
                  id="signin-heading"
                  className="font-headline text-headline-lg text-light-on-surface"
                  data-design-text-token="headline-lg"
                >
                  {translate('Welcome back')}
                </h1>
                <p
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  {localize("Sign in to check your request, find shelters, or open your coordination workspace.")}
                </p>
              </div>
              {demo ? (
                <p>{localize("Demo only. Use fictional details.")}</p>
              ) : (
                state?.notice && <p role="status">{localize(state.notice)}</p>
              )}
              <form autoComplete="off"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!event.currentTarget.checkValidity()) {
                    setInvalid(true)
                    return
                  }
                  setInvalid(false)
                  if (demo) navigate('/citizen-home')
                  else login.mutate(new FormData(event.currentTarget))
                }}
                id="signin-form"
                className="flex flex-col gap-md"
                noValidate
              >
                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="email"
                    className="font-label text-label-md text-light-on-surface"
                    data-design-text-token="label-md"
                  >
                    {translate('Email')}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="off"
                    required
                    placeholder="name@example.org"
                    className="w-full min-h-2xl px-md bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <label
                      htmlFor="password"
                      className="font-label text-label-md text-light-on-surface"
                      data-design-text-token="label-md"
                    >
                      {translate('Password')}
                    </label>
                    <Link
                      className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      data-design-text-token="label-md"
                      to="/forgot-password"
                    >
                      {translate('Forgot password')}
                    </Link>
                  </div>
                  <div className="relative flex items-center">
                    <input
                      id="password"
                      name="password"
                      type={visible ? 'text' : 'password'}
                      autoComplete="off"
                      required
                      placeholder={localize("Enter your password")}
                      className="w-full min-h-2xl pl-md pr-3xl bg-light-surface text-light-on-surface font-body text-body-lg border border-light-outline-variant rounded-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    />
                    <button
                      id="toggle-password"
                      type="button"
                      onClick={() => setVisible(!visible)}
                      aria-label={visible ? localize("Hide password") : localize("Show password")}
                      aria-pressed={visible}
                      className="absolute right-0 top-0 bottom-0 min-w-2xl min-h-2xl inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface rounded-r-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      {visible ? <EyeOff size={21} aria-hidden="true" /> : <Eye size={21} aria-hidden="true" />}
                    </button>
                  </div>
                </div>
                <div
                  id="signin-error"
                  role="alert"
                  aria-live="polite"
                  hidden={!invalid && !login.error}
                  className="bg-critical-container border border-critical rounded-md px-md py-sm flex items-start gap-sm text-on-critical-container"
                >
                  <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                    error
                  </span>
                  <span
                    id="signin-error-text"
                    className="font-body text-body-md"
                    data-design-text-token="body-md"
                  >
                    {invalid ? localize("Enter a valid email and password.") : login.error ? message(login.error) : ''}
                  </span>
                </div>
                <button
                  disabled={login.isPending}
                  id="signin-submit"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm bg-light-primary text-light-on-primary rounded-md border border-light-primary hover:opacity-90 active:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    id="signin-submit-label"
                    className="font-label text-label-lg"
                    data-design-text-token="label-lg"
                  >
                    {translate('Sign in')}
                  </span>
                </button>
              </form>
              <p className="font-body text-body-md text-light-on-surface-variant flex flex-wrap items-center gap-xs pt-sm border-t border-light-outline-variant">
                <span data-design-text-token="body-md">{localize("New to AidNexus?")}</span>
                <Link
                  className="inline-flex items-center min-h-2xl px-xs font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  data-design-text-token="label-md"
                  to="/create-account"
                >
                  {translate('Create account')}
                </Link>
              </p>
            </div>
          </section>
          <aside aria-hidden="true" className="signin-photo hidden lg:block lg:col-span-6" />
        </main>
      </div>
    </div>
  )
}
