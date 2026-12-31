import { useState } from 'react'
import { GeoMap, type Pin } from '../components/GeoMap'
import { prefs } from '../display'

export function OfflineStart() {
  const hi = prefs(s=>s.hindi)
  const [pins,setPins] = useState<Pin[]>([])
  return <main className="live p-lg">
    <section className="panel">
      <h1>AidNexus · {hi?'ऑफ़लाइन':'Offline'}</h1>
      <p>{hi?'दिल्ली की मुख्य सड़कें। मार्ग और सड़क बंद होने की ताज़ा जानकारी उपलब्ध नहीं है। स्थान चुनने के लिए नक्शे पर टैप करें।':'Delhi main roads only. Live directions and road closures are unavailable. Tap the map to read coordinates.'}</p>
      <GeoMap pins={pins} pick={(lat,lon)=>setPins([{lat,lon,label:hi?'चुना गया स्थान':'Selected location'}])} />
      {pins.map(p=><output key={p.label}>{p.lat.toFixed(6)}, {p.lon.toFixed(6)}</output>)}
      <p>{hi?'इंटरनेट वापस आने पर अपना खाता खोलें और लंबित बदलाव भेजें।':'Reconnect to open your account and sync queued changes.'}</p>
      <button onClick={()=>location.reload()}>{hi?'फिर कोशिश करें':'Retry connection'}</button>
    </section>
  </main>
}
