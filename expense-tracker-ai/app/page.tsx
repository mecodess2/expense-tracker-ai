'use client'

import { useExpenses } from '@/context/ExpenseContext'
import { SummaryCards } from '@/components/SummaryCards'
import { CategoryBreakdown } from '@/components/CategoryBreakdown'
import { MonthlyChart } from '@/components/MonthlyChart'
import { RecentExpenses } from '@/components/RecentExpenses'
import { Plus, Loader2 } from 'lucide-react'

export default function Dashboard() {
  const { stats, recentExpenses, categorySummary, monthlyTrend, isLoading, openAddForm } =
    useExpenses()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1 text-sm">
            Here&apos;s an overview of your spending activity.
          </p>
        </div>
        <button
          onClick={openAddForm}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      {/* Summary Cards */}
      <SummaryCards stats={stats} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-5">
        <MonthlyChart data={monthlyTrend} />
        <CategoryBreakdown data={categorySummary} />
      </div>

      {/* Recent Expenses */}
      <div className="mt-5">
        <RecentExpenses expenses={recentExpenses} />
      </div>
    </div>
  )
}
