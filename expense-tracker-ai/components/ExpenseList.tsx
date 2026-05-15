'use client'

import { useMemo, useState } from 'react'
import { Download, Plus, PackageOpen } from 'lucide-react'
import { Expense, ExpenseFilters } from '@/types/expense'
import { FilterBar } from './FilterBar'
import { ExpenseItem } from './ExpenseItem'
import { exportToCSV } from '@/utils/csv'
import { formatCurrency } from '@/utils/formatters'
import { useExpenses } from '@/context/ExpenseContext'
import { format, parseISO } from 'date-fns'

const DEFAULT_FILTERS: ExpenseFilters = {
  search: '',
  categories: [],
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortOrder: 'desc',
}

interface ExpenseListProps {
  expenses: Expense[]
}

export function ExpenseList({ expenses }: ExpenseListProps) {
  const { openAddForm } = useExpenses()
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS)

  const updateFilters = (partial: Partial<ExpenseFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }

  const resetFilters = () => setFilters(DEFAULT_FILTERS)

  const filtered = useMemo(() => {
    let result = [...expenses]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (e) =>
          e.description.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
    }

    if (filters.categories.length > 0) {
      result = result.filter((e) => filters.categories.includes(e.category))
    }

    if (filters.dateFrom) {
      result = result.filter((e) => e.date >= filters.dateFrom)
    }

    if (filters.dateTo) {
      result = result.filter((e) => e.date <= filters.dateTo)
    }

    result.sort((a, b) => {
      let cmp = 0
      if (filters.sortBy === 'date') cmp = a.date.localeCompare(b.date)
      else if (filters.sortBy === 'amount') cmp = a.amount - b.amount
      else if (filters.sortBy === 'category') cmp = a.category.localeCompare(b.category)
      return filters.sortOrder === 'asc' ? cmp : -cmp
    })

    return result
  }, [expenses, filters])

  // Group by month
  const grouped = useMemo(() => {
    const groups: Record<string, Expense[]> = {}
    filtered.forEach((e) => {
      const key = e.date.slice(0, 7) // YYYY-MM
      if (!groups[key]) groups[key] = []
      groups[key].push(e)
    })
    return Object.entries(groups).sort(([a], [b]) =>
      filters.sortOrder === 'asc' ? a.localeCompare(b) : b.localeCompare(a)
    )
  }, [filtered, filters.sortOrder])

  const filteredTotal = filtered.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="space-y-5">
      {/* Actions row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">All Expenses</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {formatCurrency(filteredTotal)} total · {filtered.length} transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportToCSV(filtered)}
            disabled={filtered.length === 0}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            onClick={openAddForm}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-medium text-white transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Expense</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
        resultCount={filtered.length}
        totalCount={expenses.length}
      />

      {/* List */}
      {grouped.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <PackageOpen className="w-7 h-7 text-slate-400" />
          </div>
          <h3 className="text-base font-semibold text-slate-700 mb-1">No expenses found</h3>
          <p className="text-sm text-slate-400 mb-5 max-w-xs">
            {expenses.length === 0
              ? 'Start tracking by adding your first expense.'
              : 'Try adjusting your search or filters to see results.'}
          </p>
          {expenses.length === 0 ? (
            <button
              onClick={openAddForm}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" /> Add First Expense
            </button>
          ) : (
            <button
              onClick={resetFilters}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map(([monthKey, monthExpenses]) => {
            const monthLabel = format(parseISO(monthKey + '-01'), 'MMMM yyyy')
            const monthTotal = monthExpenses.reduce((s, e) => s + e.amount, 0)

            return (
              <div key={monthKey} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Month header */}
                <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-b border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">{monthLabel}</span>
                  <span className="text-sm font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(monthTotal)}
                  </span>
                </div>

                {/* Expenses */}
                <div className="divide-y divide-slate-50">
                  {monthExpenses.map((expense) => (
                    <ExpenseItem key={expense.id} expense={expense} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
