import { useEffect, useState } from 'react'
import axios from 'axios'
import { checkApproval, saveTicket } from '../../api/client'
import { Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { prefs } from '../../display'
import { Language } from '../../preferences'

const hours = Number(import.meta.env.VITE_REVIEW_HOURS || 24)
export function ReviewEstimate(){
  const hi = prefs(s=>s.hindi)
  const estimate = Number.isFinite(hours) && hours > 0 ? hours : 24
  return <p>{hi
    ? 'समीक्षा का अनुमानित समय लगभग ' + estimate + ' घंटे है। वास्तविक समय प्रशासक की उपलब्धता पर निर्भर करता है।'
    : 'Estimated review time is about ' + estimate + ' hours. Timing depends on administrator availability.'}</p>
}

export function Approval({provider}:{provider:boolean}){
  const hi = prefs(s=>s.hindi)
  const [status, setStatus] = useState('PENDING')
  useEffect(() => {
    const controller = new AbortController()
    let timer: number
    async function poll() {
      let next
      try {
        next = await checkApproval(provider ? 'PROVIDER' : 'VOLUNTEER', controller.signal)
      } catch (error) {
        if (controller.signal.aborted) return
        next = axios.isAxiosError(error) && error.response?.status === 401 ? 'EXPIRED' : 'RETRY'
      }
      if (controller.signal.aborted) return
      setStatus(next)
      if (next === 'PENDING' || next === 'RETRY')
        timer = window.setTimeout(poll, next === 'RETRY' ? 15000 : 5000)
    }
    timer = window.setTimeout(poll, 0)
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [provider])
  const waiting = status === 'PENDING' || status === 'RETRY'
  return <main className="auth-glass min-h-screen grid place-items-center p-4">
    <section className="approval-card" role="status">
      <div className="flex items-center justify-between">
        <Link to="/welcome" className="flex items-center gap-2"><img src="/aidnexus.svg" width="36" alt=""/>AidNexus</Link>
        <Language/>
      </div>
      <Clock3 size={36} aria-hidden="true" />
      {waiting ? <>
      <h1>{hi?'प्रशासक की स्वीकृति की प्रतीक्षा है':'Waiting for admin approval'}</h1>
      <p>{hi
        ? (provider?'प्रदाता':'स्वयंसेवक') + ' के लिए आपका आवेदन भेज दिया गया है।'
        : 'Your ' + (provider?'provider':'volunteer') + ' application has been submitted.'}</p>
      <ReviewEstimate/>
      <p>{status === 'RETRY'
        ? (hi?'स्थिति की जाँच नहीं हो सकी। फिर कोशिश कर रहे हैं।':'Unable to check your status. Retrying automatically.')
        : (hi?'यह पेज खुला रखें। स्वीकृति मिलते ही आपका डैशबोर्ड अपने आप खुल जाएगा।':'Keep this page open. Your dashboard will open automatically after approval.')}</p>
      </> : status === 'REJECTED'
        ? <h1>{hi?'आवेदन स्वीकार नहीं हुआ।':'Application declined'}</h1>
        : <h1>{hi?'स्थिति देखने के लिए साइन इन करें।':'Sign in to check your application'}</h1>}
      <Link onClick={() => saveTicket()} className="approval-link" replace to="/sign-in">{hi?'साइन इन करें':'Sign in'}</Link>
    </section>
  </main>
}
