import { useId, useState } from 'react'
import { ArrowDownLeft, ArrowRight, Building2, ChartNoAxesCombined, Coffee, Download, Home, Plane, ShoppingBag, Target, Wallet } from 'lucide-react'

export type WorkspaceTransaction = { id: string; name: string; category: string; date: string; amount: number; status: 'Completed' | 'Pending' }
export type WorkspaceGoal = { id: string; name: string; saved: number; target: number; color?: string }
export type WorkspaceCashFlowPoint = { label: string; income: number; expenses: number }
export type WorkspaceCashFlowPeriod = { id: string; label: string; points: WorkspaceCashFlowPoint[]; description?: string }
export type WorkspaceAccount = { name: string; lastFour?: string }
export type WorkspaceBalanceChange = { percent: number; label: string }
export interface FinanceProps {
  balance?: number
  balanceChange?: WorkspaceBalanceChange
  account?: WorkspaceAccount
  periodLabel?: string
  cashFlowPeriods?: WorkspaceCashFlowPeriod[]
  initialPeriodId?: string
  footerNote?: string
  savingsNote?: string
  transactions?: WorkspaceTransaction[]
  goals?: WorkspaceGoal[]
  currency?: string
}
const tabs = { Overview: Home, Activity: Wallet, Savings: Target, Reports: ChartNoAxesCombined }
const icons = { Income: ArrowDownLeft, Dining: Coffee, Travel: Plane, Shopping: ShoppingBag }
function exportCsv(rows: WorkspaceTransaction[]) {
  const quote = (s: string) => '"' + (/^\s*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"','""') + '"'
  const csv = ['Name,Category,Date,Amount,Status', ...rows.map(t =>
    [quote(t.name), quote(t.category), quote(t.date), t.amount, quote(t.status)].join(','))].join('\r\n')
  const link = document.createElement('a')
  link.download = 'transactions.csv'
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

export default function FinanceViews({
  view, change, userName, balance = 0, balanceChange, account, periodLabel, cashFlowPeriods = [],
  initialPeriodId, footerNote, savingsNote, transactions = [], goals = [], currency = 'USD'
}: FinanceProps & { view: string; change: (v:string) => void; userName?: string }) {
  const [period, select] = useState(initialPeriodId)
  const [filter, search] = useState('')
  const id = useId()
  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: /^[a-z]{3}$/i.test(currency) ? currency : 'USD' }).format
  const current = cashFlowPeriods.find(p => p.id === period) ?? cashFlowPeriods[0]
  const points = current?.points ?? []
  const max = Math.max(1,...points.flatMap(p => [p.income,p.expenses]))
  const income = points.reduce((n,p) => n + p.income,0)
  const expenses = points.reduce((n,p) => n + p.expenses,0)
  const line = (key: 'income'|'expenses') => points.map((p,i) =>
    (points.length === 1 ? 300 : i*600/(points.length-1)) + ',' + (180 - 160*p[key]/max)).join(' ')
  const rows = transactions.filter(t => (t.name+' '+t.category).toLowerCase().includes(filter.toLowerCase()))
  const overview = view === 'Overview'
  const nav = (rail: boolean) => <nav aria-label={rail ? 'Quick navigation' : 'Workspace views'} className={rail ? 'gw-rail gw-glass' : 'gw-dock gw-glass'}>
    {Object.entries(tabs).map(([title,Icon],i) => <button key={title} aria-label={title} title={title} aria-current={title === view ? 'page' : undefined}
      onClick={() => change(title)} onKeyDown={e => {
        const next = ({ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3} as Record<string,number>)[e.key]
        if (next === undefined) return
        e.preventDefault()
        change(Object.keys(tabs)[next])
        e.currentTarget.parentElement?.querySelectorAll('button')[next].focus()
      }}><Icon size={17}/><span>{title}</span></button>)}
  </nav>
  const chart = <section className="panel gw-reveal">
    <div className="gw-row"><h2>{overview ? 'Cash flow' : 'Income & expenses'}</h2>
      <div>{cashFlowPeriods.map(p => <button key={p.id} aria-pressed={current === p} onClick={() => select(p.id)}>{p.label}</button>)}</div>
    </div>
    {points.length ? <>
      <div className="gw-row"><div>Money in<strong>{fmt(income)}</strong></div><div>Money out<strong>{fmt(expenses)}</strong></div></div>
      <svg viewBox="0 0 600 185" preserveAspectRatio="none" role="img" aria-label={'Cash flow '+current.label}>
        <desc>{points.map(p => p.label+' '+fmt(p.income)+' in, '+fmt(p.expenses)+' out').join('. ')}</desc>
        <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="var(--gw-accent)" stopOpacity=".25"/><stop offset="1" stopColor="var(--gw-accent)" stopOpacity="0"/></linearGradient></defs>
        {[20,100,180].map(y => <path key={y} d={'M0 '+y+'H600'} stroke="currentColor" strokeDasharray="3 5" opacity=".15"/>)}
        <polygon points={'0,185 '+line('income')+' 600,185'} fill={'url(#'+id+')'}/>
        <polyline points={line('income')} stroke="var(--gw-accent)" fill="none" strokeWidth="3"/>
        <polyline points={line('expenses')} stroke="currentColor" opacity=".5" fill="none" strokeWidth="2"/>
      </svg>
      <div className="gw-row">{points.filter((_,i) => i % Math.ceil(points.length/5) === 0 || i === points.length-1).map(p => <small key={p.label}>{p.label}</small>)}</div>
      {!overview && current.description}
    </> : 'No cash-flow data yet'}
  </section>
  const activity = <section className="panel gw-reveal">
    <div className="gw-row"><h2>{overview ? 'Recent activity' : 'Transactions'}</h2>
      {overview ? <button onClick={() => change('Activity')}>View all <ArrowRight size={15}/></button>
      : <input type="search" aria-label="Search transactions" placeholder="Search transactions" value={filter} onChange={e => search(e.target.value)}/>}</div>
    {rows.slice(0,overview ? 4 : undefined).map(t => {
      const Icon = icons[t.category as keyof typeof icons] ?? Building2
      return <div className="gw-entry" key={t.id}><Icon size={18}/><div>{t.name}<small>{t.category} · {t.date}</small></div><small>{t.status}</small><b>{fmt(t.amount)}</b></div>
    })}
    {!rows.length && (filter ? <button onClick={() => search('')}>No matching transactions. Clear search</button> : 'No transactions yet')}
  </section>
  const savings = <section className="panel gw-reveal"><h2>Savings goals</h2>
    {goals.map(g => <div key={g.id}><div className="gw-row"><b>{g.name}</b>{fmt(g.saved)} of {fmt(g.target)}</div>
      <progress aria-label={g.name} max={Math.max(1,g.target)} value={g.saved} style={{accentColor:g.color}}/></div>)}
    {!goals.length && 'No savings goals yet.'}
  </section>
  const categories = new Map<string,number>()
  for (const t of transactions) if (t.amount < 0) categories.set(t.category,(categories.get(t.category) ?? 0)-t.amount)
  return <div className="gw-stage gw-finance">{nav(true)}
    <main className="gw-main gw-glass">
      <div className="gw-row"><div>{overview && userName ? 'Welcome back, '+userName+'.' : 'Your personal workspace'}<h1>{view}</h1></div>
        {view === 'Activity' || view === 'Reports' ? <button onClick={() => exportCsv(rows)}><Download size={16}/>Export CSV</button> : periodLabel}</div>
      {overview && <>
        <div className="gw-pair"><section className="panel gw-reveal"><h2>Available balance</h2><strong>{fmt(balance)}</strong>
          {balanceChange && <p>{balanceChange.percent}% {balanceChange.label}</p>}
          {account && <button onClick={() => change('Activity')}>{account.name} {account.lastFour && '•••• '+account.lastFour.slice(-4)} <ArrowRight size={16}/></button>}
        </section>{chart}</div>
        <div className="gw-pair">{activity}{savings}</div>
      </>}
      {view === 'Activity' && activity}
      {view === 'Savings' && <><h2>Total saved {fmt(goals.reduce((n,g) => n+g.saved,0))}</h2>{savings}{savingsNote}</>}
      {view === 'Reports' && <><h2>Net cash flow {fmt(income-expenses)}</h2><div className="gw-pair">{chart}<section className="panel gw-reveal">
        <h2>Where it goes</h2>{Array.from(categories,([name,total]) => <div key={name} className="gw-row">{name}<b>{fmt(total)}</b></div>)}
      </section></div></>}
      <small>{footerNote}</small>{nav(false)}
    </main>
  </div>
}
