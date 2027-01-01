import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { auth as publicApi } from '../../api/client'
import { prefs } from '../../display'
import { Language } from '../../preferences'
import { Link } from 'react-router-dom'
import { Users, ArrowRight, ArrowUp, ChevronDown, PackageOpen, MapPinned, Truck } from 'lucide-react'
import './WelcomePage.css'

const year = new Date().getFullYear()
const servicesEn = [
  { icon: PackageOpen, title: 'Request supplies', detail: 'Choose what you need, tell us how many people need help and mark your drop-off point.' },
  { icon: MapPinned, title: 'Find a shelter', detail: 'Search around a location and check how many spaces each shelter reports as available.' },
  { icon: Truck, title: 'Track a delivery', detail: 'Follow your request from review to dispatch and confirm what you receive.' },
]

const stepsEn = [
  ['Describe your needs', 'Choose an item, enter the quantity and number of people, and select the urgency. Check the unit first. For example, if four people need two litres of water each, enter 8 litres.'],
  ['Choose a drop-off point', 'Search for an area or landmark, then tap the map to adjust the drop-off point. Add a landmark in Notes to help the volunteer find you, then review and submit your request.'],
  ['Follow the review', 'A coordinator checks your request and looks for available stock. A provider accepts the allocation before a volunteer is assigned. Check Request timeline for updates.'],
  ['Confirm what arrived', 'Once the volunteer records the delivery, open Deliveries. Check the quantity against what you received before confirming receipt.'],
]

const questionsEn = [
  ['Does submitting a request guarantee delivery?', 'Delivery depends on available supplies, transport and volunteers. You can follow the status in My requests and check Notifications for updates.'],
  ['Can I submit a request if I lose my connection?', 'You need a connection to sign in. If you lose it while submitting, check Offline queue before trying again. Pending requests stay on this device and retry when you reconnect with the same account.'],
  ['How do I check shelter availability?', 'Open Shelters, choose a location and set a search radius in kilometres. Results show the last reported number of free spaces. Availability can change before you arrive.'],
  ['Where can I find a cancelled request?', 'Open Request history to see cancelled requests. They disappear from My requests after cancellation.'],
  ['How do I get volunteer or provider access?', 'Choose Volunteer or Provider / NGO when you register. Already a citizen? Apply from Account. You can keep using citizen features during review. Check Account for the decision and sign in again after approval.'],
]

const servicesHi = [
  { icon: PackageOpen, title: 'राहत सामग्री माँगें', detail: 'ज़रूरत की सामग्री चुनें, बताएँ कि कितने लोगों को मदद चाहिए और नक्शे पर वह जगह चुनें जहाँ सामग्री पहुँचानी है।' },
  { icon: MapPinned, title: 'आश्रय स्थल खोजें', detail: 'अपने आस-पास के आश्रय स्थल खोजें और देखें कि वहाँ कितने लोगों के लिए जगह खाली है।' },
  { icon: Truck, title: 'डिलीवरी की स्थिति देखें', detail: 'अनुरोध की जाँच से लेकर सामग्री भेजे जाने तक की प्रगति देखें। सामग्री मिलने पर उसकी पुष्टि करें।' },
]
const stepsHi = [["अपनी ज़रूरत बताएँ","सामग्री चुनें और उसकी मात्रा, लोगों की संख्या और ज़रूरत की तात्कालिकता बताएँ। पहले माप की इकाई जाँचें। जैसे, अगर चार लोगों को दो-दो लीटर पानी चाहिए, तो 8 लीटर दर्ज करें।"],
  ["सामग्री पहुँचाने की जगह चुनें","इलाका या कोई मशहूर जगह खोजें। नक्शे पर सही जगह छुएँ। स्वयंसेवक की मदद के लिए टिप्पणी में पास की कोई पहचान लिखें। फिर अनुरोध जाँचकर भेजें।"],
  ["अनुरोध की प्रगति देखें","समन्वयक आपके अनुरोध और उपलब्ध भंडार की जाँच करता है। प्रदाता के आवंटन स्वीकार करने के बाद स्वयंसेवक को काम सौंपा जाता है। नई जानकारी के लिए “अनुरोध की प्रगति” देखें।"],
  ["मिली हुई सामग्री की पुष्टि करें","स्वयंसेवक के डिलीवरी दर्ज करने के बाद “डिलीवरी” खोलें। दर्ज मात्रा का मिलान मिली हुई सामग्री से करें और फिर प्राप्ति की पुष्टि करें।"]]
