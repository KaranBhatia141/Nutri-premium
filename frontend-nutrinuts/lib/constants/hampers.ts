export interface HamperOccasion {
  id: string
  label: string
  keywords?: string[]
}

export const hamperOccasions: HamperOccasion[] = [
  { id: 'all', label: 'All Hampers' },
  { id: 'festive', label: 'Festive & Celebration', keywords: ['festive', 'celebration', 'diwali', 'eid'] },
  { id: 'corporate', label: 'Corporate & Bulk', keywords: ['corporate', 'executive', 'office'] },
  { id: 'wedding', label: 'Wedding & Royal', keywords: ['wedding', 'royal', 'luxury'] },
  { id: 'wellness', label: 'Healthy & Wellness', keywords: ['healthy', 'wellness', 'organic', 'raw'] },
]

export const hamperPriceRanges = [
  { id: 'all', label: 'All Budgets', min: 0, max: Infinity },
  { id: 'under-999', label: 'Under ₹999', min: 0, max: 999 },
  { id: '1000-2499', label: '₹1,000 - ₹2,499', min: 1000, max: 2499 },
  { id: 'over-2500', label: '₹2,500+ (Luxury)', min: 2500, max: Infinity },
]

