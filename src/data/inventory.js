/** Demo inventory catalog with illustrative unit prices (BDT). */

export const inventoryCategories = [
  {
    id: 'living',
    title: 'লিভিং রুম',
    english: 'Living Room',
    items: [
      { id: 'sofa', nameBn: 'সোফা', nameEn: 'Sofa', price: 300, icon: 'Sofa' },
      { id: 'center-table', nameBn: 'সেন্টার টেবিল', nameEn: 'Center Table', price: 120, icon: 'Table' },
      { id: 'tv', nameBn: 'টেলিভিশন', nameEn: 'TV', price: 150, icon: 'Tv' },
      { id: 'tv-cabinet', nameBn: 'টিভি ক্যাবিনেট', nameEn: 'TV Cabinet', price: 180, icon: 'LayoutGrid' },
      { id: 'showcase', nameBn: 'শোকেস', nameEn: 'Showcase', price: 200, icon: 'LayoutGrid' },
      { id: 'chair', nameBn: 'চেয়ার', nameEn: 'Chair', price: 50, icon: 'Armchair' },
    ],
  },
  {
    id: 'bedroom',
    title: 'বেডরুম',
    english: 'Bedroom',
    items: [
      { id: 'bed', nameBn: 'খাট', nameEn: 'Bed', price: 400, icon: 'BedDouble' },
      { id: 'mattress', nameBn: 'ম্যাট্রেস', nameEn: 'Mattress', price: 150, icon: 'Square' },
      { id: 'wardrobe', nameBn: 'আলমারি', nameEn: 'Wardrobe', price: 350, icon: 'DoorClosed' },
      { id: 'dressing-table', nameBn: 'ড্রেসিং টেবিল', nameEn: 'Dressing Table', price: 200, icon: 'Table' },
      { id: 'side-table', nameBn: 'সাইড টেবিল', nameEn: 'Side Table', price: 80, icon: 'Table2' },
    ],
  },
  {
    id: 'kitchen',
    title: 'রান্নাঘর',
    english: 'Kitchen',
    items: [
      { id: 'fridge', nameBn: 'ফ্রিজ', nameEn: 'Refrigerator', price: 300, icon: 'Refrigerator' },
      { id: 'microwave', nameBn: 'মাইক্রোওয়েভ', nameEn: 'Microwave Oven', price: 100, icon: 'Microwave' },
      { id: 'dining-table', nameBn: 'ডাইনিং টেবিল', nameEn: 'Dining Table', price: 350, icon: 'UtensilsCrossed' },
      { id: 'kitchen-cabinet', nameBn: 'কিচেন ক্যাবিনেট', nameEn: 'Kitchen Cabinet', price: 220, icon: 'Boxes' },
      { id: 'washing-machine', nameBn: 'ওয়াশিং মেশিন', nameEn: 'Washing Machine', price: 250, icon: 'WashingMachine' },
    ],
  },
  {
    id: 'electronics',
    title: 'ইলেকট্রনিক্স',
    english: 'Electronics',
    items: [
      { id: 'computer', nameBn: 'কম্পিউটার', nameEn: 'Computer', price: 150, icon: 'PcCase' },
      { id: 'laptop', nameBn: 'ল্যাপটপ', nameEn: 'Laptop', price: 80, icon: 'Laptop' },
      { id: 'ac', nameBn: 'এসি', nameEn: 'Air Conditioner', price: 280, icon: 'AirVent' },
      { id: 'monitor', nameBn: 'মনিটর', nameEn: 'Monitor', price: 100, icon: 'Monitor' },
      { id: 'printer', nameBn: 'প্রিন্টার', nameEn: 'Printer', price: 90, icon: 'Printer' },
    ],
  },
  {
    id: 'other',
    title: 'অন্যান্য',
    english: 'Other Items',
    items: [
      { id: 'carton', nameBn: 'কার্টন', nameEn: 'Carton Boxes', price: 30, icon: 'Package' },
      { id: 'office-desk', nameBn: 'অফিস ডেস্ক', nameEn: 'Office Desk', price: 250, icon: 'Briefcase' },
      { id: 'office-chair', nameBn: 'অফিস চেয়ার', nameEn: 'Office Chair', price: 80, icon: 'Armchair' },
      { id: 'filing-cabinet', nameBn: 'ফাইল ক্যাবিনেট', nameEn: 'Filing Cabinet', price: 180, icon: 'Archive' },
      { id: 'other-items', nameBn: 'অন্যান্য', nameEn: 'Other Items', price: 100, icon: 'Boxes' },
    ],
  },
]

export const allInventoryItems = inventoryCategories.flatMap((c) =>
  c.items.map((item) => ({ ...item, categoryId: c.id })),
)

export default inventoryCategories