const questionsHi = [["क्या अनुरोध भेजने पर सामग्री मिलना तय है?","डिलीवरी सामग्री, वाहन और स्वयंसेवकों की उपलब्धता पर निर्भर करती है। स्थिति के लिए “मेरे अनुरोध” और नई जानकारी के लिए “सूचनाएँ” देखें।"],
  ["अगर इंटरनेट बंद हो जाए तो क्या मैं अनुरोध भेज सकता हूँ?","साइन इन करने के लिए इंटरनेट ज़रूरी है। अनुरोध भेजते समय कनेक्शन टूट जाए तो दोबारा भेजने से पहले “ऑफ़लाइन कतार” देखें। लंबित अनुरोध इसी डिवाइस पर रहते हैं। उसी खाते से फिर जुड़ने पर उन्हें अपने आप भेजने की कोशिश होती है।"],
  ["आश्रय स्थल में खाली जगह कैसे जाँचूँ?","“आश्रय स्थल” खोलें, जगह चुनें और किलोमीटर में खोज का दायरा तय करें। नतीजों में खाली जगहों की सबसे हाल की जानकारी दिखती है। आपके पहुँचने तक उपलब्धता बदल सकती है।"],
  ["रद्द किया हुआ अनुरोध कहाँ मिलेगा?","“अनुरोध इतिहास” खोलें। रद्द होने के बाद अनुरोध “मेरे अनुरोध” से हट जाता है।"],
  ["स्वयंसेवक या प्रदाता कैसे बनूँ?","पंजीकरण के समय “स्वयंसेवक” या “प्रदाता / एनजीओ” चुनें। अगर आपका नागरिक खाता है तो “खाता” से आवेदन करें। समीक्षा के दौरान नागरिक सेवाएँ मिलती रहेंगी। निर्णय “खाता” में देखें और स्वीकृति मिलने पर फिर से साइन इन करें।"]]

type ImpactTotals = Record<'people' | 'trips' | 'confirmed' | 'open' | 'closed', number>

const demoImpact: ImpactTotals[] = [
  { confirmed: 72, open: 36, closed: 12, people: 265, trips: 72 },
  { confirmed: 81, open: 30, closed: 12, people: 298, trips: 81 },
  { confirmed: 87, open: 26, closed: 13, people: 319, trips: 87 },
  { confirmed: 92, open: 41, closed: 13, people: 341, trips: 92 },
]

