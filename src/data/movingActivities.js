/**
 * Fictional demonstration activities for the Moving Activities page.
 * Not real customer jobs or live operations.
 */

export const CHATTOGRAM_CENTER = [22.3569, 91.7832]
export const DEFAULT_ZOOM = 12

/** Named area pins shown on the map */
export const mapAreas = [
  { id: 'agrabad', name: 'আগ্রাবাদ', position: [22.3245, 91.8125] },
  { id: 'gec', name: 'জিইসি মোড়', position: [22.3592, 91.8215] },
  { id: 'khulshi', name: 'খুলশী', position: [22.3658, 91.8078] },
  { id: 'panchlaish', name: 'পাঁচলাইশ', position: [22.3668, 91.8252] },
  { id: 'halishahar', name: 'হালিশহর', position: [22.3362, 91.7785] },
  { id: 'nasirabad', name: 'নাসিরাবাদ', position: [22.3652, 91.831] },
  { id: 'chawkbazar', name: 'চকবাজার', position: [22.3412, 91.8382] },
  { id: 'patenga', name: 'পতেঙ্গা', position: [22.2355, 91.791] },
]

export const demoStats = [
  { id: 'points', label: 'ডেমো কার্যক্রম পয়েন্ট', value: 8, accent: 'teal' },
  { id: 'home', label: 'বাসা স্থানান্তর (ডেমো)', value: 4, accent: 'orange' },
  { id: 'office', label: 'অফিস স্থানান্তর (ডেমো)', value: 2, accent: 'teal' },
  { id: 'routes', label: 'সক্রিয় ডেমো রুট', value: 8, accent: 'orange' },
]

/**
 * Each activity has from/to coords for route lines and a status.
 * Positions are approximate public area centers in Chattogram.
 */
export const demoActivities = [
  {
    id: 'act-01',
    code: '০১',
    type: 'বাসা স্থানান্তর',
    typeKey: 'home',
    from: 'আগ্রাবাদ',
    to: 'খুলশী',
    fromPos: [22.3245, 91.8125],
    toPos: [22.3658, 91.8078],
    status: 'স্থানান্তর চলছে',
    statusKey: 'moving',
  },
  {
    id: 'act-02',
    code: '০২',
    type: 'অফিস স্থানান্তর',
    typeKey: 'office',
    from: 'জিইসি',
    to: 'নাসিরাবাদ',
    fromPos: [22.3592, 91.8215],
    toPos: [22.3652, 91.831],
    status: 'পরিবহনের পথে',
    statusKey: 'transit',
  },
  {
    id: 'act-03',
    code: '০৩',
    type: 'ফার্নিচার স্থানান্তর',
    typeKey: 'furniture',
    from: 'পাঁচলাইশ',
    to: 'চকবাজার',
    fromPos: [22.3668, 91.8252],
    toPos: [22.3412, 91.8382],
    status: 'কার্যক্রম চলছে',
    statusKey: 'active',
  },
  {
    id: 'act-04',
    code: '০৪',
    type: 'বাসা স্থানান্তর',
    typeKey: 'home',
    from: 'হালিশহর',
    to: 'আগ্রাবাদ',
    fromPos: [22.3362, 91.7785],
    toPos: [22.3245, 91.8125],
    status: 'প্যাকেজিং চলছে',
    statusKey: 'packing',
  },
  {
    id: 'act-05',
    code: '০৫',
    type: 'অফিস স্থানান্তর',
    typeKey: 'office',
    from: 'খুলশী',
    to: 'জিইসি',
    fromPos: [22.3658, 91.8078],
    toPos: [22.3592, 91.8215],
    status: 'লোডিং সম্পন্ন',
    statusKey: 'loaded',
  },
  {
    id: 'act-06',
    code: '০৬',
    type: 'বাসা স্থানান্তর',
    typeKey: 'home',
    from: 'নাসিরাবাদ',
    to: 'পতেঙ্গা',
    fromPos: [22.3652, 91.831],
    toPos: [22.2355, 91.791],
    status: 'পরিবহনের পথে',
    statusKey: 'transit',
  },
  {
    id: 'act-07',
    code: '০৭',
    type: 'ফার্নিচার স্থানান্তর',
    typeKey: 'furniture',
    from: 'চকবাজার',
    to: 'পাঁচলাইশ',
    fromPos: [22.3412, 91.8382],
    toPos: [22.3668, 91.8252],
    status: 'স্থানান্তর চলছে',
    statusKey: 'moving',
  },
  {
    id: 'act-08',
    code: '০৮',
    type: 'বাসা স্থানান্তর',
    typeKey: 'home',
    from: 'পতেঙ্গা',
    to: 'হালিশহর',
    fromPos: [22.2355, 91.791],
    toPos: [22.3362, 91.7785],
    status: 'কার্যক্রম চলছে',
    statusKey: 'active',
  },
]

export default demoActivities
