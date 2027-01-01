import { SecurityPanel } from './SecurityPanel'
import { registrationLabel, visibleOrganizations, type Org } from '../hooks/organizations'
import { ReviewEstimate } from './auth/Approval'
import { localize } from '../display'
import { useLabel } from '../display'
import { Display, Language } from '../preferences'
import GlassWorkspace from '@/components/ui/adjustable-glass-dashboard'
import { Study, Timeline, OperationsMap } from './Insights'
import { useQuery } from '@tanstack/react-query'
import { api, useSession } from '../api/client'
import { Action } from '../components/common/Live'
import { Offline, QueueStatus } from './Offline'
import { Closures, Audit } from './Operations'
import { useUpdates } from '../hooks/useUpdates'
import { Link, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { homes, logout, queries, type Role } from '../api/client'
import { uniqueUsers } from '../hooks/uniqueUsers'
import { Catalog, Fleet, Inventory, Organizations, Users, type User } from './Inventory'
import { Dashboard, Notifications, Shelters, Forecast, Shortages } from './Reports'
import { Allocations, Deliveries, AssignTasksLink } from './Deliveries'
import Requests from './Requests'
import LiveRequest from './citizen/LiveRequest'
import {
  LogOut,
  RefreshCw,
  House,
  Package,
  Users as UsersIcon,
  ClipboardList,
  Truck,
  ChartColumn,
  Bell,
  Settings,
  CloudOff,
  Route,
  ShieldCheck,
  MapPinned,
  Boxes,
  Building2,
  Activity,
  History,
  NotebookPen,
} from 'lucide-react'
import type { ReactNode } from 'react'

function menuIcon(path: string) {
  if (path.includes('notification')) return Bell
  if (path.includes('offline')) return CloudOff
  if (/(citizen-home|command-center|provider-overview|my-assignments)/.test(path)) return House
  if (/(warehouse|organization|shelter)/.test(path)) return Building2
  if (/(users|volunteer)/.test(path)) return UsersIcon
  if (/(delivery|deliveries|fleet)/.test(path)) return Truck
  if (/(request-assistance|draft)/.test(path)) return NotebookPen
  if (/(request|review|checklist)/.test(path)) return ClipboardList
  if (/(stock|resource)/.test(path)) return Boxes
  if (/(comparison|forecast|scenario|analytics)/.test(path)) return ChartColumn
  if (/(audit|timeline)/.test(path)) return History
  if (path.includes('connection')) return Activity
  if (path.includes('map')) return MapPinned
  if (/(trip|road)/.test(path)) return Route
  if (path.includes('verification')) return ShieldCheck
  if (path.includes('home-dashboard')) return Settings
  return Package
}
type Entry = [string, string, ReactNode]
// Secondary routes remain available through their parent page or an existing shortcut.
const sections: Record<Role, Record<string, string[]>> = {
  CITIZEN: {
    '/citizen-home': ['/my-requests', '/request-timeline'],
    '/confirm-receipt': [],
    '/shelter-finder': [],
  },
  PROVIDER: {
    '/provider-overview': ['/register-organization', '/warehouses'],
    '/stock-ledger': [],
    '/fleet': [],
    '/allocation-inbox': ['/outgoing-deliveries'],
  },
  ADMIN: {
    '/command-center': ['/shelter-capacity', '/demand-forecast', '/shortages-and-analytics', '/audit-history'],
    '/review-queue': ['/request-review', '/matching-workspace'],
    '/users-and-permissions': [],
    '/organization-verification': [],
    '/stock-ledger': ['/resource-catalog'],
    '/allocation-decisions': ['/assign-delivery'],
    '/delivery-monitor': ['/operations-map', '/road-closures'],
  },
  VOLUNTEER: { '/my-assignments': [], '/my-requests': [] },
}

function menu(role: Role, organizationCount: number): Entry[] {
  const admin = role === 'ADMIN'
  const pages: Entry[] = []
  if (admin)
    pages.push(
      ['/command-center', 'Command center', <Dashboard key="/command-center" />],
      ['/review-queue', 'Review requests', <Requests key="/review-queue" admin />],
      ['/resource-catalog', 'Resource catalogue', <Catalog key="/resource-catalog" />],
      ['/users-and-permissions', 'Users and roles', <Users key="/users-and-permissions" />],
      [
        '/organization-verification',
        'Verify organizations',
        <Organizations key="/organization-verification" admin />,
      ],
      ['/stock-ledger', 'Inventory', <Inventory key="/stock-ledger" admin />],
      ['/allocation-decisions', 'Allocations', <Allocations key="/allocation-decisions" role={role} />],
      ['/delivery-monitor', 'Deliveries', <Deliveries key="/delivery-monitor" admin />],
      ['/demand-forecast', 'Forecast', <Forecast key="/demand-forecast" />],
      ['/shortages-and-analytics', 'Shortages', <Shortages key="/shortages-and-analytics" />],
      ['/shelter-capacity', 'Shelters', <Shelters key="/shelter-capacity" admin />],
    )
  if (admin)
    pages.push(
      ['/road-closures', 'Road closures', <Closures key="roads" />],
      ['/audit-history', 'Audit history', <Audit key="audit" />],
    )
  if (role === 'CITIZEN')
    pages.push(
      ['/citizen-home', 'My requests', <Requests key="/citizen-home" admin={false} home />],
      ['/request-assistance', 'Request assistance', <LiveRequest key="/request-assistance" />],
      ['/confirm-receipt', 'Deliveries', <Allocations key="/confirm-receipt" role={role} />],
      ['/shelter-finder', 'Shelters', <Shelters key="/shelter-finder" admin={false} />],
    )
  if (role === 'PROVIDER')
    pages.push(
      ['/provider-overview', 'Organizations', <Organizations key="/provider-overview" admin={false} />],
      ['/stock-ledger', 'Inventory', <Inventory key="/stock-ledger" admin={false} />],
      ['/fleet', 'Vehicles', <Fleet key="/fleet" />],
      ['/allocation-inbox', 'Allocations', <Allocations key="/allocation-inbox" role={role} />],
    )
  if (role === 'VOLUNTEER')
    pages.push(
      ['/my-assignments', 'My assignments', <Deliveries key="/my-assignments" admin={false} />],
      ['/field-request-draft', 'Request assistance', <LiveRequest key="/field-request-draft" />],
      ['/my-requests', 'Field requests', <Requests key="/my-requests" admin={false} />],
    )
  pages.push(['/notifications', 'Notifications', <Notifications key="/notifications" />])
  if (admin)
    pages.push(
      ['/operations-map', 'Operations map', <OperationsMap key="operations" />],
      ['/scenario-launcher', 'Plan demand', <Study key="scenario" />],
      ['/algorithm-comparison', 'Model comparison', <Study key="models" compare />],
      ['/request-review', 'Pending review', <Requests key="review" admin filter="REQUESTED" />],
      ['/matching-workspace', 'Matching workspace', <Requests key="match" admin filter="VERIFIED" />],
      ['/assign-delivery', 'Assign delivery', <Allocations key="assign" role={role} view="assign" />],
    )
  if (role === 'PROVIDER')
    pages.push(
      ['/warehouses', 'Warehouses', <Organizations key="sites" admin={false} view="sites" />],
      [
        '/register-organization',
        registrationLabel(organizationCount),
        <Organizations key="register" admin={false} view="register" />,
      ],
      ['/receive-stock', 'Receive stock', <Inventory key="receive" admin={false} receiveOnly />],
      [
        '/outgoing-deliveries',
        'Outgoing deliveries',
        <Allocations key="outgoing" role={role} view="outgoing" />,
      ],
    )
  if (role === 'CITIZEN')
    pages.push(
      ['/my-requests', 'Request history', <Requests key="history" admin={false} />],
      ['/request-timeline', 'Request timeline', <Timeline key="timeline" />],
    )
  if (role === 'VOLUNTEER')
    pages.push(
      ['/pickup-checklist', 'Pickup checklist', <Deliveries key="pickup" admin={false} view="pickup" />],
      ['/active-trip', 'Active trip', <Deliveries key="trip" admin={false} view="active" />],
      ['/record-delivery', 'Record delivery', <Deliveries key="record" admin={false} view="record" />],
    )
  pages.push(
    ['/home-dashboard', 'Account', <Profile key="account" />],
    ['/access-and-connection-errors', 'Connection', <Connection key="connection" />],
  )
  return pages
}
function Profile() {
  const user = useSession(s => s.user)
  const profile = useQuery({ queryKey: ['profile'], queryFn: async () => (await api.get<User>('/me')).data })
  if (!user) return null
  return (
    <section className="panel">
      <h2>{user.full_name || localize("Add your name")}</h2>
      <p>{user.email} · {localize(user.user_role)}</p>
      <Action label={localize("Save name")} run={async form => {
        const { data } = await api.put<User>('/me/name', { fullName: String(form.get('fullName')).trim() })
        if (useSession.getState().user?.id === data.id && data.full_name)
          useSession.setState({ user: { ...user, full_name: data.full_name } })
      }}>
        <label>
          {localize("Full name")}
          <input name="fullName" required pattern=".*\S.*" maxLength={120} autoComplete="name" defaultValue={user.full_name ?? ''} />
        </label>
      </Action>
      <small>{user.id}</small>
      {profile.data?.application_status ? (
        <div>
          <h2>{profile.data.requested_role === 'PROVIDER' ? localize("Provider / NGO") : localize("Volunteer")} {localize("application")}</h2>
          {profile.data.application_status === 'PENDING' && <ReviewEstimate/>}
          <p>{profile.data.application_status === 'PENDING'
            ? localize("Pending administrator review. Sign in again after approval to access your new workspace.")
            : profile.data.application_status === 'REJECTED'
              ? localize("Application rejected. Your citizen access is unchanged.")
              : localize("Application approved.")}</p>
        </div>
      ) : profile.data?.user_role === 'CITIZEN' && (
        <Action label={localize("Submit application")} confirm={localize("Submit this role for administrator review?")}
          run={form => api.post('/me/application', null, { params: { role: form.get('role') } })}>
          <label>{localize("Apply for a role")}
            <select name="role" required defaultValue="">
              <option value="">{localize("Choose a role")}</option>
              <option value="VOLUNTEER">{localize("Volunteer")}</option>
              <option value="PROVIDER">{localize("Provider / NGO")}</option>
            </select>
          </label>
        </Action>
      )}
      <Link to="/notifications">{localize("View notifications")}</Link>
    </section>
  )
}
function Connection() {
  const check = useQuery({
    queryKey: ['connection'],
    networkMode: 'always',
    queryFn: () => api.get('/me').then((r) => r.status),
  })
  return (
    <section className="panel">
      <h2>
        {check.isFetching
          ? localize("Checking connection?")
          : check.isError
            ? localize("Connection failed")
            : localize("Backend connected")}
      </h2>
      <p>
        {localize("If access is denied, check your account role. Unsent changes can be reviewed in the offline queue.")}
      </p>
      <button onClick={() => check.refetch()}>{localize("Check again")}</button>
    </section>
  )
}
function RefreshButton() {
  const translate = useLabel()
  const { mutate, isPending, isError } = useMutation({
    networkMode: 'always',
    mutationFn: async () => {
      if (!navigator.onLine) throw new Error('Offline')
      await queries.invalidateQueries({ refetchType: 'active' }, { throwOnError: true })
    },
  })
  return (
    <div className="grid justify-items-end gap-xs">
      <button type="button" className="secondary whitespace-nowrap" disabled={isPending} onClick={() => mutate()}>
        <RefreshCw size={16} className={isPending ? 'motion-safe:animate-spin' : undefined} />
        {translate('Refresh')}
      </button>
      {isError && <small role="alert">{localize("Refresh failed. Check your connection and try again.")}</small>}
    </div>
  )
}
function useWorkspaceCounts(role: Role) {
  const admin = role === 'ADMIN'
  const options = { enabled:admin, refetchInterval:30000 }
  const users = useQuery({...options, queryKey:['/users'], queryFn:async()=> (await api.get<User[]>('/users')).data})
  const requests = useQuery({...options, queryKey:['/requests'], queryFn:async()=> (await api.get<{status:string}[]>('/requests')).data})
  const organizations = useQuery({...options, enabled: admin || role === 'PROVIDER', refetchInterval: admin ? 30000 : false, queryKey:['/organizations'], queryFn:async()=> (await api.get<Org[]>('/organizations')).data})
  const counts:Record<string,number> = {
    '/users-and-permissions': uniqueUsers(users.data ?? []).filter(u=>u.application_status==='PENDING').length,
    '/review-queue': requests.data?.filter(r=>r.status==='REQUESTED').length ?? 0,
    '/organization-verification': visibleOrganizations(organizations.data ?? []).filter(o=>!o.verified).length,
  }
  return {counts, organizationCount: organizations.data?.length ?? 0}
}


export default function Workspace({ user }: { user: User }) {
  const label = useLabel()
  const {counts, organizationCount} = useWorkspaceCounts(user.user_role)
  useUpdates()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const pages = menu(user.user_role, organizationCount)
  pages.push(['/offline-queue', 'Offline queue', <Offline key="offline" owner={user.id} />])
  const groups: Record<string, string[]> = {
    ...sections[user.user_role],
    '/notifications': [],
    '/home-dashboard': ['/access-and-connection-errors', '/offline-queue'],
  }
  const sidebarPages = pages.filter(([path]) => Object.hasOwn(groups, path))
  const home = homes[user.user_role]
  const wizard = ['/choose-location', '/review-and-submit'].includes(pathname)
  const current = wizard
    ? user.user_role === 'VOLUNTEER'
      ? '/field-request-draft'
      : '/request-assistance'
    : pathname
  const related = current === '/demand-forecast'
    ? ['/scenario-launcher', '/algorithm-comparison']
    : groups[current] ?? []
  const page = pages.find(([path]) => path === current)
  const exit = useMutation({ mutationFn: logout, networkMode: 'always' })
  if (pathname === '/request-assistance' && user.user_role === 'VOLUNTEER')
    return <Navigate replace to="/field-request-draft" />
  if (!page) return <Navigate replace to={home} />
  return (
    <GlassWorkspace workspaceRole={user.user_role} className="live" useHostTheme={false} theme="light" pageKey={pathname}
      leadingTools={<Language/>} backgroundImage="/relief-landscape.jpg"
      onNotifications={() => navigate('/notifications')}
      identity={<Link to={home} className="gw-brand"><img src="/aidnexus.svg" alt="" width="38" height="38" className="shrink-0" />AidNexus</Link>}
      actions={<>
        <Link className="gw-account-link" to="/home-dashboard" title={label('Account')}>
          <span className="gw-avatar" aria-hidden="true">{(user.full_name || user.user_role)[0]?.toUpperCase()}</span>
          <span className="gw-user">
            <span>{user.full_name || localize("Add your name")}</span>
            <small>{localize(user.user_role)}</small>
          </span>
        </Link>
        <QueueStatus owner={user.id} />
        <SecurityPanel signedOut={() => exit.mutate()} />
        <button className="gw-signout" aria-label={localize("Sign out")} disabled={exit.isPending} onClick={() => exit.mutate()}>
          <LogOut size={17} /><span>{label('Sign out')}</span>
        </button>
      </>}
      navigation={
        <nav
          aria-label={localize("Workspace")}
          className="min-w-0 flex gap-xs overflow-x-auto md:flex-col md:sticky md:top-md md:self-start md:max-h-[94vh] md:overflow-y-auto"
        >
          {sidebarPages.map(([path, title]) => {
            const Icon = menuIcon(path)
            return (
              <NavLink
                className="shrink-0 px-md py-sm rounded-sm text-label-md aria-[current=page]:bg-light-primary-container"
                aria-description={counts[path] ? counts[path]+' '+localize('pending') : undefined}
                key={path}
                to={path}
              >
                <Icon size={18} className="mr-sm shrink-0" aria-hidden="true" />
                <span className="nav-label">{label(title)}</span>
                {user.user_role==='ADMIN' && counts[path]>0 && <span className="admin-count" data-count={counts[path]} aria-hidden="true">{counts[path]}</span>}
              </NavLink>
            )
          })}
        </nav>
      }
    >
      <div className="flex items-center gap-sm justify-between">
        <h1 className="text-headline-lg">
          {label(pathname === '/citizen-home'
            ? 'What do you need today?'
            : wizard
              ? pathname === '/choose-location'
                ? localize("Choose location")
                : 'Review and submit'
              : page[1])}
        </h1>
        <RefreshButton key={pathname} />
      </div>
      {state?.notice && <p role="status">{localize(state.notice)}</p>}
      {related.length > 0 && (
        <div className="flex flex-wrap gap-sm" data-related>
          {pathname === '/command-center' && <AssignTasksLink />}
          {pages.filter(([path]) => related.includes(path) &&
            (path !== '/register-organization' || organizationCount > 0)
          ).map(([path, title]) => {
            const Icon = menuIcon(path)
            return (
              <Link key={path} to={path} className="primary secondary">
                <Icon size={16} aria-hidden="true" />{label(title)}
              </Link>
            )
          })}
        </div>
      )}
      {page[2]}
      {pathname === '/home-dashboard' && <Display/>}
    </GlassWorkspace>
  )
}
