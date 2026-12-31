import { localize } from '../display'
import { useEffect, useId, useRef, useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { GeoMap } from './GeoMap'

type Place = { lat: string; lon: string; place: string }
type Feature = { properties: Record<string, string>; geometry: { coordinates: number[] } }
const empty = { lat: '', lon: '', place: '' }
const endpoint = import.meta.env.VITE_PHOTON_URL || 'https://photon.komoot.io/api/'

function result({ properties: p, geometry }: Feature): Place[] {
  const [lon, lat] = geometry.coordinates
  const place = [...new Set([p.name, p.street, p.locality, p.district, p.city, p.state, p.postcode, p.country].filter(Boolean))].join(', ')
  if (!place || !Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat)>90 || Math.abs(lon)>180) return []
  return [{ lat: lat.toFixed(6), lon: lon.toFixed(6), place }]
}

export function Coordinates({ value, onChange }: { value?: Place; onChange?: (next: Place) => void }) {
  const [local, setLocal] = useState(empty)
  const selected = value ?? local
  const change = onChange ?? setLocal
  const [query, setQuery] = useState(selected.place)
  const [results, setResults] = useState<Place[]>([])
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const active = useRef<AbortController | null>(null)
  const manual = useRef<HTMLDetailsElement>(null)
  const delay = useRef<number | undefined>(undefined)
  const listId = useId()
  const [highlight, setHighlight] = useState(-1)
  useEffect(() => () => {
    window.clearTimeout(delay.current)
    active.current?.abort()
    active.current = null
  }, [])

  function clearSearch() {
    window.clearTimeout(delay.current)
    setHighlight(-1)
    active.current?.abort()
    active.current = null
    setBusy(false)
    setResults([])
    setNotice('')
  }
  function select(next: Place) {
    clearSearch()
    setQuery(next.place)
    change(next)
  }
  async function search(text: string) {
    clearSearch()
    if (text.trim().length < 2) {
      setNotice('Enter an area or landmark and include the city.')
      return
    }
    const controller = new AbortController()
    active.current = controller
    setBusy(true)
    const timer = window.setTimeout(() => controller.abort(), 10000)
    try {
      const url = new URL(endpoint, window.location.origin)
      url.searchParams.set('q', text.trim())
      url.searchParams.set('limit', '5')
      const response = await fetch(url, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      if (!response.ok) throw new Error()
      const data: { features: Feature[] } = await response.json()
      if (active.current !== controller) return
      const matches = data.features.flatMap(result)
      setResults(matches)
      setNotice(matches.length ? '' : 'No matches. Try adding the city or a nearby landmark.')
    } catch {
      if (active.current === controller) setNotice('Search unavailable. Tap the map or enter coordinates manually.')
    } finally {
      window.clearTimeout(timer)
      if (active.current === controller) setBusy(false)
    }
  }
  const { lat, lon, place } = selected
  const valid = lat && lon && Math.abs(Number(lat)) <= 90 && Math.abs(Number(lon)) <= 180
  return (
    <div className="grid min-w-0 gap-sm">
      <div onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) clearSearch()
      }}>
      <div className="flex items-end gap-sm">
        <label className="min-w-0 flex-1">
          {localize("Area or landmark")}
          <input type="search" role="combobox" spellCheck={false} autoComplete="off" placeholder={localize("India Gate, New Delhi")} maxLength={160}
            aria-autocomplete="list" aria-expanded={results.length > 0} aria-controls={listId}
            aria-activedescendant={highlight >= 0 ? listId + '-' + highlight : undefined}
            value={query} onChange={e => {
              clearSearch()
              const text = e.target.value
              setQuery(text)
              if (text.trim().length >= 3) delay.current = window.setTimeout(() => void search(text), 450)
              if (lat || lon) change(empty)
            }}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing) return
              if (results.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
                e.preventDefault()
                const next = e.key === 'ArrowDown' ? (highlight + 1) % results.length
                  : highlight <= 0 ? results.length - 1 : highlight - 1
                setHighlight(next)
                document.getElementById(listId + '-' + next)?.scrollIntoView({ block: 'nearest' })
              } else if (e.key === 'Escape') {
                e.preventDefault()
                clearSearch()
              } else if (e.key === 'Enter') {
                e.preventDefault()
                if (results[highlight]) select(results[highlight])
                else if (!busy) void search(query)
              }
            }}/>
        </label>
        <button type="button" aria-label={localize("Search places")} aria-disabled={busy} onClick={() => !busy && search(query)}>
          <Search size={18}/><span className="hidden sm:inline">{busy ? localize("Searching…") : localize("Find")}</span>
        </button>
      </div>
      <div aria-live="polite">{busy ? localize("Searching for places…") : localize(notice || '')}</div>
      <div id={listId} role="listbox" aria-label={localize("Suggested locations")} hidden={!results.length}
        className="max-h-64 overflow-y-auto mt-sm">
      {results.map((item, i) => (
        <button key={i} id={listId + '-' + i} role="option" aria-selected={highlight === i} tabIndex={-1}
          className="secondary !justify-start !text-left !w-full aria-selected:outline-2 hover:underline"
          type="button" onMouseDown={e => e.preventDefault()} onClick={() => select(item)}>
          <MapPin size={16} className="shrink-0"/>{item.place}
        </button>
      ))}
      </div>
      </div>
      {valid && <p role="status">{place ? localize("Selected: ") + place : localize("Location marked on the map.")}</p>}
      <GeoMap pins={valid ? [{ lat: Number(lat), lon: Number(lon), label: place || localize("Selected location") }] : []}
        pick={(y,x) => select({ lat: y.toFixed(6), lon: x.toFixed(6), place: '' })}/>
      <details ref={manual}>
        <summary className="cursor-pointer py-sm">{localize("Enter coordinates manually")}</summary>
        <small>{localize("Latitude: -90 to 90. Longitude: -180 to 180. Use negative numbers for south or west.")}</small>
        <div className="grid grid-cols-2 gap-sm" onInvalid={() => { if (manual.current) manual.current.open = true }}>
          <label>{localize("Latitude")}
            <input required name="lat" type="number" step="any" min="-90" max="90" value={lat}
              onChange={e => select({ ...empty, lat: e.target.value, lon })}/>
          </label>
          <label>{localize("Longitude")}
            <input required name="lon" type="number" step="any" min="-180" max="180" value={lon}
              onChange={e => select({ ...empty, lat, lon: e.target.value })}/>
          </label>
        </div>
      </details>
    </div>
  )
}
