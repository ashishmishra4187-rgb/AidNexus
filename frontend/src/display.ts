import { hindi } from './hindi'
import { useEffect, useState } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Settings = { hindi:boolean; mode:'light'|'dark'|'scheduled'; start:string; end:string }
export const prefs = create<Settings>()(persist<Settings>(()=>({
  hindi:false, mode:'light', start:'19:00', end:'07:00'
}),{name:'aid.display'}))

function clock(){
  return new Date().toTimeString().slice(0,5)
}
export function useAppearance(){
  const {mode,start,end}=prefs()
  const [now,tick]=useState(clock)
  useEffect(()=>{
    if(mode!=='scheduled') return
    const update=()=>tick(clock())
    update()
    const timer=setInterval(update,15000)
    document.addEventListener('visibilitychange',update)
    return ()=>{clearInterval(timer); document.removeEventListener('visibilitychange',update)}
  },[mode])
  const night=start>end ? now>=start || now<end : now>=start && now<end
  return mode==='scheduled' ? (night?'dark':'light') : mode
}

const labels:Record<string,string>={
 'Full name':'पूरा नाम','Email':'ईमेल','Register as':'भूमिका','Reset code':'रीसेट कोड',
 'Password (8–16 characters)':'पासवर्ड (8–16 अक्षर)','Confirm password':'पासवर्ड की पुष्टि करें',
 'Password':'पासवर्ड','Welcome back':'फिर से स्वागत है','Forgot password':'पासवर्ड भूल गए?',
 'Sign in':'साइन इन करें','Create account':'खाता बनाएँ','Request reset code':'रीसेट कोड माँगें',
 'Reset password':'पासवर्ड बदलें','Sign out':'साइन आउट','Refresh':'ताज़ा करें',
 'Citizen':'नागरिक','Volunteer':'स्वयंसेवक','Provider / NGO':'प्रदाता / एनजीओ',
 'Command center':'नियंत्रण केंद्र','Review requests':'अनुरोध जाँचें','Resource catalogue':'संसाधन सूची',
 'Users and roles':'उपयोगकर्ता और भूमिकाएँ','Verify organizations':'संस्था सत्यापन', Inventory:'भंडार',
 Allocations:'आवंटन', Deliveries:'डिलीवरी', Forecast:'पूर्वानुमान', Shortages:'कमी', Shelters:'आश्रय स्थल',
 'Road closures':'बंद रास्ते','Audit history':'ऑडिट इतिहास','My requests':'मेरे अनुरोध',
 'Request assistance':'सहायता माँगें', Organizations:'संस्थाएँ', Fleet:'वाहन',
 'My assignments':'मेरे कार्य','Field requests':'स्थानीय अनुरोध','Operations map':'कार्य क्षेत्र का नक्शा',
 'Plan demand':'माँग की योजना','Model comparison':'मॉडल की तुलना','Pending review':'लंबित समीक्षा',
 'Matching workspace':'संसाधन मिलान','Assign delivery':'डिलीवरी सौंपें', Warehouses:'गोदाम',
 'Receive stock':'सामग्री प्राप्त करें','Request history':'अनुरोध इतिहास','Request timeline':'अनुरोध की प्रगति',
 'Pickup checklist':'सामग्री लेने की सूची','Active trip':'वर्तमान यात्रा','Record delivery':'डिलीवरी दर्ज करें',
 Account:'खाता',Connection:'कनेक्शन',Notifications:'सूचनाएँ','Offline queue':'ऑफ़लाइन कतार',
 'Choose location':'स्थान चुनें','Review and submit':'जाँचें और भेजें','What do you need today?':'आज आपको क्या चाहिए?'
}
export function useLabel(){
  const hi=prefs(s=>s.hindi)
  return (label:string)=>hi?localize(label):label
}

export function localize(value:string):string{
  if(!prefs.getState().hindi) return value
  if(value.endsWith(' Open the offline queue.')) return localize(value.replace(' Open the offline queue.',''))+' ऑफ़लाइन कतार खोलें।'
  if(value.startsWith('The server refused this change (')) return value.replace('The server refused this change','सर्वर ने बदलाव अस्वीकार किया').replace('. Review the record.','। रिकॉर्ड जाँचें।')
  if(Object.hasOwn(hindi,value)) return hindi[value]
  return Object.hasOwn(labels,value) ? labels[value] : value
}

export function systemMessage(text:string){
  if (!prefs.getState().hindi) return text
  return text
    .replace(/^New (PROVIDER|VOLUNTEER) application\. Review it in Users and roles\.$/,(_,role)=>localize(role)+' का नया आवेदन। उपयोगकर्ता और भूमिकाएँ में समीक्षा करें।')
    .replace(/^Your (PROVIDER|VOLUNTEER) application was approved\. Sign in again to open your workspace\.$/,(_,role)=>localize(role)+' के लिए आपका आवेदन स्वीकृत हुआ। कार्य क्षेत्र खोलने के लिए फिर साइन इन करें।')
    .replace(/^Your (PROVIDER|VOLUNTEER) application was rejected\. You still have citizen access\.$/,(_,role)=>localize(role)+' के लिए आपका आवेदन अस्वीकार हुआ। नागरिक सेवाएँ अब भी उपलब्ध हैं।')
    .replace(/^New (CRITICAL|HIGH|MEDIUM|LOW) request /,(_,level)=> 'नया अनुरोध · प्राथमिकता '+localize(level)+' · ')
    .replace(/^New delivery /,'नई डिलीवरी ')
    .replace(/^Allocation approved /,'आवंटन स्वीकृत ')
    .replace(/^Allocation accepted /,'आवंटन स्वीकार किया गया ')
    .replace(/^Allocation released /,'आवंटन हटाया गया ')
    .replace(/^Reservation expired /,'आरक्षण समाप्त ')
    .replace(/^Delivery /,'डिलीवरी ')
    .replace(/^Request /,'अनुरोध ')
    .replace(' allocation decision ',' · आवंटन का निर्णय · ')
    .replace(' needs reassignment',' · फिर से काम सौंपना आवश्यक है')
    .replace(/ [A-Z_]+$/, code=>' '+localize(code.trim()))
}

export function auditLabel(action:string){
  if (!prefs.getState().hindi) return action
  const [code,...details]=action.split(' ')
  const translated=localize(code)
  return [translated===code?code.split('_').map(localize).join(' · '):translated,...details].join(' ')
}
