import { useId, useRef } from 'react'
import { Check, Globe2 } from 'lucide-react'
import { localize } from './display'
import { prefs } from './display'
export function Language(){
  const hindi=prefs(s=>s.hindi)
  const title = hindi ? 'भाषा चुनें' : 'Choose language'
  const id = useId()
  const menu = useRef<HTMLSpanElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  return <span className="aid-language">
    <button ref={trigger} type="button" className="language-trigger" aria-label={title} popoverTarget={id}
      onClick={event=>{
        const rect = event.currentTarget.getBoundingClientRect()
        if (!menu.current) return
        menu.current.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 152))+'px'
        menu.current.style.top = (rect.bottom + 106 < window.innerHeight ? rect.bottom + 6 : rect.top - 104)+'px'
      }}>
      <Globe2 size={20} aria-hidden="true" />
    </button>
    <span id={id} ref={menu} popover="auto" className="language-options" role="group" aria-label={title}>
      {(['en','hi'] as const).map(code=>{
        const active = hindi === (code==='hi')
        return <button type="button" key={code} lang={code} aria-pressed={active}
          onClick={()=>{
            menu.current?.hidePopover()
            trigger.current?.focus()
            prefs.setState({hindi:code==='hi'})
          }}>
          {code==='hi'?'हिन्दी':'English'}
          {active && <Check size={15} aria-hidden="true"/>}
        </button>
      })}
    </span>
  </span>
}
export function Display(){
  const {mode,start,end}=prefs()
  return <section className="panel">
    <h2>{localize("Display")}</h2>
    <label>{localize("Theme")}
      <select aria-label={localize("Theme")} value={mode} onChange={e=>prefs.setState({mode:e.target.value as typeof mode})}>
        <option value="light">{localize("Light")}</option><option value="dark">{localize("Dark")}</option><option value="scheduled">{localize("Schedule dark mode")}</option>
      </select>
    </label>
    {mode==='scheduled' && <>
      <label>{localize("Dark from")}<input type="time" value={start} onChange={e=>e.target.value && prefs.setState({start:e.target.value})}/></label>
      <label>{localize("Light from")}<input type="time" value={end} onChange={e=>e.target.value && prefs.setState({end:e.target.value})}/></label>
      <p>{start===end?localize("Choose different times to enable dark mode."):localize("Uses this device’s local time. The toolbar switch overrides the schedule.")}</p>
    </>}
  </section>
}

