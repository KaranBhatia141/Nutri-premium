export const categories = [
  { id: 'almonds', name: 'Almonds' },
  { id: 'cashews', name: 'Cashews' },
  { id: 'pistachios', name: 'Pistachios' },
  { id: 'walnuts', name: 'Walnuts' },
  { id: 'mixes', name: 'Mixes' },
  { id: 'snacks', name: 'Snacks' },
  { id: 'gift-hampers', name: 'Gift Hampers' },
]

export const priceRanges = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-500', label: 'Under ₹500', min: 0, max: 500 },
  { id: '500-1000', label: '₹500 - ₹1000', min: 500, max: 1000 },
  { id: 'over-1000', label: 'Over ₹1000', min: 1000, max: Infinity },
]