import { Language } from '../../preferences'
import { localize } from '../../display'
import { Link } from 'react-router-dom'

export default function Policy({privacy=false}:{privacy?:boolean}){
  return <main className="mx-auto max-w-3xl p-6 space-y-5 leading-relaxed">
    <div className="flex items-center justify-between"><Link to="/welcome">← AidNexus</Link><Language/></div>
    {privacy ? <>
      <h1>{localize("Privacy policy")}</h1>
      <h2>{localize("Information used for relief")}</h2>
      <p>{localize("AidNexus uses your name, email, account role, supply requests, location and delivery records to coordinate assistance. Authorized coordinators, providers and volunteers use the information needed for their roles. Avoid adding identification numbers or sensitive personal details to notes.")}</p>
      <h2>{localize("Locations and messages")}</h2>
      <p>{localize("Area searches go to the configured search provider, normally Photon. Map providers receive tile requests for the area you view. Use a public landmark when possible. Volunteers can share their position during a trip with browser permission. Enabled email and SMS alerts send contact details and message content to delivery providers.")}</p>
      <h2>{localize("Storage and control")}</h2>
      <p>{localize("This tab stores temporary access and refresh tokens. Sign out on shared devices. Display preferences remain in your browser. Unsent changes, including coordinates and notes, can remain in local storage after sign-out. Open Offline queue to retry or discard them before leaving. Discarding a copy cannot undo a submitted request.")}</p>
      <p>{localize("Server records and audit history are separate from browser storage. Contact your relief administrator about access, correction, deletion, retention periods or changes to notification consent.")}</p>
    </> : <>
      <h1>{localize("Terms of use")}</h1>
      <h2>{localize("Using AidNexus")}</h2>
      <p>{localize("Use this service to request or coordinate disaster relief. In immediate danger, contact local emergency services. Availability, estimated routes, shelter capacity and delivery times can change. Submitting a request does not guarantee assistance.")}</p>
      <h2>{localize("Account responsibilities")}</h2>
      <p>{localize("Provide accurate details, protect your account, and report only supplies actually received or delivered. Access records only for authorized relief work. Obtain permission before entering someone else’s contact or location details.")}</p>
      <h2>{localize("Service interruptions")}</h2>
      <p>{localize("Check pending changes after reconnecting. Contact a coordinator if a request is incorrect or urgent. Report misuse or unauthorized access to the organization operating your deployment.")}</p>
    </>}
    <Link to={privacy?'/terms':'/privacy'}>{privacy?localize("Terms of use"):localize("Privacy policy")}</Link>
  </main>
}
