"use client"
import { localize } from '../../display'


import { prefs, useAppearance } from '../../display'
// Adapted from Adjustable Glass Dashboard by @automateflows.
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { Bell, Layers, Moon, Settings2, Sun, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import FinanceViews, { type FinanceProps } from './finance-views'
import './glass.css'
export type { WorkspaceTransaction, WorkspaceGoal, WorkspaceCashFlowPoint, WorkspaceCashFlowPeriod, WorkspaceBalanceChange, WorkspaceAccount } from './finance-views'

gsap.registerPlugin(useGSAP)
export type GlassSettings = { blur: number; opacity: number; saturation: number; tint: string; edge: number }
export interface GlassWorkspaceProps extends FinanceProps {
  brand?: string
  userName?: string
  backgroundImage?: string
  glass?: Partial<GlassSettings>
  onGlassChange?: (settings: GlassSettings) => void
  theme?: 'system' | 'light' | 'dark'
  useHostTheme?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
  identity?: ReactNode
  leadingTools?: ReactNode
  actions?: ReactNode
  navigation?: ReactNode
  workspaceRole?: string
  pageKey?: string
  onNotifications?: () => void
}
const defaults = { blur: 22, opacity: .3, saturation: 1.2, tint: '#ffffff', edge: .6 }
const controls = [
  ['blur', 'Blur', 0, 40, 1],
  ['opacity', 'Opacity', .08, .9, .01],
  ['saturation', 'Saturation', .5, 2, .05],
  ['edge', 'Edge light', 0, 1, .05],
] as const
function normalize(input: Partial<GlassSettings>) {
  const result = { ...defaults }
  for (const [key,, min, max] of controls) {
    const n = input[key]
    if (typeof n === 'number' && Number.isFinite(n)) result[key] = Math.min(max, Math.max(min, n))
  }
  if (input.tint && /^#[a-f0-9]{6}$/i.test(input.tint)) result.tint = input.tint
  return result
}

export default function GlassWorkspace({
  brand = 'Workspace', userName, backgroundImage, glass = defaults, onGlassChange,
  theme = 'system', useHostTheme = true, className, style, children, identity, leadingTools, actions,
  navigation, workspaceRole, pageKey, onNotifications, ...finance
}: GlassWorkspaceProps) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const popover = useRef<HTMLElement>(null)
  const id = useId()
  const [custom, setMaterial] = useState<GlassSettings>()
  const material = custom ?? normalize(glass)
  const [selectedMode, setMode] = useState<'light' | 'dark'>()
  const appearance = useAppearance()
  const mode = workspaceRole ? appearance : selectedMode ?? theme
  const [open, setOpen] = useState<'settings' | 'alerts' | null>(null)
  const [view, setView] = useState('Overview')
  useEffect(() => {
    if (!open) return
    popover.current?.querySelector('button')?.focus()
    const outside = (e: PointerEvent) => {
      if (!popover.current?.contains(e.target as Node) && !trigger.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const panels = root.current?.querySelectorAll('.gw-main > .panel, .gw-reveal')
      if (panels?.length) gsap.fromTo(panels, { y: 10, opacity: .55 }, {
        y: 0, opacity: 1, duration: .4, stagger: .04, ease: 'power3.out', clearProps: 'transform,opacity'
      })
    })
    return () => mm.revert()
  }, { scope: root, dependencies: [pageKey, view], revertOnUpdate: true })
  function update(patch: Partial<GlassSettings>) {
    const next = normalize({ ...material, ...patch })
    setMaterial(next)
    onGlassChange?.(next)
  }
  function close() {
    setOpen(null)
    trigger.current?.focus()
  }
  const settings = open === 'settings'
  return (
    <div ref={root} data-workspace={workspaceRole} className={cn('gw-root', className)} data-theme={useHostTheme ? 'host' : mode}
      onKeyDown={e => { if (open && e.key === 'Escape') close() }}
      style={{
        '--gw-blur': material.blur + 'px', '--gw-opacity': material.opacity,
        '--gw-edge': material.edge, '--gw-tint': material.tint, '--gw-saturation': material.saturation, ...style
      } as CSSProperties}>
      {backgroundImage && <img className="gw-room" src={backgroundImage} alt="" onError={e => e.currentTarget.hidden = true} />}
      <div className="gw-workspace">
        <header className="gw-topbar gw-glass">
          {identity ?? <button className="gw-brand" onClick={() => setView('Overview')}><Layers />{brand}</button>}
          <div className="gw-tools">
            {import.meta.env.DEV && !workspaceRole && (
              <button ref={trigger} aria-label={localize("Adjust glass")} aria-controls={id} aria-expanded={settings}
                onClick={() => setOpen(settings ? null : 'settings')}><Settings2 size={18} /><span>{localize("Adjust glass")}</span></button>
            )}
            {leadingTools}
            {!useHostTheme && <button aria-label={localize("Toggle light and dark theme")} onClick={() =>
              workspaceRole ? prefs.setState({mode: mode==='dark'?'light':'dark'}) : setMode(mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'light' : 'dark')
            }>{mode === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>}
            <button aria-label={localize("Notifications")} onClick={() => {
              if (onNotifications) onNotifications()
              else setOpen(open === 'alerts' ? null : 'alerts')
            }}><Bell size={18}/></button>
            {userName && <span className="gw-avatar" title={userName}>{userName[0]?.toUpperCase()}</span>}
            {actions}
          </div>
          {open && <aside ref={popover} id={id} className="gw-pop" aria-label={settings ? localize("Glass appearance") : localize("Notifications")}>
            <div><strong>{settings ? localize("Glass appearance") : localize("Notifications")}</strong>
              <button aria-label={localize("Close")} onClick={close}><X size={18}/></button></div>
            {settings ? <>
              <div className="gw-preview gw-glass"><Layers size={20}/> {localize("Live material preview")}</div>
              <div>{Object.entries({
                Clear: { blur: 8, opacity: .12, saturation: 1.1, edge: .8 },
                Frosted: defaults, Solid: { blur: 32, opacity: .86, saturation: 1, edge: .35 }
              }).map(([name,preset]) => <button key={name} onClick={() => update(preset)}>{name}</button>)}</div>
              {controls.map(([key,label,min,max,step]) => <label key={key}>
                {label}<output>{key === 'blur' ? material[key] + ' px' : Math.round(material[key]*100) + '%'}</output>
                <input type="range" aria-label={label} min={min} max={max} step={step} value={material[key]}
                  onChange={e => update({ [key]: Number(e.target.value) })}/>
              </label>)}
              <label>{localize("Glass tint")}<input type="color" value={material.tint} onChange={e => update({ tint: e.target.value })}/></label>
              <button onClick={() => update(normalize(glass))}>{localize("Reset appearance")}</button>
            </> : <p>{localize("No new notifications.")}</p>}
          </aside>}
        </header>
        {children ? <div className="gw-stage">{navigation}<main className="gw-main gw-glass">{children}</main></div>
          : <FinanceViews {...finance} userName={userName} view={view} change={setView}/>}
      </div>
    </div>
  )
}
