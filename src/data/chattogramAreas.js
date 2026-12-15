/** Predefined Chattogram demo areas + illustrative distance map (km). */

export const chattogramAreas = [
  { id: 'agrabad', nameBn: 'আগ্রাবাদ', nameEn: 'Agrabad' },
  { id: 'gec', nameBn: 'জিইসি', nameEn: 'GEC' },
  { id: 'khulshi', nameBn: 'খুলশী', nameEn: 'Khulshi' },
  { id: 'panchlaish', nameBn: 'পাঁচলাইশ', nameEn: 'Panchlaish' },
  { id: 'halishahar', nameBn: 'হালিশহর', nameEn: 'Halishahar' },
  { id: 'nasirabad', nameBn: 'নাসিরাবাদ', nameEn: 'Nasirabad' },
  { id: 'chawkbazar', nameBn: 'চকবাজার', nameEn: 'Chawkbazar' },
  { id: 'patenga', nameBn: 'পতেঙ্গা', nameEn: 'Patenga' },
  { id: 'epz', nameBn: 'ইপিজেড', nameEn: 'EPZ' },
  { id: 'muradpur', nameBn: 'মুরাদপুর', nameEn: 'Muradpur' },
  { id: 'oxygen', nameBn: 'অক্সিজেন', nameEn: 'Oxygen' },
  { id: 'bakalia', nameBn: 'বাকলিয়া', nameEn: 'Bakalia' },
  { id: 'other', nameBn: 'অন্যান্য', nameEn: 'Other' },
]

/**
 * Bidirectional demo distances in km.
 * Key format: sorted area ids joined by `|`
 */
export const demoDistances = {
  'agrabad|khulshi': 7,
  'agrabad|gec': 6,
  'agrabad|halishahar': 8,
  'agrabad|nasirabad': 7,
  'agrabad|panchlaish': 8,
  'agrabad|chawkbazar': 5,
  'agrabad|patenga': 14,
  'agrabad|epz': 12,
  'agrabad|muradpur': 9,
  'agrabad|oxygen': 11,
  'agrabad|bakalia': 6,
  'gec|panchlaish': 3,
  'gec|khulshi': 3,
  'gec|nasirabad': 4,
  'gec|muradpur': 4,
  'gec|chawkbazar': 5,
  'gec|halishahar': 9,
  'gec|patenga': 15,
  'gec|oxygen': 8,
  'gec|bakalia': 6,
  'khulshi|panchlaish': 2,
  'khulshi|nasirabad': 3,
  'khulshi|muradpur': 4,
  'khulshi|halishahar': 8,
  'khulshi|patenga': 16,
  'panchlaish|nasirabad': 2,
  'panchlaish|muradpur': 3,
  'panchlaish|oxygen': 6,
  'halishahar|patenga': 10,
  'halishahar|epz': 7,
  'nasirabad|muradpur': 3,
  'nasirabad|oxygen': 5,
  'chawkbazar|bakalia': 3,
  'chawkbazar|muradpur': 5,
  'patenga|epz': 6,
  'oxygen|muradpur': 5,
  'bakalia|muradpur': 7,
}

/** Fallback distances when pair is not mapped */
export const fallbackDistances = {
  other: 10,
  defaultSameArea: 3,
  defaultDifferent: 8,
}

export default chattogramAreas
