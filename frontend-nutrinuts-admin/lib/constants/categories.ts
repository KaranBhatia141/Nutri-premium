export const CATEGORIES = [
  'almonds',
  'cashews',
  'pistachios',
  'walnuts',
  'mixes',
  'snacks',
] as const

export type Category = typeof CATEGORIES[number]