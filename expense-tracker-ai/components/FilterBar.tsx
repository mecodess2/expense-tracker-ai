'use client'

import { Search, X, SlidersHorizontal } from 'lucide-react'
import { ExpenseCategory, CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from '@/types/expense'
import { ExpenseFilters } from '@/types/expense'
import clsx from 'clsx'

interface FilterBarProps {
  filters: ExpenseFilters
  onChange: (filters: Partial<ExpenseFilters>) => void
  onReset: () => void
  resultCount: number
  totalCount: number
}

export function FilterBar({ filters, onChange, onReset, resultCount, totalCount }: FilterBarProps) {
  const toggleCategory = (cat: ExpenseCategory) => {
    const active = filters.categories
    const next = active.includes(cat)
      ? active.filter((c) => c !== cat)
      : [...active, cat]
    onChange({ categories: next })
  }

  const hasActiveFilters =
    filters.search ||
    filters.categories.length > 0 ||
    filters.dateFrom ||
    filters.dateTo

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-4">
      {/* Search + Sort row */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search expenses…"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors"
          />
          {filters.search && (
            <button
              onClick={() => onChange({ search: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <select
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split('-') as [
                ExpenseFilters['sortBy'],
                ExpenseFilters['sortOrder']
              ]
              onChange({ sortBy, sortOrder })
            }}
            className="text-sm border border-slate-300 rounded-lg px-2.5 py-2 focus:outline-none focus:border-indigo-500 text-slate-700 bg-white"
          >
            <option value="date-desc">Date: Newest</option>
            <option value="date-asc">Date: Oldest</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
            <option value="category-asc">Category: A–Z</option>
          </select>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-medium text-slate-500 flex-shrink-0">Category:</span>
        {CATEGORIES.map((cat) => {
          const active = filters.categories.includes(cat)
          return (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={clsx(
                'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border transition-all',
                active
                  ? 'text-white border-transparent'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              )}
              style={active ? { backgroundColor: CATEGORY_COLORS[cat], borderColor: CATEGORY_COLORS[cat] } : {}}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          )
        })}
        {filters.categories.length > 0 && (
          <button
            onClick={() => onChange({ categories: [] })}
            className="text-xs text-slate-400 hover:text-slate-600 underline"
          >
            Clear
          </button>
        )}
      </div>

      {/* Date range */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-xs font-medium text-slate-500 flex-shrink-0">Date range:</span>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => onChange({ dateFrom: e.target.value })}
            className="text-sm border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 text-slate-700"
          />
          <span className="text-slate-400 text-sm">to</span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => onChange({ dateTo: e.target.value })}
            min={filters.dateFrom || undefined}
            className="text-sm border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 text-slate-700"
          />
          {(filters.dateFrom || filters.dateTo) && (
            <button
              onClick={() => onChange({ dateFrom: '', dateTo: '' })}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results + clear */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <p className="text-xs text-slate-500">
          Showing{' '}
          <span className="font-semibold text-slate-700">{resultCount}</span>
          {resultCount !== totalCount && (
            <> of <span className="font-semibold text-slate-700">{totalCount}</span></>
          )}{' '}
          expenses
        </p>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  )
}