function Impact({ hi }: { hi: boolean }) {
  const { data, isError } = useQuery({
    queryKey: ['public-impact'],
    queryFn: async () => (await publicApi.get<ImpactTotals>('/impact')).data,
    refetchInterval: 15000,
  })
  const live = data && data.confirmed + data.open + data.closed > 0 ? data : null
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    if (live) return
    const timer = window.setInterval(() => setFrame(i => (i + 1) % demoImpact.length), 8000)
    return () => window.clearInterval(timer)
  }, [live])
  const counts = live ?? demoImpact[frame]
  const source = !live ? (hi ? 'डेमो डेटा' : 'Demo data')
    : isError ? (hi ? 'पिछला अपडेट' : 'Last known') : (hi ? 'लाइव' : 'Live')
  const total = counts.confirmed + counts.open + counts.closed
  const confirmed = 100 * counts.confirmed / (total || 1)
  const open = 100 * counts.open / (total || 1)
  const categories = [
    [hi ? 'पुष्ट' : 'Confirmed', confirmed, '#00675d'],
    [hi ? 'खुले' : 'Open', open, '#3677ad'],
    [hi ? 'रद्द या अस्वीकृत' : 'Cancelled or rejected', 100 * counts.closed / (total || 1), '#df9636'],
  ] as const
  return (
    <section className="impact" aria-labelledby="impact-title">
      <div className="impact-heading">
        <strong id="impact-title">{hi ? 'राहत कार्य का प्रभाव' : 'Relief impact'}</strong>
        <small style={{ color: 'var(--teal)', background: '#d7eee8', borderRadius: 20, padding: '4px 12px', fontSize: 13, fontWeight: 600 }}>{source}</small>
      </div>
      <figure className="supply-chart">
        <figcaption>{hi ? 'अनुरोध की स्थिति' : 'Request status'}</figcaption>
        <div aria-hidden="true" className="supply-pie" style={{background: !total ? '#91a5a4' : 'conic-gradient(#00675d 0 ' + confirmed + '%, #3677ad 0 ' + (confirmed + open) + '%, #df9636 0)'}} />
        <ul>
          {categories.map(([label, percent, color]) => (
            <li key={label}><span style={{backgroundColor:color}} />{label}<b>{percent.toFixed(1)}%</b></li>
          ))}
        </ul>
      </figure>
      <dl>
        {[
          {icon: Users, label: hi ? 'पुष्ट अनुरोधों में लोग' : 'People on confirmed requests', value: counts.people},
          {icon: Truck, label: hi ? 'पुष्ट डिलीवरी' : 'Confirmed deliveries', value: counts.trips},
          {icon: PackageOpen, label: hi ? 'कुल अनुरोध' : 'Total requests', value: total},
        ].map(({icon: Symbol, label, value}) => (
          <div key={label}>
            <dt><Symbol size={21} aria-hidden="true" />{label}</dt>
            <dd>{value.toLocaleString(hi ? 'hi-IN' : 'en-IN')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function WelcomePage() {
  const hi = prefs(s=>s.hindi)
  const services = hi ? servicesHi : servicesEn
  const steps = hi ? stepsHi : stepsEn
  const questions = hi ? questionsHi : questionsEn
  return (
    <div lang={hi ? "hi" : "en"} className="landing" id="top">
      <header>
        <nav aria-label={hi ? "मुख्य मेन्यू" : "Main"}>
          <Link className="brand" to="/welcome"><img src="/aidnexus.svg" alt="" width="38" height="38" className="shrink-0" />AidNexus</Link>
          <div className="overview">
            <Language/>
            <a href="#guide">{hi?'यह कैसे काम करता है':'How it works'}</a>
            <a href="#questions">{hi?'सामान्य प्रश्न':'FAQs'}</a>
            <a href="#about">{hi?'परिचय':'About'}</a>
          </div>
          <Link to="/sign-in">{hi?'साइन इन करें':'Sign in'}</Link>
          <Link className="cta" to="/create-account">{hi?'खाता बनाएँ':'Create account'}</Link>
        </nav>
      </header>
      <main>
        <div className="landing-hero">
        <section className="intro">
          <div>
            <h1>{hi?'मदद पाएँ।':'Find help.'}<br /><span>{hi?'सामग्री पाएँ।':'Get supplies.'}</span></h1>
            <p>{hi?'सामग्री माँगें, पास के आश्रय खोजें और डिलीवरी की स्थिति देखें।':'Request supplies, find nearby shelters and track your delivery in one place.'}</p>
            <div className="actions">
              <Link className="cta" to="/create-account">{hi?'सहायता माँगें':'Request assistance'} <ArrowRight size={19} /></Link>
              <Link className="cta outline" to="/sign-in">{hi?'अनुरोध देखें':'Track a request'}</Link>
            </div>
          </div>
        </section>
        <Impact hi={hi} />
        </div>
        <section id="services">
          <h2 className="sr-only">{hi ? 'AidNexus कैसे मदद करता है' : 'How AidNexus helps'}</h2>
          <div className="services">
            {services.map(({ icon: Icon, title, detail }) => (
              <article key={title}>
                <Icon size={26} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="info" id="guide">
          <div>
            <h2>{hi ? 'अनुरोध से डिलीवरी तक' : 'From request to delivery'}</h2>
            <p>{hi ? 'AidNexus परिवारों को समन्वयकों, राहत सामग्री के प्रदाताओं और स्वयंसेवकों से जोड़ता है। जानिए हर चरण में क्या होता है।' : 'AidNexus connects households with coordinators, supply providers and volunteers. Here’s what happens at each step.'}</p>
            <Link to="/sign-in">{hi ? 'अपने अनुरोध देखने के लिए साइन इन करें' : 'Sign in to check your requests'} <ArrowRight size={16} /></Link>
          </div>
          <ol>
            {steps.map(([title, detail], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <section className="info" id="questions">
          <h2>{hi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently asked questions'}</h2>
          <div>
            {questions.map(([question, answer], index) => (
              <details key={index}>
                <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer id="about">
        <div className="directory">
          <section>
            <h2>{hi ? 'AidNexus के बारे में' : 'About AidNexus'}</h2>
            <p>{hi ? 'AidNexus आपदा से प्रभावित लोगों को पीने का पानी, भोजन और कंबल जैसी ज़रूरी चीज़ें माँगने में मदद करता है। स्थानीय समन्वयक अनुरोध जाँचते हैं, प्रदाता सामग्री अलग रखते हैं और स्वयंसेवक उसे चुनी हुई जगह पर पहुँचाते हैं।' : 'AidNexus helps people affected by disasters request essentials such as drinking water, food and blankets. Local coordinators check requests, providers set aside supplies, and volunteers deliver them to the chosen drop-off point.'}</p>
            <p>{hi ? 'आपने राहत सामग्री नहीं माँगी है तब भी आप आस-पास के आश्रय स्थल खोज सकते हैं और वहाँ खाली जगह की जानकारी देख सकते हैं।' : 'You can also look up nearby shelters and check their reported capacity, even if you haven’t requested supplies.'}</p>
          </section>
          <section>
            <h2>{hi ? 'और जानें' : 'Explore'}</h2>
            <a href="#services">{hi ? 'राहत सेवाएँ' : 'Relief services'}</a>
            <a href="#guide">{hi ? 'यह कैसे काम करता है' : 'How it works'}</a>
            <a href="#questions">{hi ? 'सामान्य प्रश्न' : 'Common questions'}</a>
          </section>
          <section>
            <h2>{hi ? 'खाता' : 'Account access'}</h2>
            <Link to="/create-account">{hi ? 'खाता बनाएँ' : 'Create an account'}</Link>
            <Link to="/sign-in">{hi ? 'साइन इन करें' : 'Sign in'}</Link>
          </section>
        </div>
        <div className="footer-row">
          <section>
            <h2>{hi ? 'क्या आप राहत दल के साथ काम करते हैं?' : 'Working with a relief team?'}</h2>
            <p>{hi ? 'पंजीकरण के समय या “खाता” से आवेदन करें। प्रशासक की स्वीकृति मिलने के बाद उसी ईमेल और पासवर्ड से फिर साइन इन करें।' : 'Apply when you register or from Account. Once an administrator approves your application, sign in again with the same email and password.'}</p>
          </section>
        </div>
        <div className="footer-row">
          <span>© {year} AidNexus</span>
          <p>{hi ? 'तत्काल खतरा है? स्थानीय आपातकालीन सेवाओं से संपर्क करें।' : 'In immediate danger? Contact local emergency services.'}</p>
          <Link to="/privacy">{hi ? 'गोपनीयता नीति' : 'Privacy policy'}</Link>
          <Link to="/terms">{hi ? 'उपयोग की शर्तें' : 'Terms of use'}</Link>
          <a href="#top">{hi ? 'ऊपर जाएँ' : 'Back to top'} <ArrowUp size={16} /></a>
        </div>
      </footer>
    </div>
  )
}
