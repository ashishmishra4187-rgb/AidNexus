import { ArrowUp, ArrowUpLeft, ArrowUpRight, CornerUpLeft, CornerUpRight, Flag, RotateCcw, Navigation, Undo2 } from 'lucide-react'
type Step = {
  distance: number
  name: string
  ref?: string
  destinations?: string
  maneuver: { type: string; modifier?: string; exit?: number; location: [number, number] }
}
export type RoadRoute = {
  alternatives?: RoadRoute[]
  distance: number
  duration: number
  geometry: { coordinates: [number, number][] }
  legs?: { steps?: Step[] }[]
}

export function instruction(step: Step, hi: boolean) {
  const { type, modifier = '', exit } = step.maneuver
  const left = modifier.endsWith('left')
  const right = modifier.endsWith('right')
  const side = left ? (hi ? 'बाएँ' : 'left') : right ? (hi ? 'दाएँ' : 'right') : ''
  const slight = modifier.startsWith('slight')
  const sharp = modifier.startsWith('sharp')
  const angle = slight ? (hi ? 'हल्का ' : 'slightly ') : sharp ? (hi ? 'तेज़ ' : 'sharply ') : ''
  const arrow = left ? (slight ? ArrowUpLeft : CornerUpLeft) : right ? (slight ? ArrowUpRight : CornerUpRight) : ArrowUp
  if (type === 'depart') return [Navigation, hi ? 'पिकअप स्थान से शुरू करें' : 'Start at pickup'] as const
  if (type === 'arrive') return [Flag, hi ? 'गंतव्य पर पहुँचें' : 'Arrive at destination'] as const
  if (type === 'roundabout' || type === 'rotary') return [RotateCcw, exit
    ? (hi ? 'गोलचक्कर पर निकास संख्या ' + exit + ' लें' : 'At the roundabout, take exit ' + exit)
    : (hi ? 'गोलचक्कर में प्रवेश करें' : 'Enter the roundabout')] as const
  if (type === 'exit roundabout' || type === 'exit rotary')
    return [arrow, hi ? 'गोलचक्कर से बाहर निकलें' : 'Exit the roundabout'] as const
  if (modifier === 'uturn') return [Undo2, hi ? 'यू-टर्न लें' : 'Make a U-turn'] as const
  if (type === 'fork' && side) return [arrow, hi ? 'दो राहों पर ' + side + ' रहें' : 'Keep ' + side + ' at the fork'] as const
  if (type === 'merge') return [arrow, hi ? (side + ' मुख्य सड़क पर मिलें').trim() : ('Merge ' + side).trim()] as const
  if (type === 'on ramp' || type === 'off ramp') {
    const ramp = type === 'on ramp'
    return [arrow, hi ? ((side ? side + ' का ' : '') + (ramp ? 'रैंप लें' : 'निकास लें'))
      : 'Take the ' + (side ? side + ' ' : '') + (ramp ? 'ramp' : 'exit')] as const
  }
  if (side) return [arrow, hi ? angle + side + ' मुड़ें' : 'Turn ' + angle + side] as const
  return [ArrowUp, modifier === 'straight' ? (hi ? 'सीधे चलते रहें' : 'Continue straight') : (hi ? 'आगे बढ़ें' : 'Continue')] as const
}


export type Point = [number, number] // longitude, latitude
export function progress(route: RoadRoute, [lon, lat]: Point, previous = 0) {
  const x = 111320 * Math.cos(lat * Math.PI / 180)
  const y = 111320
  const path = route.geometry.coordinates
  let offset = Infinity, travelled = 0, length = 0
  const cumulative = [0]
  for (let i = 1; i < path.length; i++) {
    const [a,b] = path[i-1]
    const dx = (path[i][0]-a)*x, dy = (path[i][1]-b)*y
    const px = (lon-a)*x, py = (lat-b)*y
    const size = Math.hypot(dx,dy)
    const t = size ? Math.max(0,Math.min(1,(px*dx+py*dy)/(size*size))) : 0
    const distance = Math.hypot(px-t*dx,py-t*dy)
    const along = length + size*t
    if (along >= previous-35 && distance < offset) {
      offset = distance
      travelled = along
    }
    length += size
    cumulative.push(length)
  }
  const steps = route.legs?.flatMap(leg=>leg.steps ?? []) ?? []
  let at = 0
  for (let index=1; index<steps.length; index++) {
    const step = steps[index]
    const [lng,lt] = step.maneuver.location
    while (at < path.length-1 && (path[at][0] !== lng || path[at][1] !== lt)) at++
    if (cumulative[at] > travelled + 5 || step.maneuver.type === 'arrive')
      return {offset, travelled, index, step, metres: Math.round(Math.max(0,cumulative[at]-travelled)), remaining: Math.round(length-travelled)}
  }
  return {offset, travelled}
}
