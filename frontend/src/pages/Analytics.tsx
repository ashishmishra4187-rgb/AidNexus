import { localize } from '../display'
import { useState } from 'react'

type RequestSummary = { created_at: string; status: string; urgency: string }
export function Analytics({rows,end}: {rows: RequestSummary[];end:number}) {
  const [days, setDays] = useState(30)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const period = days * 86400000
  const current = rows.filter(r => Date.parse(r.created_at) >= end - period)
  const open = current.filter(r => ['REQUESTED','VERIFIED'].includes(r.status))
  const confirmed = current.filter(r => r.status === 'CONFIRMED').length
  const stats: [string,number|string][] = [
    ['Requests received', current.length],
    ['Confirmed', confirmed],
    ['Open critical requests', open.filter(r => r.urgency === 'CRITICAL').length],
    ['Open over 24 hours', open.filter(r => end - Date.parse(r.created_at) > 86400000).length],
  ]
  const title = 'AidNexus | Last ' + days + ' days | ' + new Date(end).toISOString().slice(0,10)
  async function download(pdf:boolean) {
    setBusy(true)
    setError(false)
    try {
      if (pdf) {
        const {jsPDF} = await import('jspdf')
        const doc = new jsPDF()
        doc.setTextColor(0,93,84).text(title,18,24)
        doc.setFontSize(12).setTextColor(23,49,53)
        stats.forEach(([label,value],i) => {
          doc.text(label,18,44+i*12)
          doc.text(String(value),185,44+i*12,{align:'right'})
        })
        doc.save('aidnexus.pdf')
      } else {
        const {default:excel} = await import('write-excel-file/browser')
        await excel([[{value:title}],...stats.map(([label,value])=>[{value:label},{value}])],{columns:[{width:48},{width:18}]}).toFile('aidnexus.xlsx')
      }
    } catch { setError(true) } finally { setBusy(false) }
  }
  return <section className="panel">
    <h2>{localize("Request trends")}</h2>
    <label>{localize("Requests created in the last")}
      <select value={days} onChange={e=>setDays(Number(e.target.value))}>
        {[7,30,90].map(d=><option key={d} value={d}>{d} {localize("days")}</option>)}
      </select>
    </label>
    <dl>{stats.map(([label,value])=><div key={label} className="flex justify-between gap-sm py-sm"><dt>{localize(label)}</dt><dd><strong>{value}</strong></dd></div>)}</dl>
    <div className="flex flex-wrap gap-sm">
      <button disabled={busy} onClick={()=>download(true)}>{localize("Download PDF")}</button>
      <button disabled={busy} onClick={()=>download(false)}>{localize("Download Excel")}</button>
    </div>
    {busy && <p role="status">{localize("Preparing report…")}</p>}
    {error && <p role="alert">{localize("Download failed. Reconnect and try again.")}</p>}
  </section>
}
