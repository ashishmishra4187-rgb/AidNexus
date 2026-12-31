import { Map } from 'lucide-react'
import { useNavigation } from '../hooks/useNavigation'
import type { RoadRoute } from '../lib/navigation'
import { RouteDirections } from './RouteDirections'
import { isAxiosError } from 'axios'
import { localize } from '../display'
import { MapContainer, ImageOverlay, TileLayer, CircleMarker, Popup, Polyline, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '../api/client'
export type Pin = { lat: number; lon: number; label: string; color?: string }
type Pair = [number, number]
function View({ points, pick }: { points: Pair[]; pick?: (lat: number, lon: number) => void }) {
  const map = useMap()
  useMapEvents({ click: (e) => pick?.(e.latlng.lat, e.latlng.wrap().lng) })
  const key = JSON.stringify(points)
  useEffect(() => {
    const coords = JSON.parse(key) as Pair[]
    if (coords.length) map.fitBounds(coords, { padding: [35, 35], maxZoom: 15, animate: false })
  }, [map, key])
  return null
}
export function GeoMap({
  pins,
  pick,
  route = [],
  focus,
}: {
  pins: Pin[]
  pick?: (lat: number, lon: number) => void
  route?: Pair[]
  focus?: Pair
}) {
  const [unavailable, setUnavailable] = useState(false)
  const [offline, setOffline] = useState(!navigator.onLine)
  useEffect(() => {
    const sync = () => {setOffline(!navigator.onLine); setUnavailable(false)}
    window.addEventListener('online', sync)
    window.addEventListener('offline', sync)
    return () => {
      window.removeEventListener('online', sync)
      window.removeEventListener('offline', sync)
    }
  }, [])
  const valid = pins.filter(
    (p) =>
      Number.isFinite(p.lat) && Number.isFinite(p.lon) && Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180,
  )
  const points: Pair[] = valid.map((p) => [p.lat, p.lon])
  return (
    <div className="relative isolate overflow-hidden rounded-lg border border-border-hairline">
      {offline && <p role="status">{localize("Offline map · Delhi main roads only")}</p>}
      {unavailable && <p role="alert">{localize("Some map tiles could not load. Check your connection and refresh.")}</p>}
      <MapContainer
        attributionControl={false}
        zoomAnimation={false}
        fadeAnimation={false}
        markerZoomAnimation={false}
        center={[28.65, 77.22]}
        zoom={11}
        scrollWheelZoom={false}
        style={{ height: 320, background: '#e6f2ff' }}
      >
        {offline ? <ImageOverlay url="/delhi.svg" bounds={[[28.4,76.8],[28.9,77.6]]} /> :
        <TileLayer eventHandlers={{tileerror:()=>setUnavailable(true), loading:()=>setUnavailable(false)}}
          url={import.meta.env.VITE_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'}
        />}
        <View points={focus ? [focus] : [...points, ...route]} pick={pick} />
        {!!route.length && <Polyline positions={route} color="#006f66" />}
        {focus && <CircleMarker center={focus} radius={14} pathOptions={{ color: '#1450bd', weight: 4, fillOpacity: 0.25 }} />}
        {valid.map((p, i) => (
          <CircleMarker
            key={p.label + i}
            center={points[i]}
            radius={9}
            pathOptions={{ color: 'white', weight: 2, fillColor: p.color ?? '#006f66', fillOpacity: 1 }}
          >
            <Popup>{p.label}</Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      <div className="bg-white px-sm py-xs text-right text-xs text-slate-700">
        © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer"
          className="!text-slate-700 !font-normal underline">{localize("OpenStreetMap contributors")}</a>
      </div>
    </div>
  )
}
export function TripMap({ id, googleUrl, pins, allowRoute = false, navigate = false }: { id: string; googleUrl?: string; pins: Pin[]; allowRoute?: boolean; navigate?: boolean }) {
  const [selected, select] = useState<number | null>(null)
  const [show, set] = useState(false)
  const [running, start] = useState(false)
  const active = running && navigate && allowRoute
  const nav = useNavigation(id,active)
  const hi = nav.hi
  const [follow, setFollow] = useState(true)
  const q = useQuery({
    queryKey: ['route', id],
    enabled: !active && show && allowRoute,
    queryFn: async () =>
      (await api.get<RoadRoute>('/deliveries/' + id + '/route'))
        .data,
  })
  const preview = !active && show && allowRoute && !q.error ? q.data : undefined
  const noRoad = preview && (preview.distance <= 0 || preview.geometry.coordinates.length < 2)
  const route = active ? nav.route : noRoad ? undefined : preview
  const point = selected === null ? undefined : route?.legs?.flatMap(leg => leg.steps ?? [])[selected]?.maneuver.location
  return (
    <>
      {active && <div className="trip-summary panel">
        <strong>{nav.hint}</strong>
        {nav.remaining !== undefined && <small>{nav.remaining} {hi ? 'मीटर शेष' : 'm remaining'}</small>}
        <button className="secondary" type="button" aria-pressed={nav.voice} disabled={!nav.speech}
          onClick={() => nav.setVoice(!nav.voice)}>
          {!nav.speech ? (hi?'आवाज़ उपलब्ध नहीं':'Voice unavailable') : nav.voice
            ? (hi?'आवाज़ बंद करें':'Mute voice') : (hi?'आवाज़ चालू करें':'Enable voice')}
        </button>
        <button type="button" onClick={()=>{start(false);nav.reset();select(null)}}>
          {hi?'नेविगेशन बंद करें':'Stop navigation'}
        </button>
      </div>}
      <GeoMap
        pins={active && nav.point ? [...pins.slice(0,2),{lon:nav.point[0],lat:nav.point[1],label:hi?'आप यहाँ हैं':'You are here',color:'#2563eb'}] : pins}
        focus={point ? [point[1], point[0]] : active && follow && nav.point ? [nav.point[1],nav.point[0]] : undefined}
        route={route?.geometry.coordinates.map(([lon, lat]) => [lat, lon])}
      />
      {navigate && allowRoute && (active ?
        <button type="button" className="secondary" onClick={()=>{select(null);setFollow(true)}}>{hi?'मेरी स्थिति':'Recenter GPS'}</button>
        : <>
          <button type="button" onClick={()=>{select(null);setFollow(true);set(false);nav.reset();start(true)}}>{hi?'नेविगेशन शुरू करें':'Start navigation'}</button>
          <small>{hi?'मार्ग के लिए जीपीएस स्थान AidNexus को भेजा जाएगा। पेज खुला रखें।':'Uses GPS and sends your location to AidNexus for routing. Keep this page open.'}</small>
        </>)}
      {allowRoute && <div className="flex flex-wrap items-center gap-sm">
        {googleUrl && !active && <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="primary secondary map-link">
          <Map size={17} aria-hidden="true" />{localize("Open in Maps")}
        </a>}
        {!active && <button type="button" className="secondary" onClick={() => { select(null); set(!show) }}>
          {show ? localize("Hide route") : localize("Show road route")}
        </button>}
      </div>}
      {noRoad && <p role="status">{hi
        ? 'पिकअप और गंतव्य के लिए एक ही सड़क बिंदु मिला। दोनों पिन जाँचें।'
        : 'Pickup and destination map to the same road point. Check both pins.'}</p>}
      {route && <RouteDirections route={route} selected={selected} live={active} select={index=>{select(index);setFollow(false)}} />}
      {show && allowRoute && q.isFetching && <p role="status">{localize("Finding a road route…")}</p>}
      {show && allowRoute && q.error && !q.isFetching && (
        <div role="alert">
          <p>{isAxiosError(q.error) && q.error.response?.status === 422
            ? localize("No driving route found. Check the pickup and drop-off pins.")
            : localize("Road routing unavailable. Check closures and the routing service.")}</p>
          <button type="button" className="secondary" onClick={() => void q.refetch()}>{localize("Retry")}</button>
        </div>
      )}
    </>
  )
}
