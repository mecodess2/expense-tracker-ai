export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other'

export interface Expense {
  id: string
  date: string // YYYY-MM-DD
  amount: number
  category: ExpenseCategory
  description: string
  createdAt: string
  updatedAt?: string
}

export interface ExpenseFilters {
  search: string
  categories: ExpenseCategory[]
  dateFrom: string
  dateTo: string
  sortBy: 'date' | 'amount' | 'category'
  sortOrder: 'asc' | 'desc'
}

export interface CategorySummary {
  category: ExpenseCategory
  total: number
  count: number
  percentage: number
}

export interface MonthlyData {
  month: string
  year: string
  total: number
  count: number
  isCurrentMonth: boolean
}

export const CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
]

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#f97316',
  Transportation: '#3b82f6',
  Entertainment: '#a855f7',
  Shopping: '#ec4899',
  Bills: '#ef4444',
  Other: '#6b7280',
}

export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: '🍕',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Bills: '📄',
  Other: '📦',
}

export const CATEGORY_BADGE_CLASSES: Record<ExpenseCategory, string> = {
  Food: 'bg-orange-100 text-orange-700',
  Transportation: 'bg-blue-100 text-blue-700',
  Entertainment: 'bg-purple-100 text-purple-700',
  Shopping: 'bg-pink-100 text-pink-700',
  Bills: 'bg-red-100 text-red-700',
  Other: 'bg-gray-100 text-gray-700',
}
