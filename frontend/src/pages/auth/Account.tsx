import { localize } from '../../display'
import { useLabel } from '../../display'
import { Language } from '../../preferences'
import { lazy } from 'react'
const Create = lazy(() => import('./CreateAccountPage'))
const Forgot = lazy(() => import('./ForgotPasswordPage'))
const Reset = lazy(() => import('./ResetPasswordPage'))
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { auth, message, saveTicket } from '../../api/client'

export default function Account() {
  const translate = useLabel()
  const { pathname } = useLocation()
  const register = pathname === '/create-account'
  const forgot = pathname === '/forgot-password'
  const title = register ? 'Create account' : forgot ? 'Request reset code' : 'Reset password'
  const navigate = useNavigate()
  const action = useMutation({
    mutationFn: async (form: FormData) => {
      const email = String(form.get('email') ?? '').trim()
      const password = String(form.get('password') ?? '')
      if (!forgot && (password.length < 8 || password.length > 16))
        throw new Error('Use 8–16 characters for your password.')
      if (!forgot && password !== form.get('confirm'))
        throw new Error('Passwords must match.')
      if (register) return auth.post<{ticket?:string}>('/auth/register', {
        fullName: String(form.get('fullName')).trim(), email, password, requestedRole: form.get('requestedRole'),
      })
      else if (forgot) await auth.post('/auth/forgot-password', { email })
      else await auth.post('/auth/reset-password', { token: String(form.get('token')).trim(), password })
    },
    onSuccess: (response, form) => {
      const role = form.get('requestedRole')
      if (register && (role === 'PROVIDER' || role === 'VOLUNTEER')) {
        saveTicket(response?.data.ticket)
        navigate('/application-submitted', { replace:true, state:{role} })
        return
      }
      if (!forgot)
        navigate('/sign-in', {
          state: {
            notice: !register ? 'Password changed. Please sign in.'
              : 'Account created. Sign in to continue.',
          },
        })
    },
  })
  const Shell = register ? Create : forgot ? Forgot : Reset
  return (
    <Shell>
      <form
        className="live fields"
        onSubmit={(e) => {
          e.preventDefault()
          if (!action.isPending) action.mutate(new FormData(e.currentTarget))
        }}
      >
        <Language/>
        {register && (
          <label>
            {translate('Full name')}
            <input name="fullName" required pattern=".*\S.*" maxLength={120} autoComplete="name" />
          </label>
        )}
        {register || forgot ? (
          <label>
            {translate('Email')}
            <input name="email" type="email" required maxLength={254} autoComplete="email" />
          </label>
        ) : (
          <label>
            {translate('Reset code')}
            <input name="token" required maxLength={128} autoComplete="one-time-code" />
          </label>
        )}
        {register && (
          <label>
            {translate('Register as')}
            <select name="requestedRole" defaultValue="CITIZEN" required>
              <option value="CITIZEN">{translate('Citizen')}</option>
              <option value="VOLUNTEER">{translate('Volunteer')}</option>
              <option value="PROVIDER">{translate('Provider / NGO')}</option>
            </select>
          </label>
        )}
        {!forgot && (
          <>
            <label>
              {translate('Password (8–16 characters)')}
              <input
                name="password"
                type="password"
                required
                minLength={8}
                maxLength={16}
                autoComplete="new-password"
              />
            </label>
            <label>
              {translate('Confirm password')}
              <input name="confirm" type="password" required minLength={8} maxLength={16} autoComplete="new-password" />
            </label>
          </>
        )}
        {action.error && <p role="alert">{message(action.error)}</p>}
        {action.isSuccess && forgot && (
          <p role="status">{localize("If your account exists, check your email for a reset code.")}</p>
        )}
        <button disabled={action.isPending}>{translate(title)}</button>
        {forgot && <Link to="/reset-password">{localize("Enter reset code")}</Link>}
        {!register && <Link to="/sign-in">{localize("Back to sign in")}</Link>}
      </form>
    </Shell>
  )
}
