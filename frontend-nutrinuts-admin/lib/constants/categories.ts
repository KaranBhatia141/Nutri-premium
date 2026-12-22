export const CATEGORIES = [
  'almonds',
  'cashews',
  'pistachios',
  'walnuts',
  'mixes',
  'snacks',
  'gift-hampers',
] as const

export type Category = typeof CATEGORIES[number]

export const CATEGORY_LABELS: Record<string, string> = {
  almonds: 'Almonds',
  cashews: 'Cashews',
  pistachios: 'Pistachios',
  walnuts: 'Walnuts',
  mixes: 'Mixes',
  snacks: 'Snacks',
  'gift-hampers': 'Gift Hampers',
}

export function formatCategoryLabel(category: string): string {
  return (
    CATEGORY_LABELS[category] ??
    category
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  )
}