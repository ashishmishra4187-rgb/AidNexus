// Display only. API calls and links always use the original UUID.
export function reference(id: string, publicRef?: number) {
  if (publicRef != null) return String(publicRef)
  // Compatibility with servers predating the public reference migration.
  const hex = id.replaceAll('-', '')
  if (!/^[a-f0-9]{32}$/i.test(hex)) return id
  return String(BigInt('0x' + hex) % 1_000_000_000_000n).padStart(12, '0')
}

const updates: Record<string, [string, string]> = {
  'Delivery FAILED': ['Delivery failed. The supplies could not be delivered.', 'डिलीवरी विफल रही। सामान नहीं पहुँचाया जा सका।'],
  'Delivery DISPATCHED': ['The supplies have left the warehouse.', 'सामान गोदाम से रवाना हो गया है।'],
  'Delivery IN_TRANSIT': ['The volunteer is on the way to the drop-off point.', 'स्वयंसेवक सामान लेकर गंतव्य की ओर जा रहा है।'],
  'Delivery PARTIAL': ['Only part of the shipment was delivered.', 'सामान का कुछ हिस्सा ही पहुँचाया गया।'],
  'Delivery DELIVERED': ['The volunteer marked the delivery as complete.', 'स्वयंसेवक ने डिलीवरी पूरी दर्ज की है।'],
  'Delivery CONFIRMED': ['The recipient confirmed receipt of the supplies.', 'प्राप्तकर्ता ने सामान मिलने की पुष्टि की है।'],
  'Delivery CANCELLED': ['The delivery was cancelled.', 'डिलीवरी रद्द कर दी गई।'],
  'Delivery ASSIGNED': ['A volunteer was assigned to this delivery.', 'इस डिलीवरी के लिए स्वयंसेवक नियुक्त किया गया।'],
  'New delivery': ['You have a new delivery. Check My Assignments for pickup details.', 'आपको नई डिलीवरी मिली है। पिकअप की जानकारी मेरे कार्य में देखें।'],
  'Request VERIFIED': ['The assistance request has been verified.', 'सहायता अनुरोध सत्यापित हो गया है।'],
  'Request REJECTED': ['The assistance request was declined.', 'सहायता अनुरोध अस्वीकार कर दिया गया।'],
  'Request CANCELLED': ['The assistance request was cancelled.', 'सहायता अनुरोध रद्द कर दिया गया।'],
  'Request CONFIRMED': ['The assistance request has been confirmed.', 'सहायता अनुरोध की पुष्टि हो गई है।'],
  'Request needs reassignment': ['The reservation expired. This request needs a new stock allocation.', 'आरक्षण समाप्त हो गया। इस अनुरोध के लिए दोबारा सामान आवंटित करना होगा।'],
  'Request allocation decision APPROVE': ['Stock was approved for this request.', 'इस अनुरोध के लिए सामान स्वीकृत किया गया।'],
  'Request allocation decision ACCEPT': ['The provider agreed to supply the requested items.', 'प्रदाता ने सामान देने की सहमति दी है।'],
  'Request allocation decision RELEASE': ['The stock reservation was cancelled.', 'सामान का आरक्षण रद्द कर दिया गया।'],
  'Allocation approved': ['Stock approved. Review the reservation in Allocations.', 'सामान स्वीकृत हुआ। आवंटन में आरक्षण देखें।'],
  'Allocation accepted': ['The provider accepted the reservation. A delivery can now be assigned.', 'प्रदाता ने आरक्षण स्वीकार किया। अब डिलीवरी सौंपी जा सकती है।'],
  'Allocation released': ['The reserved stock is available again.', 'आरक्षित सामान फिर से उपलब्ध है।'],
  'Reservation expired': ['The stock reservation expired before dispatch.', 'भेजने से पहले सामान का आरक्षण समाप्त हो गया।'],
}

export function notification(text: string, hi: boolean, publicRef?: number) {
  const id = text.match(/\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/i)?.[0]
  if (!id) return
  const event = text.replace(' ' + id, '')
  const priority = /^New (CRITICAL|HIGH|MEDIUM|LOW) request$/.exec(event)?.[1]
  const title = updates[event]?.[hi ? 1 : 0]
  if (!title && !priority) return
  const label = priority || event.startsWith('Request') ? (hi ? 'अनुरोध' : 'Request')
    : event.includes('elivery') ? (hi ? 'डिलीवरी' : 'Delivery') : (hi ? 'आवंटन' : 'Allocation')
  return { title, priority, label, number: reference(id, publicRef) }
}
