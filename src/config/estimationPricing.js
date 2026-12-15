/** Demo pricing rules — illustrative only, not official quotations. */

export const estimationPricing = {
  baseCharges: {
    home: 2000,
    office: 3000,
    furniture: 800,
  },

  distancePerKm: 100,

  floorChargeWithElevator: 75,
  floorChargeWithoutElevator: 200,

  /** Applied as a small transparent complexity buffer */
  complexityRate: 0.03,

  rangeMinFactor: 0.9,
  rangeMaxFactor: 1.1,
}

export const shiftingTypes = [
  {
    id: 'home',
    title: 'বাসা পরিবর্তন',
    english: 'Home Shifting',
    description: 'বাসার আসবাবপত্র ও প্রয়োজনীয় মালামাল স্থানান্তর।',
    icon: 'Home',
  },
  {
    id: 'office',
    title: 'অফিস স্থানান্তর',
    english: 'Office Shifting',
    description: 'অফিসের আসবাবপত্র, সরঞ্জাম ও অন্যান্য সামগ্রী স্থানান্তর।',
    icon: 'Building2',
  },
  {
    id: 'furniture',
    title: 'ফার্নিচার স্থানান্তর',
    english: 'Furniture Shifting',
    description: 'নির্দিষ্ট আসবাবপত্র বা কিছু মালামাল স্থানান্তর।',
    icon: 'Sofa',
  },
]

export const timeSlots = [
  { id: 'morning', label: 'সকাল' },
  { id: 'noon', label: 'দুপুর' },
  { id: 'afternoon', label: 'বিকেল' },
  { id: 'flexible', label: 'সময় নমনীয়' },
]

export default estimationPricing
