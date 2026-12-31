import { useEffect, useState } from 'react'
import { isAxiosError } from 'axios'
import { api, queries } from '../api/client'
import { instruction, progress, type Point, type RoadRoute } from '../lib/navigation'
import { prefs } from '../display'

type Guidance = { point?: Point; route?: RoadRoute; hint: string; cue?: string; remaining?: number }
export function useNavigation(id: string, enabled: boolean) {
  const hi = prefs(s=>s.hindi)
  const [voice, setVoice] = useState(false)
  const [state, update] = useState<Guidance>({hint:''})
  const speech = typeof window.speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'
  useEffect(()=>{
    if (!enabled || !voice || !speech || !state.cue) return
    const utterance = new SpeechSynthesisUtterance(state.cue)
    utterance.lang = hi ? 'hi-IN' : 'en-IN'
    window.speechSynthesis.speak(utterance)
    return () => window.speechSynthesis.cancel()
  },[enabled,voice,speech,state.cue,hi])

  useEffect(()=>{
    if (!enabled || !navigator.geolocation) return
    let live = true, lastAttempt = 0, previous = 0, misses = 0
    let point: Point | undefined, route: RoadRoute | undefined
    // Keep only routes authorized for this delivery in this session.
    const key = ['route', id]
    let saved = queries.getQueryData<RoadRoute>(key)
    let fetched = queries.getQueryState(key)?.dataUpdatedAt ?? 0
    let fallback = false
    function selectSaved(fix: Point) {
      if (!saved || Date.now()-fetched > 30*60_000) return false
      const candidates = [saved, ...(saved.alternatives ?? [])]
        .map(path => ({path, match: progress(path,fix)}))
        .filter(({match}) => match.step && match.offset <= 30)
        .sort((a,b) => a.match.offset - b.match.offset)
      if (!candidates.length) return false
      route = candidates[0].path
      fallback = true
      previous = misses = 0
      return true
    }
    let pending: AbortController | undefined
    let stale: number, retry: number
    const pause = (denied = false) => {
      clearTimeout(retry)
      point = undefined
      pending?.abort()
      pending = undefined
      update({hint:denied ? (hi?'स्थान की अनुमति दें।':'Allow location access and restart navigation.')
        : (hi?'जीपीएस संकेत कमजोर है। निर्देश रुके हैं।':'GPS signal weak. Guidance paused.')})
    }
    function track(): void {
      if (!live || !point || pending) return
      if (fallback && (Date.now()-fetched > 30*60_000 || navigator.onLine && Date.now()-lastAttempt > 10000)) {
        route = undefined
        fallback = false
      }
      const p = route && progress(route,point,previous)
      if (p && p.offset <= 50 && p.step) {
        previous = p.travelled
        misses = 0
        const end = p.step.maneuver.type === 'arrive'
        const near = end && p.metres <= 25 && p.offset <= 25
        const action = instruction(p.step,hi)[1] + (!end && p.step.name ? ', ' + p.step.name : '')
        const metres = p.metres
        const hint = near ? (hi?'गंतव्य पास है। स्थान जाँचें।':'Near destination. Check the drop-off location.')
          : (hi ? metres+' मीटर में ' : 'In '+metres+' m, ') + action
        const cue = near ? hint : end && metres <= 35 ? (hi ? 'गंतव्य की ओर बढ़ें।' : 'Approaching the destination.') : metres <= 35 ? action : metres <= 180
          ? (hi?'आगे ':'Coming up, ') + action : (hi?'आगे बढ़ें।':'Continue on the route.')
        update({route,point,hint: fallback || !navigator.onLine
          ? (hi ? 'सहेजा मार्ग· ' : 'Saved route · Closures unavailable · ') + hint : hint,
          cue,remaining:p.remaining})
        return
      }
      if (route && ++misses < 2) {
        update({point,hint:hi?'स्थान की जाँच…':'Checking route deviation…'})
        return
      }
      clearTimeout(retry)
      if (!navigator.onLine) {
        if (selectSaved(point)) return track()
        route = undefined
        update({point,hint:hi ? 'मार्ग उपलब्ध नहीं' : 'Offline. No matching saved road route. Guidance paused.'})
        return
      }
      const delay = lastAttempt + 10000 - Date.now()
      if (delay > 0) {
        retry = window.setTimeout(track, delay)
        update({point,hint:hi?'मार्ग की फिर से जाँच करेंगे।':'Guidance paused. Retrying route shortly.'})
        return
      }
      lastAttempt = Date.now()
      const controller = new AbortController()
      pending = controller
      update({point,hint:hi?'नया मार्ग खोज रहे हैं…':'Calculating route from GPS…'})
      api.post<RoadRoute>('/deliveries/'+id+'/route',{longitude:point[0],latitude:point[1]}, {signal:controller.signal})
        .then(({data})=>{
          if (!live || controller.signal.aborted) return
          pending = undefined
          fallback = false
          saved = route = data
          fetched = Date.now()
          previous = 0
          misses = 0
          track()
        }).catch((error: unknown)=>{
          if (!live || controller.signal.aborted) return
          pending = undefined
          route = undefined
          if (isAxiosError(error) && !error.response && point && selectSaved(point)) {
            lastAttempt = Date.now()
            track()
            return
          }
          if (isAxiosError(error) && error.response) {
            saved = undefined
            queries.removeQueries({queryKey:key,exact:true})
          }
          retry = window.setTimeout(track, 10000)
          update({point,hint:hi?'मार्ग उपलब्ध नहीं है। फिर प्रयास करेंगे।':'Route unavailable. Guidance paused until retry.'})
        })
    }
    function reconnect() {
      route = undefined
      lastAttempt = 0
      track()
    }
    window.addEventListener('online', reconnect)
    const watch = navigator.geolocation.watchPosition(fix=>{
      if (!live) return
      clearTimeout(stale)
      const age = Date.now()-fix.timestamp
      if (fix.coords.accuracy > 40 || age >= 20000) return pause()
      stale = window.setTimeout(()=>pause(),20000-age)
      point = [fix.coords.longitude,fix.coords.latitude]
      track()
    },err=>{ if(live) pause(err.code===1) },{enableHighAccuracy:true,maximumAge:3000,timeout:15000})
    return ()=>{
      window.removeEventListener('online', reconnect)
      live = false
      navigator.geolocation.clearWatch(watch)
      clearTimeout(stale)
      clearTimeout(retry)
      pending?.abort()
    }
  },[enabled,id,hi])
  function reset() {
    setVoice(false)
    update({hint:navigator.geolocation ? (hi?'जीपीएस की प्रतीक्षा है…':'Waiting for GPS…')
      : (hi?'जीपीएस उपलब्ध नहीं है।':'GPS unavailable. Use HTTPS or localhost.')})
  }
  return { ...state, voice, setVoice, speech, hi, reset }
}
